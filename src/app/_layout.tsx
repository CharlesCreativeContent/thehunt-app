import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { useColorScheme } from 'react-native';

import { ContactProvider } from '@/lib/contact';
import { PushProvider } from '@/lib/push-status';

export default function RootLayout() {
  const dark = useColorScheme() === 'dark';
  return (
    <ThemeProvider value={dark ? DarkTheme : DefaultTheme}>
      <ContactProvider>
        <PushProvider>
          <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Back' }} />
            <Stack.Screen name="admin" options={{ title: 'Admin' }} />
          </Stack>
        </PushProvider>
      </ContactProvider>
    </ThemeProvider>
  );
}
