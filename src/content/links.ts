import type Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';

import { CAREER_ROADMAPS } from './roadmaps';
import {
  COMMUNITIES,
  INTERVIEWING,
  INVESTING,
  NEGOTIATING,
  START_NETWORKING,
} from './steps';

type IconName = ComponentProps<typeof Ionicons>['name'];

export type PageLink = { label: string; url: string };

export type LinkSection = {
  title: string;
  icon: IconName;
  links?: PageLink[];
  /** Links under headings. */
  groups?: { heading: string; links: PageLink[] }[];
  /** Dropdowns inside this one. */
  sections?: LinkSection[];
  startsOpen?: boolean;
};

/** Dropdowns on the Learning tab. */
export const LEARNING: LinkSection[] = [
  {
    title: 'Start Learning',
    icon: 'book',
    startsOpen: true,
    links: [
      {
        label: 'Learn How to Learn',
        url: 'https://www.coursera.org/learn/learning-how-to-learn/',
      },
      { label: "Don't Ask to Ask, JUST ASK YOUR QUESTIONS", url: 'https://dontasktoask.com/' },
      {
        label: 'An Effortless Way to Improve your Memory',
        url: 'https://www.bbc.com/future/story/20180208-an-effortless-way-to-strengthen-your-memory',
      },
      {
        label: 'Learn Tech Job Titles',
        url: 'https://skillcrush.com/blog/41-tech-job-titles/',
      },
      {
        label: 'Quiz to find the right job title for YOU!',
        url: 'https://quiz.techbychoice.org/',
      },
      {
        label: 'Learn Computer Science from Georgia Tech',
        url: 'https://www.udacity.com/georgia-tech',
      },
    ],
  },
  {
    title: 'Career Roadmaps',
    icon: 'map',
    startsOpen: true,
    sections: CAREER_ROADMAPS,
  },
];

/** Dropdowns on the Network tab. */
export const NETWORKING: LinkSection[] = [
  { title: 'STEP #1 - Start Networking', icon: 'people', links: START_NETWORKING },
  { title: 'Join Communities', icon: 'chatbubbles', links: COMMUNITIES },
];

/** Dropdowns on the Career Journey tab. Step 1 is on the Network tab. */
export const CAREER_JOURNEY: LinkSection[] = [
  { title: 'STEP #2 - Start Interviewing', icon: 'mic', links: INTERVIEWING },
  { title: 'STEP #3 - Start Negotiating', icon: 'cash', links: NEGOTIATING },
  { title: 'STEP #4 - Start Investing', icon: 'rocket', links: INVESTING },
];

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
export const CONTACT_LINKS: { key: LinkKey; label: string; icon: IconName; color: string }[] = [
  { key: 'discord', label: 'Discord', icon: 'logo-discord', color: '#5865F2' },
  { key: 'substack', label: 'Substack', icon: 'mail-outline', color: '#E8590C' },
  { key: 'twitch', label: 'Twitch', icon: 'logo-twitch', color: '#9146FF' },
  { key: 'twitter', label: 'Twitter', icon: 'logo-twitter', color: '#1D9BF0' },
  { key: 'youtube', label: 'YouTube', icon: 'logo-youtube', color: '#FF0000' },
  { key: 'tiktok', label: 'TikTok', icon: 'logo-tiktok', color: '#111111' },
  { key: 'instagram', label: 'Instagram', icon: 'logo-instagram', color: '#D62976' },
  { key: 'sandwich', label: 'Buy me a sandwich', icon: 'fast-food-outline', color: '#B45309' },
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
