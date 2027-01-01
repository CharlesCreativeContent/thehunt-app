import { DropdownList } from '@/components/dropdown';
import { Screen } from '@/components/ui';
import { CAREER_JOURNEY } from '@/content/links';

export default function CareerJourneyScreen() {
  return (
    <Screen>
      <DropdownList sections={CAREER_JOURNEY} />
    </Screen>
  );
}
