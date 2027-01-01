type ChecklistItem = {
  id: string;
  text: string;
  /** Extra guidance shown under the item. */
  note?: string;
};

type ChecklistSection = {
  title: string;
  intro?: string;
  items: ChecklistItem[];
  links?: { label: string; url: string }[];
};

/**
 * The in-app checklist. Edit the text freely, but keep each `id` the same:
 * people's saved progress is stored against it.
 */
export const CHECKLIST: ChecklistSection[] = [
  {
    title: 'Professional checklist',
    items: [
      { id: 'pro-bio', text: 'Bio blurb' },
      { id: 'pro-portfolio', text: 'Portfolio' },
      { id: 'pro-resume', text: 'Resume' },
      { id: 'pro-github', text: 'GitHub (for tech careers)' },
      { id: 'pro-twitter', text: 'Twitter' },
      { id: 'pro-linkedin', text: 'LinkedIn' },
      { id: 'pro-angellist', text: 'AngelList' },
      { id: 'pro-cover-letter', text: 'Cover letter' },
      { id: 'pro-cover-email', text: 'Cover email' },
    ],
  },
  {
    title: 'Tools to install',
    items: [
      { id: 'tool-grammarly', text: 'Grammarly' },
      { id: 'tool-buffer', text: 'Buffer' },
    ],
  },
  {
    title: 'Story blurb',
    intro:
      'This is your bio blurb, a short story about you to share with potential employers.',
    items: [
      { id: 'blurb-write', text: 'Write your bio blurb', note: '80-120 words' },
      { id: 'blurb-check', text: 'Check grammar and punctuation' },
    ],
  },
  {
    title: 'Portfolio',
    intro: 'A simple, well-designed and responsive site.',
    items: [
      { id: 'portfolio-about', text: 'About me', note: 'This could be your bio blurb.' },
      { id: 'portfolio-contact', text: 'Contact information' },
      {
        id: 'portfolio-code',
        text: 'Good examples of your work',
        note: 'Class projects, passion projects and paid work',
      },
      { id: 'portfolio-live', text: 'Your portfolio is live' },
      { id: 'portfolio-styles', text: 'Every page and image loads correctly' },
      { id: 'portfolio-ssl', text: 'No security warning when the site opens' },
    ],
    links: [{ label: 'Example portfolio', url: 'https://shawncharles.com/' }],
  },
  {
    title: 'Resume',
    intro:
      'Gear it towards the career you want. For some jobs you may need to tailor it to the position.',
    items: [
      { id: 'resume-summary', text: 'Summary' },
      { id: 'resume-skills', text: 'Skills' },
      {
        id: 'resume-experience',
        text: 'Work experience',
        note: 'Start with the most recent and go back 5 years. Give older or irrelevant experience only a small description.',
      },
      { id: 'resume-past-tense', text: 'Everything is in past tense' },
      { id: 'resume-outcomes', text: 'Every bullet point has an outcome, not just a listed task' },
      { id: 'resume-volunteering', text: 'Volunteering (optional)' },
      { id: 'resume-education', text: 'Education' },
      { id: 'resume-contact', text: 'Contact information' },
      { id: 'resume-one-page', text: 'One page only' },
      {
        id: 'resume-keywords',
        text: 'Keywords from the job description are in your resume and cover letter',
        note: 'Do this before you submit each application.',
      },
    ],
    links: [
      { label: 'Resume template', url: 'https://bit.ly/3d908uc' },
      { label: 'Canva (use the free version)', url: 'https://canva.com' },
      { label: 'Resume.io (use the free version)', url: 'https://resume.io' },
    ],
  },
  {
    title: 'LinkedIn and AngelList',
    intro: 'LinkedIn and AngelList are your professional resume.',
    items: [
      { id: 'linkedin-headshot', text: 'Professional headshot' },
      {
        id: 'linkedin-title',
        text: 'Title set to your current role',
        note: 'Your job title and where you work or study',
      },
      { id: 'linkedin-location', text: 'Location is listed as City, Location' },
      {
        id: 'linkedin-contact',
        text: 'Contact info is up to date',
        note: 'Email, plus links to your Twitter, portfolio and GitHub',
      },
      {
        id: 'linkedin-url',
        text: 'Personalized LinkedIn URL',
        note: 'You can edit it from the top right corner.',
      },
      { id: 'linkedin-about', text: 'About section includes your story bio blurb' },
      {
        id: 'linkedin-experience',
        text: 'Experience, starting with your most recent work',
        note: 'Make sure to include bullet points.',
      },
      { id: 'linkedin-volunteer', text: 'Volunteer experience (optional)' },
      { id: 'linkedin-education', text: 'Education' },
      {
        id: 'linkedin-skills',
        text: 'Skills and endorsements',
        note: 'Add the skills your field looks for, with the strongest first.',
      },
      { id: 'linkedin-languages', text: 'Languages' },
      { id: 'linkedin-group', text: 'Join a group for your field' },
    ],
    links: [{ label: 'Example: Shawn Charles', url: 'https://linkedin.com/in/shawnxcharles' }],
  },
  {
    title: 'GitHub (for tech careers)',
    intro:
      'If you write code, this is an opportunity to show it to recruiters and hiring managers. Not in tech? Check these off and move on.',
    items: [
      { id: 'github-headshot', text: 'Professional headshot' },
      {
        id: 'github-title',
        text: 'Title and short description',
        note: 'Your job title + short description',
      },
      { id: 'github-location', text: 'Location, City / Country' },
      { id: 'github-portfolio', text: 'Link to your portfolio' },
      {
        id: 'github-readmes',
        text: 'Every project has a readme with a solid picture and is hosted somewhere',
      },
    ],
    links: [
      { label: 'Example: Shawn Charles', url: 'https://github.com/CharlesCreativeContent' },
      {
        label: 'Profile generator',
        url: 'https://rahuldkjain.github.io/gh-profile-readme-generator/',
      },
      { label: 'Readme template', url: 'https://github.com/alecortega/portfolio-template' },
    ],
  },
  {
    title: 'Twitter',
    intro:
      'A great way to stay in touch with news, learn from others in your field, build your brand presence and, most importantly, grow your network.',
    items: [
      { id: 'twitter-headshot', text: 'Professional headshot' },
      {
        id: 'twitter-title',
        text: 'Title and short description',
        note: 'Your job title + short description',
      },
      { id: 'twitter-location', text: 'Your location' },
      { id: 'twitter-portfolio', text: 'Link to your portfolio' },
      { id: 'twitter-follow', text: 'Follow 50 people who work where you will be applying' },
      { id: 'twitter-tweet', text: 'Send one tweet out' },
    ],
    links: [{ label: 'Sample: Ibrahim Gurhan', url: 'https://twitter.com/IbrahimCodes' }],
  },
  {
    title: 'Cover letter and cover email',
    intro:
      'Some companies still request cover letters, and they are a great way to show how interested you are. Focus on the skills that fit the job you want. Start with an introduction: one short opening paragraph that covers:',
    items: [
      { id: 'cover-found', text: 'How did you find the job?' },
      { id: 'cover-know', text: 'Do you know anyone at the company?' },
      { id: 'cover-role', text: 'What’s the role you are applying to?' },
      { id: 'cover-company', text: 'What’s the company?' },
      { id: 'cover-team', text: 'Is there a specific team?' },
      { id: 'cover-qualities', text: 'Some of the qualities that make you a fit for the role' },
    ],
    links: [
      {
        label: 'Example: Bob Boberson',
        url: 'https://docs.google.com/document/d/1UERcWv8rIPROZXEZG5ZFBE6_z8Yhl90ZhAla_owahP0/edit?usp=sharing',
      },
    ],
  },
];
