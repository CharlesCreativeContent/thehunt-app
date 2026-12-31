import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import * as Notifications from 'expo-notifications';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { Platform } from 'react-native';

import { useContact } from '@/lib/contact';
import { supabase } from '@/lib/supabase';

/** 'blocked' means only the phone's own settings can turn notifications back on. */
export type PushStatus = 'on' | 'off' | 'blocked' | 'unsupported';

const TOKEN_KEY = 'push-token';
const projectId: string | undefined = Constants.expoConfig?.extra?.eas?.projectId;
const supported = Boolean(supabase && projectId);

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

async function register() {
  const { data: token } = await Notifications.getExpoPushTokenAsync({ projectId });
  const { error } = await supabase!.rpc('register_push_token', {
    p_token: token,
    p_platform: Platform.OS,
  });
  if (error) throw error;
  await AsyncStorage.setItem(TOKEN_KEY, token);
}

/** Also re-registers a device that is already on, because its token can change. */
export async function getPushStatus(): Promise<PushStatus> {
  if (!supported) return 'unsupported';
  const permission = await Notifications.getPermissionsAsync();
  if (!permission.granted) return permission.canAskAgain ? 'off' : 'blocked';
  if (!(await AsyncStorage.getItem(TOKEN_KEY))) return 'off';
  register().catch((error) => console.warn('Could not refresh the push token', error));
  return 'on';
}

export async function enablePush(): Promise<PushStatus> {
  if (!supported) return 'unsupported';
  // Android 13+ only shows the permission prompt once a channel exists.
  await Notifications.setNotificationChannelAsync('events', {
    name: 'Events and announcements',
    importance: Notifications.AndroidImportance.HIGH,
  });
  const permission = await Notifications.requestPermissionsAsync();
  if (!permission.granted) return permission.canAskAgain ? 'off' : 'blocked';
  await register();
  return 'on';
}

export async function disablePush(): Promise<PushStatus> {
  const token = await AsyncStorage.getItem(TOKEN_KEY);
  if (token) {
    const { error } = await supabase!.rpc('unregister_push_token', { p_token: token });
    if (error) throw error;
    await AsyncStorage.removeItem(TOKEN_KEY);
  }
  return 'off';
}

/** Every notification tap opens the contact page, including taps that launch the app. */
export function useNotificationTaps() {
  const response = Notifications.useLastNotificationResponse();
  const { refresh } = useContact();

  useEffect(() => {
    if (!response) return;
    router.navigate('/contact');
    refresh();
    Notifications.clearLastNotificationResponse();
  }, [response, refresh]);
}
