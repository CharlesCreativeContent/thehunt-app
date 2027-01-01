import { LinkRow } from '@/components/ui';

/** iOS uses `tip-jar.ios.tsx` instead, because Apple expects tips to be in-app purchases. */
export function TipJar({ url }: { url: string }) {
  return url ? <LinkRow icon="fast-food-outline" label="Buy me a sandwich" url={url} /> : null;
}
