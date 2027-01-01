import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { Card, LinkRow } from '@/components/ui';
import type { LinkSection } from '@/content/links';
import { useTheme } from '@/lib/theme';

export function DropdownList({ sections }: { sections: LinkSection[] }) {
  return sections.map((section) => <Dropdown key={section.title} section={section} />);
}

function Dropdown({ section }: { section: LinkSection }) {
  const theme = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <Card>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={section.title}
        accessibilityState={{ expanded: open }}
        aria-expanded={open}
        onPress={() => setOpen(!open)}
        style={({ pressed }) => [styles.header, { opacity: pressed ? 0.7 : 1 }]}>
        <Text style={[styles.title, { color: theme.text }]}>{section.title}</Text>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={22} color={theme.accent} />
      </Pressable>
      {open &&
        section.links.map((link) => (
          <LinkRow key={link.url} icon="link-outline" label={link.label} url={link.url} />
        ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 44 },
  title: { flex: 1, fontSize: 18, fontWeight: '700' },
});
