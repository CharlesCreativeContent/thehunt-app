import { useState } from 'react';
import { Linking } from 'react-native';

import { Body, Button, Card, Heading } from '@/components/ui';
import { usePush } from '@/lib/push-status';

/** Renders only while alerts match `when`, so a screen can place the card differently for each. */
export function PushCard({ when }: { when: 'on' | 'off' }) {
  const { status, turnOn, turnOff } = usePush();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!status || status === 'unsupported' || (status === 'on') !== (when === 'on')) return null;

  const change = async (action: () => Promise<void>) => {
    setBusy(true);
    setFailed(false);
    try {
      await action();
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
        <Button secondary label="Turn off" disabled={busy} onPress={() => change(turnOff)} />
      ) : status === 'blocked' ? (
        <Button label="Open settings" onPress={() => Linking.openSettings()} />
      ) : (
        <Button label="Turn on event alerts" disabled={busy} onPress={() => change(turnOn)} />
      )}
      {failed && <Body tone="danger">That didn’t work. Check your connection and try again.</Body>}
    </Card>
  );
}
