import * as WebBrowser from 'expo-web-browser';
import { Alert, Linking, Platform, Share } from 'react-native';

/** Sites with their own phone app, and short addresses that may lead to one. */
const APP_SITES = [
  'amazon.com',
  'bit.ly',
  'discord.com',
  'discord.gg',
  'facebook.com',
  'instagram.com',
  'linkedin.com',
  'podcasts.apple.com',
  'shawncharles.com',
  't.co',
  'tiktok.com',
  'twitch.tv',
  'twitter.com',
  'x.com',
  'youtu.be',
  'youtube.com',
];

export function isWebUrl(value: string) {
  try {
    const { protocol, hostname } = new URL(value);
    return (protocol === 'https:' || protocol === 'http:') && hostname.includes('.');
  } catch {
    return false;
  }
}

function mayHaveApp(url: string) {
  const host = new URL(url).hostname.toLowerCase();
  return APP_SITES.some((site) => host === site || host.endsWith(`.${site}`));
}

/** Opens social links in their own app when it is installed, and other pages without leaving The Hunt. */
export async function openLink(url: string) {
  if (!isWebUrl(url)) return;
  try {
    if (Platform.OS === 'web' || mayHaveApp(url)) await Linking.openURL(url);
    else await WebBrowser.openBrowserAsync(url);
  } catch (error) {
    console.warn('Could not open link', error);
    Alert.alert('Couldn’t open this link', 'Check your connection and try again.');
  }
}

export async function shareLink(label: string, url: string) {
  try {
    await Share.share(Platform.OS === 'ios' ? { url } : { message: `${label}\n${url}` });
  } catch (error) {
    console.warn('Could not share link', error);
  }
}
