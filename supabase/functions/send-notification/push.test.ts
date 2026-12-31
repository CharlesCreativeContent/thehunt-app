import assert from 'node:assert/strict';
import { test } from 'node:test';

import { sendToAll } from './push.ts';

const message = { title: 'Live now', body: 'Join us' };
const tokens = Array.from({ length: 250 }, (_, i) => `ExponentPushToken[${i}]`);
const ok = (body: string) =>
  Response.json({ data: JSON.parse(body).map(() => ({ status: 'ok' })) });

test('sends every token once, in batches of at most 100', async () => {
  const batches: string[][] = [];
  const result = await sendToAll(tokens, message, async (_url, init) => {
    batches.push(JSON.parse(init!.body as string).map((m: { to: string }) => m.to));
    return ok(init!.body as string);
  });
  assert.deepEqual(batches.map((b) => b.length), [100, 100, 50]);
  assert.deepEqual(batches.flat(), tokens);
  assert.deepEqual(result, { sent: 250, failed: 0, staleTokens: [] });
});

test('reports uninstalled devices as stale and other errors as failed', async () => {
  const result = await sendToAll(['a', 'b', 'c'], message, async () =>
    Response.json({
      data: [
        { status: 'ok' },
        { status: 'error', details: { error: 'DeviceNotRegistered' } },
        { status: 'error', details: { error: 'InvalidCredentials' } },
      ],
    }),
  );
  assert.deepEqual(result, { sent: 1, failed: 1, staleTokens: ['b'] });
});

test('a failed batch is not retried and does not stop the others', async () => {
  let calls = 0;
  const result = await sendToAll(tokens, message, async (_url, init) =>
    ++calls === 2 ? new Response('down', { status: 503 }) : ok(init!.body as string),
  );
  assert.equal(calls, 3);
  assert.deepEqual(result, { sent: 150, failed: 100, staleTokens: [] });
});
