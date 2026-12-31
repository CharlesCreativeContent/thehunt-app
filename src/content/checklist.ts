/**
 * The in-app checklist. Edit the text freely, but keep each `id` the same:
 * people's saved progress is stored against it.
 */
export const CHECKLIST: { title: string; items: { id: string; text: string }[] }[] = [
  {
    title: 'Get ready',
    items: [
      { id: 'target-role', text: 'Pick the role you want and 10 companies to target' },
      { id: 'resume', text: 'Update your resume to one page of results, not duties' },
      { id: 'resume-tailor', text: 'Save a version of your resume matched to your target role' },
      { id: 'tracker', text: 'Start a tracker for applications and follow-ups' },
    ],
  },
  {
    title: 'Build your career brand',
    items: [
      { id: 'linkedin', text: 'Refresh your LinkedIn photo, headline and About section' },
      { id: 'portfolio', text: 'Publish a portfolio or page that shows your best work' },
      { id: 'pitch', text: 'Practice a 30-second introduction' },
      { id: 'post', text: 'Post once about something you learned or built' },
    ],
  },
  {
    title: 'Grow your network',
    items: [
      { id: 'community', text: 'Join a community and introduce yourself' },
      { id: 'event', text: 'Attend a live event' },
      { id: 'reach-out', text: 'Message three people who do the job you want' },
      { id: 'referral', text: 'Ask someone you know for a referral' },
    ],
  },
  {
    title: 'Land the job',
    items: [
      { id: 'apply', text: 'Apply to five roles that fit' },
      { id: 'stories', text: 'Write five stories for behavioral interview questions' },
      { id: 'mock', text: 'Do a mock interview' },
      { id: 'thank-you', text: 'Send a thank-you note after each interview' },
      { id: 'negotiate', text: 'Research pay and practice negotiating' },
    ],
  },
];
