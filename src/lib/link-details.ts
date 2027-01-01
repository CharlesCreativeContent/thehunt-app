import type Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import type { ImageSourcePropType } from 'react-native';

import { LINK_IMAGES } from '@/content/link-images';

type IconName = ComponentProps<typeof Ionicons>['name'];

export type Brand = { name: string; icon: IconName; color: string };

const TWITTER: Brand = { name: 'Twitter', icon: 'logo-twitter', color: '#1D9BF0' };
const YOUTUBE: Brand = { name: 'YouTube', icon: 'logo-youtube', color: '#FF0000' };
const DISCORD: Brand = { name: 'Discord', icon: 'logo-discord', color: '#5865F2' };
const GITHUB: Brand = { name: 'GitHub', icon: 'logo-github', color: '#24292F' };
const LINKEDIN: Brand = { name: 'LinkedIn', icon: 'logo-linkedin', color: '#0A66C2' };

const BRANDS: Record<string, Brand> = {
  'twitter.com': TWITTER,
  'youtube.com': YOUTUBE,
  'm.youtube.com': YOUTUBE,
  'youtu.be': YOUTUBE,
  'discord.gg': DISCORD,
  'discord.com': DISCORD,
  'github.com': GITHUB,
  'linkedin.com': LINKEDIN,
};

/** Short addresses that don't say where they lead. Pages under shawncharles.com do the same. */
const SHORTENERS = ['t.co', 'bit.ly'];

export type LinkDetails = {
  title: string;
  subtitle?: string;
  image?: ImageSourcePropType;
  brand?: Brand;
  /** First letter of the person or site, for links without a picture. */
  monogram?: string;
  /** Shown as a round photo instead of a logo. */
  person: boolean;
};

/** Works out what to show for a link: its name, a second line, and a photo or logo. */
export function linkDetails(label: string, url: string): LinkDetails {
  const { hostname, pathname } = new URL(url);
  const site = hostname.toLowerCase().replace(/^www\./, '');
  const handle = site === 'twitter.com' ? /^\/(\w+)\/?$/.exec(pathname)?.[1] : undefined;
  const brand = handle ? undefined : BRANDS[site];

  const redirects =
    SHORTENERS.includes(site) || (site === 'shawncharles.com' && pathname !== '/');

  const split = label.indexOf(' - ');
  const title = split > 0 ? label.slice(0, split) : label;
  const rest = split > 0 ? label.slice(split + 3) : undefined;

  let source: string | undefined;
  if (handle) source = `@${handle}`;
  else if (pathname.startsWith('/i/spaces/')) source = 'Twitter Space';
  else if (pathname.startsWith('/i/communities/')) source = 'Twitter community';
  else if (pathname.startsWith('/i/lists/')) source = 'Twitter list';
  else if (brand) source = brand.name;
  else if (!redirects) source = site;

  return {
    title,
    subtitle: rest ?? source,
    image: LINK_IMAGES[handle ? `@${handle.toLowerCase()}` : url] ?? (brand ? undefined : LINK_IMAGES[site]),
    brand,
    monogram: redirects
      ? undefined
      : (handle ? title : site).match(/[\p{L}\p{N}]/u)?.[0].toUpperCase(),
    person: Boolean(handle),
  };
}
