import { useEffect, useState } from 'react';
import { AppState, Linking } from 'react-native';

import { Body, Button, Card, Heading } from '@/components/ui';
import { disablePush, enablePush, getPushStatus, type PushStatus } from '@/lib/push';

export function PushCard() {
  const [status, setStatus] = useState<PushStatus | null>(null);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const check = () =>
      getPushStatus()
        .then(setStatus)
        .catch((error) => console.warn('Could not read notification status', error));
    check();
    // The permission may have changed in the phone's settings.
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') check();
    });
    return () => subscription.remove();
  }, []);

  if (!status || status === 'unsupported') return null;

  const change = async (action: () => Promise<PushStatus>) => {
    setBusy(true);
    setFailed(false);
    try {
      setStatus(await action());
    } catch (error) {
      console.warn('Could not change notifications', error);
      setFailed(true);
    }
    setBusy(false);
  };

  return (
    <Card>
      <Heading>{status === 'on' ? 'Event alerts are on' : 'Never miss an event'}</Heading>
      <Body>
        {status === 'on'
          ? "We'll notify you about live events, networking and communities."
          : status === 'blocked'
            ? 'Notifications are blocked for The Hunt. Turn them on in your phone settings.'
            : 'Get notified about live events, networking and communities.'}
      </Body>
      {status === 'on' ? (
        <Button secondary label="Turn off" disabled={busy} onPress={() => change(disablePush)} />
      ) : status === 'blocked' ? (
        <Button label="Open settings" onPress={() => Linking.openSettings()} />
      ) : (
        <Button label="Turn on event alerts" disabled={busy} onPress={() => change(enablePush)} />
      )}
      {failed && <Body tone="danger">That didn’t work. Check your connection and try again.</Body>}
    </Card>
  );
}
