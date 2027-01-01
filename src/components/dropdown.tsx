import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Card, LinkRow } from '@/components/ui';
import type { LinkSection } from '@/content/links';
import { useTheme } from '@/lib/theme';

export function DropdownList({ sections }: { sections: LinkSection[] }) {
  return sections.map((section) => (
    <Card key={section.title}>
      <Dropdown section={section} />
    </Card>
  ));
}

function Dropdown({ section, nested = false }: { section: LinkSection; nested?: boolean }) {
  const theme = useTheme();
  const [open, setOpen] = useState(section.startsOpen ?? false);

  return (
    <View style={[styles.dropdown, nested && [styles.nested, { borderColor: theme.border }]]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={section.title}
        accessibilityState={{ expanded: open }}
        aria-expanded={open}
        onPress={() => setOpen(!open)}
        style={({ pressed }) => [styles.header, { opacity: pressed ? 0.7 : 1 }]}>
        <Text style={[styles.title, nested && styles.nestedTitle, { color: theme.text }]}>
          {section.title}
        </Text>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={22} color={theme.accent} />
      </Pressable>
      {open && (
        <>
          {section.links?.map((link) => (
            <LinkRow key={link.url} icon="link-outline" label={link.label} url={link.url} />
          ))}
          {section.groups?.map((group) => (
            <View key={group.heading} style={styles.group}>
              <Text accessibilityRole="header" style={[styles.groupHeading, { color: theme.muted }]}>
                {group.heading}
              </Text>
              {group.links.map((link) => (
                <LinkRow key={link.url} icon="link-outline" label={link.label} url={link.url} />
              ))}
            </View>
          ))}
          {section.sections?.map((child) => <Dropdown key={child.title} section={child} nested />)}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  dropdown: { gap: 12 },
  nested: { borderWidth: 1, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 6 },
  group: { gap: 8 },
  groupHeading: { fontSize: 14, fontWeight: '700' },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 44 },
  title: { flex: 1, fontSize: 18, fontWeight: '700' },
  nestedTitle: { fontSize: 16, fontWeight: '600' },
});
