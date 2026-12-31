import type { PushStatus } from './push';

/** Push notifications are for the iOS and Android apps only. */
export const getPushStatus = async (): Promise<PushStatus> => 'unsupported';
export const enablePush = getPushStatus;
export const disablePush = getPushStatus;
export function useNotificationTaps() {}
