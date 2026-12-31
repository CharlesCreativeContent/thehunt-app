import { createClient } from 'npm:@supabase/supabase-js@2';

import { sendToAll } from './push.ts';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};
const reply = (status: number, body: unknown) => Response.json(body, { status, headers: cors });

const url = Deno.env.get('SUPABASE_URL')!;
const service = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, {
  auth: { persistSession: false },
});

async function loadTokens() {
  const tokens: string[] = [];
  // Page by key: Supabase caps how many rows one query returns.
  for (;;) {
    const { data, error } = await service
      .from('push_tokens')
      .select('token')
      .gt('token', tokens.at(-1) ?? '')
      .order('token')
      .limit(1000);
    if (error) throw error;
    if (data.length === 0) return tokens;
    tokens.push(...data.map((row) => row.token));
  }
}

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (request.method !== 'POST') return reply(405, { error: 'Use POST.' });

  try {
    const authorization = request.headers.get('Authorization');
    if (!authorization) return reply(401, { error: 'Sign in first.' });
    const caller = createClient(url, Deno.env.get('SUPABASE_ANON_KEY')!, {
      global: { headers: { Authorization: authorization } },
      auth: { persistSession: false },
    });
    const { data: isAdmin, error: authError } = await caller.rpc('is_admin');
    if (authError || isAdmin !== true) return reply(403, { error: 'Only an admin can send notifications.' });

    const input = await request.json().catch(() => null);
    const title = typeof input?.title === 'string' ? input.title.trim() : '';
    const body = typeof input?.body === 'string' ? input.body.trim() : '';
    if (!title || title.length > 100 || !body || body.length > 500) {
      return reply(400, { error: 'Add a title (up to 100 characters) and a message (up to 500).' });
    }

    const tokens = await loadTokens();
    const { error: insertError } = await service.from('notifications').insert({ title, body });
    if (insertError) throw insertError;

    const { sent, failed, staleTokens } = await sendToAll(tokens, { title, body });
    for (let start = 0; start < staleTokens.length; start += 50) {
      const { error } = await service
        .from('push_tokens')
        .delete()
        .in('token', staleTokens.slice(start, start + 50));
      if (error) console.error('Could not remove stale tokens', error);
    }
    return reply(200, { sent, failed });
  } catch (error) {
    console.error(error);
    return reply(500, { error: 'The notification could not be sent. Check the function logs.' });
  }
});
