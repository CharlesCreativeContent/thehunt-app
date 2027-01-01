import type Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';

type IconName = ComponentProps<typeof Ionicons>['name'];

export type LinkSection = {
  title: string;
  links?: { label: string; url: string }[];
  /** Dropdowns inside this one. */
  sections?: LinkSection[];
  startsOpen?: boolean;
};

/** Dropdowns on the Learning tab. */
export const LEARNING: LinkSection[] = [
  {
    title: 'Start Learning',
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
    startsOpen: true,
    sections: [
      {
        title: 'Web Development',
        links: [{ label: 'Web Development Roadmap', url: 'https://linktr.ee/learningwebdevelopment' }],
      },
      {
        title: 'Design',
        links: [{ label: 'Design Roadmap', url: 'https://linktr.ee/uiux.design' }],
      },
      {
        title: 'Developer Relations',
        links: [{ label: 'Developer Relations Roadmap', url: 'https://www.linktr.ee/xdevrelx' }],
      },
      {
        title: 'Cyber Security',
        links: [{ label: 'Cyber Security Roadmap', url: 'https://linktr.ee/xCyberSecurityx' }],
      },
      {
        title: 'Mobile Development',
        links: [{ label: 'Mobile Development Roadmap', url: 'https://linktr.ee/xMobilex' }],
      },
      {
        title: 'Systems',
        links: [{ label: 'Systems Roadmap', url: 'https://linktr.ee/xSystemsx' }],
      },
      {
        title: 'Data',
        links: [{ label: 'Data Roadmap', url: 'https://linktr.ee/xDatax' }],
      },
      {
        title: 'Social Media and Marketing',
        links: [{ label: 'Social Media and Marketing Roadmap', url: 'https://linktr.ee/xmarketingx' }],
      },
      {
        title: 'Quality Assurance and SRE',
        links: [{ label: 'Quality Assurance and SRE Roadmap', url: 'https://linktr.ee/xqax' }],
      },
      {
        title: 'Sales and Customer Success',
        links: [{ label: 'Sales and Customer Success Roadmap', url: 'https://linktr.ee/xsalesx' }],
      },
      {
        title: 'Product and Project Manager',
        links: [{ label: 'Product and Project Manager Roadmap', url: 'https://linktr.ee/xManagementx' }],
      },
      {
        title: 'Recruitment',
        links: [{ label: 'Recruitment Roadmap', url: 'https://linktr.ee/xrecruitmentx' }],
      },
      {
        title: 'Web3',
        links: [{ label: 'Web3 Roadmap', url: 'https://linktr.ee/xweb3x' }],
      },
    ],
  },
];

/** Dropdowns on the Network tab. */
export const NETWORKING: LinkSection[] = [
  {
    title: 'STEP #1 - Start Networking',
    links: [{ label: 'Start Networking and Get Friends', url: 'https://linktr.ee/startnetworking' }],
  },
  {
    title: 'Join Communities',
    links: [{ label: 'Find a Community', url: 'https://shawncharles.com/communities' }],
  },
];

/** Dropdowns on the Career Journey tab. Step 1 is on the Network tab. */
export const CAREER_JOURNEY: LinkSection[] = [
  {
    title: 'STEP #2 - Start Interviewing',
    links: [{ label: 'Start Interviewing and Get Calls', url: 'https://linktr.ee/gettinginterviews' }],
  },
  {
    title: 'STEP #3 - Start Negotiating',
    links: [
      { label: 'Start Negotiating and Get the Job!', url: 'https://linktr.ee/passinginterviews' },
    ],
  },
  {
    title: 'STEP #4 - Start Investing',
    links: [{ label: 'Start a Business', url: 'https://linktr.ee/startupschool' }],
  },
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
