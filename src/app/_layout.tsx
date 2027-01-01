import {
  DarkTheme,
  DefaultTheme,
  Stack,
  ThemeProvider,
  type ErrorBoundaryProps,
} from 'expo-router';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Body, Button, Card, Heading } from '@/components/ui';
import { ContactProvider } from '@/lib/contact';
import { PushProvider } from '@/lib/push-status';
import { useTheme } from '@/lib/theme';

/** Shown instead of a blank screen if something breaks. */
export function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  const theme = useTheme();
  useEffect(() => console.error(error), [error]);
  // `Screen` can't be used here because it needs the navigation that may have failed.
  return (
    <SafeAreaView style={{ flex: 1, padding: 16, backgroundColor: theme.background }}>
      <Card>
        <Heading>Something went wrong</Heading>
        <Body>Your checklist is safe. Try again, or close and reopen the app.</Body>
        <Button label="Try again" onPress={retry} />
      </Card>
    </SafeAreaView>
  );
}

export default function RootLayout() {
  const theme = useTheme();
  const dark = useColorScheme() === 'dark';
  const base = dark ? DarkTheme : DefaultTheme;
  return (
    <ThemeProvider value={{ ...base, colors: { ...base.colors, background: theme.background } }}>
      <ContactProvider>
        <PushProvider>
          <Stack
            screenOptions={{
              headerStyle: { backgroundColor: theme.background },
              headerTintColor: theme.accent,
              headerTitleStyle: { color: theme.text },
              headerShadowVisible: false,
            }}>
            <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Back' }} />
            <Stack.Screen name="admin" options={{ title: 'Admin' }} />
            <Stack.Screen name="privacy" options={{ title: 'Privacy' }} />
          </Stack>
        </PushProvider>
      </ContactProvider>
    </ThemeProvider>
  );
}
