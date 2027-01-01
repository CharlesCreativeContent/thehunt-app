import { isRunningInExpoGo } from 'expo';
import { ErrorCode, useIAP } from 'expo-iap';
import { useEffect, useState } from 'react';

import { Body, Button, Card, Heading } from '@/components/ui';

/** Consumable products in App Store Connect, in display order. Names and prices come from there. */
const TIP_IDS = [
  'com.shawncharles.thehunt.tip.small',
  'com.shawncharles.thehunt.tip.medium',
  'com.shawncharles.thehunt.tip.large',
];

type Props = { url: string };

/** App Store tips. The admin's sandwich link (`url`) is for the other platforms. */
export function TipJar(_props: Props) {
  // Expo Go does not include the purchase module.
  return isRunningInExpoGo() ? null : <AppStoreTips />;
}

function AppStoreTips() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ text: string; error?: boolean } | null>(null);

  const onError = (error: { code?: string }) => {
    setBusy(false);
    if (error.code === ErrorCode.UserCancelled) return;
    if (error.code === ErrorCode.DeferredPayment || error.code === ErrorCode.Pending) {
      setMessage({ text: 'Your tip is waiting for approval.' });
      return;
    }
    console.warn('Tip failed', error);
    setMessage({ text: 'The tip didn’t go through. Please try again.', error: true });
  };

  const { connected, products, fetchProducts, requestPurchase, finishTransaction } = useIAP({
    onPurchaseSuccess: async (purchase) => {
      if (!TIP_IDS.includes(purchase.productId) || purchase.purchaseState !== 'purchased') return;
      setBusy(false);
      setMessage({ text: 'Thank you for the sandwich!' });
      try {
        await finishTransaction({ purchase, isConsumable: true });
      } catch (error) {
        // The payment went through; the App Store sends it again later so it can be finished then.
        console.warn('Could not finish the tip', error);
      }
    },
    onPurchaseError: onError,
  });

  useEffect(() => {
    if (!connected) return;
    fetchProducts({ skus: TIP_IDS, type: 'in-app' }).catch((error) =>
      console.warn('Could not load tips', error),
    );
  }, [connected, fetchProducts]);

  const tips = TIP_IDS.flatMap((id) => products.find((product) => product.id === id) ?? []);
  if (tips.length === 0) return null;

  const tip = async (sku: string) => {
    setBusy(true);
    setMessage(null);
    try {
      await requestPurchase({ request: { apple: { sku } }, type: 'in-app' });
    } catch (error) {
      onError(error as { code?: string });
    }
  };

  return (
    <Card>
      <Heading>Buy me a sandwich</Heading>
      <Body>The Hunt is free. Tips help keep it going and don’t unlock anything extra.</Body>
      {tips.map((product) => (
        <Button
          key={product.id}
          secondary
          label={`${product.title} · ${product.displayPrice}`}
          disabled={busy}
          onPress={() => tip(product.id)}
        />
      ))}
      {message && <Body tone={message.error ? 'danger' : 'text'}>{message.text}</Body>}
    </Card>
  );
}
