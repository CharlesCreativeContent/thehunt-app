import type Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';

type IconName = ComponentProps<typeof Ionicons>['name'];

export const PAGES = {
  checklist: 'https://shawncharles.com/checklist',
  resources: 'https://shawncharles.com/jobs',
  communities: 'https://shawncharles.com/communities',
  networking: 'https://linktr.ee/startnetworking',
};

export type LinkKey =
  | 'discord'
  | 'substack'
  | 'twitch'
  | 'twitter'
  | 'youtube'
  | 'tiktok'
  | 'instagram'
  | 'sandwich';

/** Contact page links, in display order. */
export const CONTACT_LINKS: { key: LinkKey; label: string; icon: IconName }[] = [
  { key: 'discord', label: 'Discord', icon: 'logo-discord' },
  { key: 'substack', label: 'Substack', icon: 'mail-outline' },
  { key: 'twitch', label: 'Twitch', icon: 'logo-twitch' },
  { key: 'twitter', label: 'Twitter', icon: 'logo-twitter' },
  { key: 'youtube', label: 'YouTube', icon: 'logo-youtube' },
  { key: 'tiktok', label: 'TikTok', icon: 'logo-tiktok' },
  { key: 'instagram', label: 'Instagram', icon: 'logo-instagram' },
  { key: 'sandwich', label: 'Buy me a sandwich', icon: 'fast-food-outline' },
];

export type ContactPage = {
  eventTitle: string;
  eventUrl: string;
  /** An empty link is hidden on the contact page. */
  links: Record<LinkKey, string>;
};

/** Shown until the admin saves a contact page, and when the app has never been online. */
export const DEFAULT_CONTACT: ContactPage = {
  eventTitle: 'Join the current live event',
  eventUrl: 'https://shawncharles.com/live',
  links: {
    discord: 'https://shawncharles.com/discord',
    substack: 'https://thehuntlive.substack.com',
    twitch: 'https://twitch.tv/shawnbasquiat',
    twitter: 'https://twitter.com/shawnbasquiat',
    youtube: 'https://youtube.com/@ShawnBasquiat',
    tiktok: 'https://www.tiktok.com/@shawnbasquiat',
    instagram: 'https://instagram.com/shawnbasquiat',
    sandwich: 'https://shawncharles.com/sponsor-page',
  },
};
