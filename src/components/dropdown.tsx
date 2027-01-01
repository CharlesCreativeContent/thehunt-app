import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, useAnimatedStyle, withTiming } from 'react-native-reanimated';

import { IconTile, LinkRow, RowGroup } from '@/components/link-row';
import { Card } from '@/components/ui';
import type { LinkSection } from '@/content/links';
import { useTheme } from '@/lib/theme';

export function DropdownList({ sections }: { sections: LinkSection[] }) {
  return sections.map((section) => (
    <Card key={section.title}>
      <Dropdown section={section} />
    </Card>
  ));
}

function countLinks(section: LinkSection): number {
  return (
    (section.links?.length ?? 0) +
    (section.groups ?? []).reduce((sum, group) => sum + group.links.length, 0) +
    (section.sections ?? []).reduce((sum, child) => sum + countLinks(child), 0)
  );
}

function Dropdown({ section, nested = false }: { section: LinkSection; nested?: boolean }) {
  const theme = useTheme();
  const [open, setOpen] = useState(section.startsOpen ?? false);
  // Dropdowns that start open should not animate when the screen appears.
  const [tapped, setTapped] = useState(false);
  const chevron = useAnimatedStyle(() => ({
    transform: [{ rotate: withTiming(open ? '180deg' : '0deg', { duration: 200 }) }],
  }));

  return (
    <View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={section.title}
        accessibilityState={{ expanded: open }}
        aria-expanded={open}
        onPress={() => {
          setTapped(true);
          setOpen(!open);
        }}
        style={({ pressed }) => [styles.header, pressed && { backgroundColor: theme.pressed }]}>
        <IconTile icon={section.icon} />
        <View style={styles.headerText}>
          <Text style={[styles.title, nested && styles.nestedTitle, { color: theme.text }]}>
            {section.title}
          </Text>
          <Text style={[styles.count, { color: theme.muted }]}>{countLinks(section)} links</Text>
        </View>
        <Animated.View style={chevron}>
          <Ionicons name="chevron-down" size={20} color={theme.accent} />
        </Animated.View>
      </Pressable>
      {open && (
        <Animated.View entering={tapped ? FadeInDown.duration(200) : undefined} style={styles.content}>
          {section.links && (
            <RowGroup>
              {section.links.map((link) => (
                <LinkRow key={link.url} label={link.label} url={link.url} />
              ))}
            </RowGroup>
          )}
          {section.groups?.map((group) => (
            <View key={group.heading}>
              <Text accessibilityRole="header" style={[styles.groupHeading, { color: theme.accent }]}>
                {group.heading}
              </Text>
              <RowGroup>
                {group.links.map((link) => (
                  <LinkRow key={link.url} label={link.label} url={link.url} />
                ))}
              </RowGroup>
            </View>
          ))}
          {section.sections && (
            <RowGroup>
              {section.sections.map((child) => (
                <Dropdown key={child.title} section={child} nested />
              ))}
            </RowGroup>
          )}
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 60,
    marginHorizontal: -8,
    paddingHorizontal: 8,
    paddingVertical: 8,
    borderRadius: 14,
  },
  headerText: { flex: 1, gap: 2 },
  title: { fontSize: 18, lineHeight: 23, fontWeight: '700' },
  nestedTitle: { fontSize: 16, lineHeight: 21, fontWeight: '600' },
  count: { fontSize: 14, lineHeight: 19 },
  content: { paddingTop: 4 },
  groupHeading: { fontSize: 15, fontWeight: '700', paddingTop: 16, paddingBottom: 4 },
});
