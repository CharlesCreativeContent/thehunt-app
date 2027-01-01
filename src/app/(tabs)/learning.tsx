import { DropdownList } from '@/components/dropdown';
import { Screen } from '@/components/ui';
import { LEARNING } from '@/content/links';

export default function LearningScreen() {
  return (
    <Screen>
      <DropdownList sections={LEARNING} />
    </Screen>
  );
}
