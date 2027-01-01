import { Link } from 'expo-router';
import { useState } from 'react';
import { RefreshControl } from 'react-native';

import { PushCard } from '@/components/push-card';
import { TipJar } from '@/components/tip-jar';
import { Body, Button, Card, Heading, LinkRow, Screen } from '@/components/ui';
import { CONTACT_LINKS } from '@/content/links';
import { useContact } from '@/lib/contact';
import { openLink } from '@/lib/open-link';
import { useTheme } from '@/lib/theme';

export default function ContactScreen() {
  const theme = useTheme();
  const { page, announcements, refresh } = useContact();
  const [refreshing, setRefreshing] = useState(false);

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
      <Card>
        <Heading>Live event</Heading>
        {page.eventUrl ? (
          <>
            <Body tone="text">{page.eventTitle}</Body>
            <Button label="Join now" onPress={() => openLink(page.eventUrl)} />
          </>
        ) : (
          <Body>Nothing live right now. Turn on event alerts to hear about the next one.</Body>
        )}
      </Card>

      {announcements.length > 0 && (
        <Card>
          <Heading>Latest announcements</Heading>
          {announcements.map((item) => (
            <Body key={item.id}>
              <Body tone="text">{item.title}</Body>
              {`\n${item.body}\n${new Date(item.created_at).toLocaleDateString()}`}
            </Body>
          ))}
        </Card>
      )}

      {CONTACT_LINKS.filter(({ key }) => key !== 'sandwich' && page.links[key]).map(
        ({ key, label, icon }) => (
          <LinkRow key={key} icon={icon} label={label} url={page.links[key]} />
        ),
      )}

      <TipJar url={page.links.sandwich} />

      <PushCard />

      <Link href="/admin" style={{ color: theme.muted, textAlign: 'center', padding: 12 }}>
        Admin sign in
      </Link>
    </Screen>
  );
}
