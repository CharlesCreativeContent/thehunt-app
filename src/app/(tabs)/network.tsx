import { SearchableList } from '@/components/searchable-list';
import { Screen } from '@/components/ui';
import { NETWORKING } from '@/content/links';

export default function NetworkScreen() {
  return (
    <Screen>
      <SearchableList sections={NETWORKING} placeholder="Search people and communities" />
    </Screen>
  );
}
