import Ionicons from '@expo/vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { PushCard } from '@/components/push-card';
import { Body, Card, Heading, LinkRow, Screen } from '@/components/ui';
import { CHECKLIST } from '@/content/checklist';
import { PAGES } from '@/content/links';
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
    setDone(next);
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch((error) =>
      console.warn('Could not save checklist progress', error),
    );
  };

  const count = ALL_IDS.filter((id) => done?.includes(id)).length;

  return (
    <Screen>
      <Card>
        <Heading>Getting a job today</Heading>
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
          <View
            style={[
              styles.fill,
              { backgroundColor: theme.accent, width: `${(count / ALL_IDS.length) * 100}%` },
            ]}
          />
        </View>
      </Card>

      <PushCard />

      {CHECKLIST.map((section) => (
        <Card key={section.title}>
          <Heading>{section.title}</Heading>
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
                style={styles.item}>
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
          {section.links?.map((link) => (
            <LinkRow key={link.url} icon="link-outline" label={link.label} url={link.url} />
          ))}
        </Card>
      ))}

      <LinkRow icon="document-text-outline" label="Open the full checklist" url={PAGES.checklist} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  track: { height: 8, borderRadius: 4, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 4 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 44 },
  itemBody: { flex: 1 },
  itemText: { fontSize: 16, lineHeight: 22 },
});
