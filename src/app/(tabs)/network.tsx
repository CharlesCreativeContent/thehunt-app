import { DropdownList } from '@/components/dropdown';
import { Screen } from '@/components/ui';
import { NETWORKING } from '@/content/links';

export default function NetworkScreen() {
  return (
    <Screen>
      <DropdownList sections={NETWORKING} />
    </Screen>
  );
}
