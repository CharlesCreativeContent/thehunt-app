import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type PropsWithChildren,
} from 'react';
import { AppState } from 'react-native';

import { disablePush, enablePush, getPushStatus, type PushStatus } from '@/lib/push';

type PushContextValue = {
  /** Null until the phone's setting has been read. */
  status: PushStatus | null;
  /** Both reject when the change could not be saved. */
  turnOn: () => Promise<void>;
  turnOff: () => Promise<void>;
};

const PushContext = createContext<PushContextValue>({
  status: null,
  turnOn: async () => {},
  turnOff: async () => {},
});

export const usePush = () => useContext(PushContext);

/** One shared status, so every screen updates as soon as alerts are turned on or off. */
export function PushProvider({ children }: PropsWithChildren) {
  const [status, setStatus] = useState<PushStatus | null>(null);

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

  const turnOn = useCallback(async () => setStatus(await enablePush()), []);
  const turnOff = useCallback(async () => setStatus(await disablePush()), []);

  return <PushContext value={{ status, turnOn, turnOff }}>{children}</PushContext>;
}
