import { Body, Button, Card, Heading, Screen } from '@/components/ui';
import { PAGES } from '@/content/links';
import { openLink } from '@/lib/open-link';

export default function NetworkScreen() {
  return (
    <Screen>
      <Card>
        <Heading>Communities</Heading>
        <Body>Find people on the same path and get support while you search.</Body>
        <Button label="Find a community" onPress={() => openLink(PAGES.communities)} />
      </Card>
      <Card>
        <Heading>Networking</Heading>
        <Body>Meet people who can open doors, and start real conversations.</Body>
        <Button label="Start networking" onPress={() => openLink(PAGES.networking)} />
      </Card>
    </Screen>
  );
}
