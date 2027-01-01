import { useScrollToTop } from 'expo-router';
import { useRef, type PropsWithChildren } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type ScrollViewInstance,
  type ScrollViewProps,
  type TextInputProps,
} from 'react-native';

import { useTheme } from '@/lib/theme';

export function Screen({ children, ...props }: ScrollViewProps) {
  const theme = useTheme();
  const scroll = useRef<ScrollViewInstance>(null);
  // Tapping the current tab again returns to the top.
  useScrollToTop(scroll);
  return (
    <ScrollView
      ref={scroll}
      style={{ flex: 1, backgroundColor: theme.background }}
      contentContainerStyle={styles.screen}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      automaticallyAdjustKeyboardInsets
      {...props}>
      {children}
    </ScrollView>
  );
}

export function Card({ children }: PropsWithChildren) {
  const theme = useTheme();
  return (
    <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
      {children}
    </View>
  );
}

export function Heading({ children }: PropsWithChildren) {
  const theme = useTheme();
  return (
    <Text accessibilityRole="header" style={[styles.heading, { color: theme.text }]}>
      {children}
    </Text>
  );
}

export function Body({ children, tone = 'muted' }: PropsWithChildren<{ tone?: 'muted' | 'text' | 'danger' }>) {
  const theme = useTheme();
  return <Text style={[styles.body, { color: theme[tone] }]}>{children}</Text>;
}

export function Button({
  label,
  onPress,
  disabled,
  secondary,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  secondary?: boolean;
}) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: Boolean(disabled) }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: secondary ? theme.accentSoft : theme.accent,
          opacity: disabled ? 0.45 : pressed ? 0.8 : 1,
        },
      ]}>
      <Text style={[styles.buttonText, { color: secondary ? theme.accent : theme.onAccent }]}>
        {label}
      </Text>
    </Pressable>
  );
}

export function Field({ label, ...props }: TextInputProps & { label: string }) {
  const theme = useTheme();
  return (
    <View style={{ gap: 6 }}>
      <Text style={[styles.fieldLabel, { color: theme.text }]}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={theme.muted}
        style={[
          styles.input,
          { color: theme.text, borderColor: theme.border, backgroundColor: theme.background },
          props.multiline && { minHeight: 90, textAlignVertical: 'top' },
        ]}
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { padding: 16, paddingBottom: 40, gap: 14, width: '100%', maxWidth: 640, alignSelf: 'center' },
  card: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 20,
    borderCurve: 'continuous',
    padding: 16,
    gap: 12,
    boxShadow: '0 2px 10px rgba(12, 32, 20, 0.05)',
  },
  heading: { fontSize: 20, lineHeight: 26, fontWeight: '700' },
  body: { fontSize: 15, lineHeight: 22 },
  button: { minHeight: 48, borderRadius: 14, borderCurve: 'continuous', paddingHorizontal: 16, paddingVertical: 12, alignItems: 'center', justifyContent: 'center' },
  buttonText: { fontSize: 16, fontWeight: '700', textAlign: 'center' },
  fieldLabel: { fontSize: 14, fontWeight: '600' },
  input: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 11, fontSize: 16 },
});
