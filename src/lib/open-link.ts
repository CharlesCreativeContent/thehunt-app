import { Alert, Linking } from 'react-native';

export function isWebUrl(value: string) {
  try {
    const { protocol, hostname } = new URL(value);
    return (protocol === 'https:' || protocol === 'http:') && hostname.includes('.');
  } catch {
    return false;
  }
}

/** Uses the system handler so social links open in their own app when it is installed. */
export async function openLink(url: string) {
  if (!isWebUrl(url)) return;
  try {
    await Linking.openURL(url);
  } catch (error) {
    console.warn('Could not open link', error);
    Alert.alert('Couldn’t open this link', 'Check your connection and try again.');
  }
}
