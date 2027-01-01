import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { useColorScheme } from 'react-native';

import { ContactProvider } from '@/lib/contact';
import { PushProvider } from '@/lib/push-status';
import { useTheme } from '@/lib/theme';

export default function RootLayout() {
  const theme = useTheme();
  const dark = useColorScheme() === 'dark';
  const base = dark ? DarkTheme : DefaultTheme;
  return (
    <ThemeProvider value={{ ...base, colors: { ...base.colors, background: theme.background } }}>
      <ContactProvider>
        <PushProvider>
          <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Back' }} />
            <Stack.Screen
              name="admin"
              options={{
                title: 'Admin',
                headerStyle: { backgroundColor: theme.background },
                headerTintColor: theme.accent,
                headerTitleStyle: { color: theme.text },
                headerShadowVisible: false,
              }}
            />
          </Stack>
        </PushProvider>
      </ContactProvider>
    </ThemeProvider>
  );
}
