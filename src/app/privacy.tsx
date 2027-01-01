import { IconLinkRow, RowGroup } from '@/components/link-row';
import { Body, Card, Heading, Screen } from '@/components/ui';

/** Deployed from the `site` folder. */
const WEBSITE = 'https://thehunt-app.netlify.app';

const SECTIONS = [
  {
    title: 'The short version',
    text: 'You don’t need an account. The Hunt has no ads and no tracking, and we don’t sell your data.',
  },
  {
    title: 'What stays on your phone',
    text: 'Your checklist progress and a copy of the latest Contact page are saved only on your phone. Deleting the app deletes them.',
  },
  {
    title: 'Event alerts',
    text: 'If you turn on event alerts, we store your phone’s notification address and whether it is an iPhone or Android phone. We use them only to send alerts. Turning alerts off in the app deletes them. If you delete the app first, we remove the address when a later alert can’t be delivered to it. Supabase stores this for us, and Expo, Apple and Google deliver the alerts.',
  },
  {
    title: 'When the app goes online',
    text: 'The app contacts our Supabase service to load the live event, links and latest announcement. Like any online service, it receives your internet address when you connect.',
  },
  {
    title: 'Links and tips',
    text: 'Links open other websites and apps, which have their own privacy policies. Tips on iPhone are handled by Apple. We never see your payment details.',
  },
  {
    title: 'Admin accounts',
    text: 'The team that runs events signs in with an email and password, stored by Supabase.',
  },
  {
    title: 'Children',
    text: 'The Hunt is made for job seekers and isn’t aimed at children under 13.',
  },
  {
    title: 'Questions',
    text: 'Message us from our support page or any of the links on the Contact page.',
  },
];

export default function PrivacyScreen() {
  return (
    <Screen>
      {SECTIONS.map(({ title, text }) => (
        <Card key={title}>
          <Heading>{title}</Heading>
          <Body tone="text">{text}</Body>
        </Card>
      ))}
      <Card>
        <RowGroup>
          <IconLinkRow
            icon="help-buoy-outline"
            color="#1B7A43"
            label="Get support"
            url={`${WEBSITE}/support`}
          />
          <IconLinkRow
            icon="document-text-outline"
            color="#1B7A43"
            label="Full privacy policy"
            url={`${WEBSITE}/privacy`}
          />
        </RowGroup>
      </Card>
      <Body>Last updated January 1, 2027</Body>
    </Screen>
  );
}
