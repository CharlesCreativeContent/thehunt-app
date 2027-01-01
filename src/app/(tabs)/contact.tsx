import Ionicons from '@expo/vector-icons/Ionicons';
import { Link } from 'expo-router';
import { useState } from 'react';
import { Pressable, RefreshControl, StyleSheet, Text, View } from 'react-native';

import { IconLinkRow, IconTile, RowGroup } from '@/components/link-row';
import { PushCard } from '@/components/push-card';
import { TipJar } from '@/components/tip-jar';
import { Body, Card, Heading, Screen } from '@/components/ui';
import { CONTACT_LINKS } from '@/content/links';
import { useContact } from '@/lib/contact';
import { openLink } from '@/lib/open-link';
import { useTheme } from '@/lib/theme';

export default function ContactScreen() {
  const theme = useTheme();
  const { page, announcement, refresh } = useContact();
  const [refreshing, setRefreshing] = useState(false);

  const socials = CONTACT_LINKS.filter(({ key }) => key !== 'sandwich' && page.links[key]);

  const onRefresh = async () => {
    setRefreshing(true);
    await refresh();
    setRefreshing(false);
  };

  return (
    <Screen
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.accent} />
      }>
      {page.eventUrl ? (
        <View style={[styles.hero, { backgroundColor: theme.hero }]}>
          <View style={styles.eyebrow}>
            <Ionicons name="radio" size={18} color={theme.heroAccent} />
            <Text style={[styles.eyebrowText, { color: theme.heroAccent }]}>Live event</Text>
          </View>
          <Text accessibilityRole="header" style={styles.heroTitle}>
            {page.eventTitle || 'Join the live event'}
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => openLink(page.eventUrl)}
            style={({ pressed }) => [
              styles.heroButton,
              { backgroundColor: theme.heroAccent, opacity: pressed ? 0.8 : 1 },
            ]}>
            <Text style={[styles.heroButtonText, { color: theme.hero }]}>Join now</Text>
          </Pressable>
        </View>
      ) : (
        <Card>
          <Heading>Live event</Heading>
          <Body>Nothing live right now. Turn on event alerts to hear about the next one.</Body>
        </Card>
      )}

      <PushCard when="off" />

      {announcement && (
        <Card>
          <View style={styles.announcement}>
            <IconTile icon="megaphone" />
            <View style={styles.announcementText}>
              <Heading>Latest announcement</Heading>
              <Body>
                {new Date(announcement.created_at).toLocaleDateString(undefined, { dateStyle: 'long' })}
              </Body>
            </View>
          </View>
          <Text style={[styles.announcementTitle, { color: theme.text }]}>{announcement.title}</Text>
          <Body tone="text">{announcement.body}</Body>
        </Card>
      )}

      {socials.length > 0 && (
        <Card>
          <RowGroup>
            {socials.map(({ key, label, icon, color }) => (
              <IconLinkRow key={key} icon={icon} color={color} label={label} url={page.links[key]} />
            ))}
          </RowGroup>
        </Card>
      )}

      <TipJar url={page.links.sandwich} />

      <PushCard when="on" />

      <Link href="/admin" style={{ color: theme.muted, textAlign: 'center', padding: 14 }}>
        Admin sign in
      </Link>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { borderRadius: 20, borderCurve: 'continuous', padding: 20, gap: 12 },
  eyebrow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  eyebrowText: { fontSize: 15, fontWeight: '700' },
  heroTitle: { color: '#FFFFFF', fontSize: 24, lineHeight: 30, fontWeight: '800' },
  heroButton: {
    minHeight: 50,
    borderRadius: 14,
    borderCurve: 'continuous',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    marginTop: 4,
  },
  heroButtonText: { fontSize: 17, fontWeight: '700' },
  announcement: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  announcementText: { flex: 1 },
  announcementTitle: { fontSize: 17, lineHeight: 23, fontWeight: '600' },
});
