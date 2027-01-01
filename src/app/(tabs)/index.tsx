import Ionicons from '@expo/vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';

import { LinkRow, RowGroup } from '@/components/link-row';
import { PushCard } from '@/components/push-card';
import { Body, Button, Card, Heading, Screen } from '@/components/ui';
import { CHECKLIST } from '@/content/checklist';
import { successFeedback, tapFeedback } from '@/lib/haptics';
import { useTheme } from '@/lib/theme';

const STORAGE_KEY = 'checklist-done';
const ALL_IDS = CHECKLIST.flatMap((section) => section.items.map((item) => item.id));

export default function ChecklistScreen() {
  const theme = useTheme();
  // Null until saved progress loads, so an early tap can't overwrite it.
  const [done, setDone] = useState<string[] | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((saved) => setDone(saved ? JSON.parse(saved) : []))
      .catch((error) => {
        console.warn('Could not load checklist progress', error);
        setDone([]);
      });
  }, []);

  const toggle = (id: string) => {
    if (!done) return;
    const next = done.includes(id) ? done.filter((other) => other !== id) : [...done, id];
    const section = CHECKLIST.find(({ items }) => items.some((item) => item.id === id));
    if (next.includes(id) && section?.items.every((item) => next.includes(item.id))) successFeedback();
    else tapFeedback();
    save(next);
  };

  const save = (next: string[]) => {
    setDone(next);
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch((error) =>
      console.warn('Could not save checklist progress', error),
    );
  };

  const startOver = () =>
    Alert.alert('Start the checklist over?', 'This clears every step you have checked off.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Start over', style: 'destructive', onPress: () => save([]) },
    ]);

  const count = ALL_IDS.filter((id) => done?.includes(id)).length;

  const percent = Math.floor((count / ALL_IDS.length) * 100);
  const fill = useAnimatedStyle(() => ({
    width: withTiming(`${(count / ALL_IDS.length) * 100}%`, { duration: 300 }),
  }));

  return (
    <Screen>
      <Card>
        <View style={styles.headingRow}>
          <View style={styles.itemBody}>
            <Heading>Getting a Job Today⁉️</Heading>
          </View>
          <Text style={[styles.percent, { color: theme.accent }]}>{percent}%</Text>
        </View>
        <Body>
          {count === ALL_IDS.length
            ? 'Every step done. Go get that offer!'
            : `${count} of ${ALL_IDS.length} steps done`}
        </Body>
        <View
          accessibilityRole="progressbar"
          accessibilityLabel="Checklist progress"
          accessibilityValue={{ min: 0, max: ALL_IDS.length, now: count }}
          style={[styles.track, { backgroundColor: theme.accentSoft }]}>
          <Animated.View style={[styles.fill, { backgroundColor: theme.accent }, fill]} />
        </View>
      </Card>

      <PushCard when="off" />

      {CHECKLIST.map((section) => (
        <Card key={section.title}>
          <View style={styles.headingRow}>
            <View style={styles.itemBody}>
              <Heading>{section.title}</Heading>
            </View>
            <SectionCount ids={section.items.map((item) => item.id)} done={done} />
          </View>
          {section.intro && <Body>{section.intro}</Body>}
          {section.items.map((item) => {
            const checked = done?.includes(item.id) ?? false;
            return (
              <Pressable
                key={item.id}
                accessibilityRole="checkbox"
                accessibilityState={{ checked }}
                aria-checked={checked}
                onPress={() => toggle(item.id)}
                style={({ pressed }) => [styles.item, pressed && { backgroundColor: theme.pressed }]}>
                <Ionicons
                  name={checked ? 'checkmark-circle' : 'ellipse-outline'}
                  size={26}
                  color={checked ? theme.accent : theme.muted}
                />
                <View style={styles.itemBody}>
                  <Text
                    style={[
                      styles.itemText,
                      { color: checked ? theme.muted : theme.text },
                      checked && { textDecorationLine: 'line-through' },
                    ]}>
                    {item.text}
                  </Text>
                  {item.note && <Body>{item.note}</Body>}
                </View>
              </Pressable>
            );
          })}
          {section.links && (
            <RowGroup>
              {section.links.map((link) => (
                <LinkRow key={link.url} label={link.label} url={link.url} />
              ))}
            </RowGroup>
          )}
        </Card>
      ))}

      {count > 0 && <Button secondary label="Start over" onPress={startOver} />}
    </Screen>
  );
}

function SectionCount({ ids, done }: { ids: string[]; done: string[] | null }) {
  const theme = useTheme();
  const count = ids.filter((id) => done?.includes(id)).length;
  const complete = count === ids.length;
  return (
    <Text
      accessibilityLabel={`${count} of ${ids.length} done`}
      style={[
        styles.badge,
        {
          color: complete ? theme.onAccent : theme.accent,
          backgroundColor: complete ? theme.accent : theme.accentSoft,
        },
      ]}>
      {count}/{ids.length}
    </Text>
  );
}

const styles = StyleSheet.create({
  headingRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  percent: { fontSize: 24, fontWeight: '800', fontVariant: ['tabular-nums'] },
  badge: {
    fontSize: 13,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    overflow: 'hidden',
  },
  track: { height: 10, borderRadius: 5, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 5 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 48,
    marginHorizontal: -8,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 14,
  },
  itemBody: { flex: 1 },
  itemText: { fontSize: 16, lineHeight: 22 },
});
