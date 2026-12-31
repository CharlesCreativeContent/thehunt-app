const EXPO_PUSH_URL = 'https://exp.host/--/api/v2/push/send';
/** Expo accepts at most 100 messages per request. */
const BATCH_SIZE = 100;

type Ticket = { status: 'ok' | 'error'; details?: { error?: string } };
export type SendResult = { sent: number; failed: number; staleTokens: string[] };

/**
 * Sends one message to every token. A failed batch is counted, not retried:
 * Expo may have accepted it, and a retry could notify people twice.
 */
export async function sendToAll(
  tokens: string[],
  message: { title: string; body: string },
  fetcher: typeof fetch = fetch,
): Promise<SendResult> {
  const result: SendResult = { sent: 0, failed: 0, staleTokens: [] };

  for (let start = 0; start < tokens.length; start += BATCH_SIZE) {
    const batch = tokens.slice(start, start + BATCH_SIZE);
    try {
      const response = await fetcher(EXPO_PUSH_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(
          batch.map((to) => ({
            to,
            ...message,
            sound: 'default',
            priority: 'high',
            channelId: 'events',
          })),
        ),
      });
      if (!response.ok) throw new Error(`Expo push service: ${response.status} ${await response.text()}`);
      const { data } = (await response.json()) as { data: Ticket[] };
      batch.forEach((token, index) => {
        const ticket = data[index];
        if (ticket?.status === 'ok') {
          result.sent++;
        } else if (ticket?.details?.error === 'DeviceNotRegistered') {
          result.staleTokens.push(token);
        } else {
          console.error('Push ticket error', JSON.stringify(ticket));
          result.failed++;
        }
      });
    } catch (error) {
      console.error('Push batch failed', error);
      result.failed += batch.length;
    }
  }
  return result;
}
