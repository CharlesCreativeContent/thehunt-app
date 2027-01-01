import { SearchableList } from '@/components/searchable-list';
import { Screen } from '@/components/ui';
import { LEARNING } from '@/content/links';

export default function LearningScreen() {
  return (
    <Screen>
      <SearchableList sections={LEARNING} placeholder="Search learning links" />
    </Screen>
  );
}
