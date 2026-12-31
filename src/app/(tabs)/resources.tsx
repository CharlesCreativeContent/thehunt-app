import { Body, Button, Card, Heading, Screen } from '@/components/ui';
import { PAGES } from '@/content/links';
import { openLink } from '@/lib/open-link';

export default function ResourcesScreen() {
  return (
    <Screen>
      <Card>
        <Heading>Job hunting resources</Heading>
        <Body>Tools and links to help you find work, grow your skills and build your career brand.</Body>
        <Button label="Browse resources" onPress={() => openLink(PAGES.resources)} />
      </Card>
      <Card>
        <Heading>The full checklist</Heading>
        <Body>The complete job hunt guide, step by step.</Body>
        <Button secondary label="Open the checklist" onPress={() => openLink(PAGES.checklist)} />
      </Card>
    </Screen>
  );
}
