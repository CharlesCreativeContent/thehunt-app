import { IconLinkRow } from '@/components/link-row';
import { Card } from '@/components/ui';

/** iOS uses `tip-jar.ios.tsx` instead, because Apple expects tips to be in-app purchases. */
export function TipJar({ url }: { url: string }) {
  if (!url) return null;
  return (
    <Card>
      <IconLinkRow
        icon="fast-food-outline"
        color="#B45309"
        label="Buy me a sandwich"
        subtitle="Help keep The Hunt free"
        url={url}
      />
    </Card>
  );
}
