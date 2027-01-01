import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

/** Phones without vibration, and older builds of the app, skip it quietly. */
const quietly = (feedback: () => Promise<void>) => {
  if (Platform.OS !== 'web') feedback().catch(() => {});
};

export const tapFeedback = () => quietly(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light));
export const successFeedback = () =>
  quietly(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success));
