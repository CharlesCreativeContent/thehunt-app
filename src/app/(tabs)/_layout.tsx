import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import type { ColorValue } from 'react-native';

import { useNotificationTaps } from '@/lib/push';
import { useTheme } from '@/lib/theme';

type IconName = ComponentProps<typeof Ionicons>['name'];

/** The selected tab uses the filled icon. */
function tabIcon(name: IconName & `${string}-outline`) {
  return function TabIcon({ color, size, focused }: { color: ColorValue; size: number; focused: boolean }) {
    const shown = (focused ? name.replace('-outline', '') : name) as IconName;
    return <Ionicons name={shown} size={size} color={color as string} />;
  };
}

export default function TabsLayout() {
  const theme = useTheme();
  useNotificationTaps();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: theme.accent,
        tabBarInactiveTintColor: theme.muted,
        tabBarStyle: { backgroundColor: theme.card, borderTopColor: theme.border },
        headerStyle: { backgroundColor: theme.background },
        headerTitleAlign: 'left',
        // These sit in fixed-height bars, where the largest text sizes would be cut off.
        headerTitleAllowFontScaling: false,
        tabBarAllowFontScaling: false,
        headerTitleStyle: { color: theme.text, fontSize: 28, fontWeight: '800' },
        // Without this the label is squeezed and letters like "g" are cut off.
        tabBarLabelStyle: { fontWeight: '600', lineHeight: 13, flexShrink: 0 },
        headerShadowVisible: false,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: '🦁THE HUNT🎤🔥',
          tabBarLabel: 'Checklist',
          tabBarIcon: tabIcon('checkbox-outline'),
        }}
      />
      <Tabs.Screen
        name="learning"
        options={{
          title: 'Learning',
          tabBarIcon: tabIcon('school-outline'),
        }}
      />
      <Tabs.Screen
        name="network"
        options={{
          title: 'Network',
          tabBarIcon: tabIcon('people-outline'),
        }}
      />
      <Tabs.Screen
        name="career"
        options={{
          title: 'Career Journey',
          // The full name is cut off in one of five tabs.
          tabBarLabel: 'Career',
          tabBarIcon: tabIcon('trending-up-outline'),
        }}
      />
      <Tabs.Screen
        name="contact"
        options={{
          title: 'Contact',
          tabBarIcon: tabIcon('radio-outline'),
        }}
      />
    </Tabs>
  );
}
