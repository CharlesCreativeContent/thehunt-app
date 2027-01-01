import Ionicons from '@expo/vector-icons/Ionicons';
import { useDeferredValue, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { DropdownList } from '@/components/dropdown';
import { LinkRow, RowGroup } from '@/components/link-row';
import { Body, Card, Heading } from '@/components/ui';
import type { LinkSection } from '@/content/links';
import { searchLinks } from '@/lib/search';
import { useTheme } from '@/lib/theme';

/** Dropdowns with a search box. Results replace the dropdowns while there is something typed. */
export function SearchableList({ sections, placeholder }: { sections: LinkSection[]; placeholder: string }) {
  const theme = useTheme();
  const [query, setQuery] = useState('');
  const search = useDeferredValue(query.trim());
  const results = searchLinks(sections, search);
  const count = results.reduce((sum, group) => sum + group.links.length, 0);

  return (
    <>
      <View style={[styles.box, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Ionicons name="search" size={20} color={theme.muted} />
        <TextInput
          accessibilityLabel={placeholder}
          placeholder={placeholder}
          placeholderTextColor={theme.muted}
          value={query}
          onChangeText={setQuery}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
          style={[styles.input, { color: theme.text }]}
        />
        {query !== '' && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Clear search"
            hitSlop={12}
            onPress={() => setQuery('')}>
            <Ionicons name="close-circle" size={22} color={theme.muted} />
          </Pressable>
        )}
      </View>

      {search !== '' && (
        <View accessibilityLiveRegion="polite">
          <Body>{count === 0 ? 'No matches' : `${count} ${count === 1 ? 'match' : 'matches'}`}</Body>
        </View>
      )}
      {search !== '' && count === 0 && (
        <Card>
          <Heading>Nothing found for “{search}”</Heading>
          <Body>Try fewer words, or a job title, site or person’s name.</Body>
        </Card>
      )}
      {results.map((group) => (
        <Card key={group.title}>
          <Heading>{group.title}</Heading>
          <RowGroup>
            {group.links.map((link, index) => (
              <LinkRow key={index} label={link.label} url={link.url} />
            ))}
          </RowGroup>
        </Card>
      ))}

      {/* Stays mounted so open dropdowns are still open after a search. */}
      <View style={[styles.list, search !== '' && styles.hidden]}>
        <DropdownList sections={sections} />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 50,
    paddingHorizontal: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 16,
    borderCurve: 'continuous',
  },
  input: { flex: 1, minWidth: 0, fontSize: 16, paddingVertical: 12 },
  list: { gap: 14 },
  hidden: { display: 'none' },
});
