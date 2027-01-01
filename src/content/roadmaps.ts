import type { LinkSection } from './links';

/**
 * Career Roadmaps on the Learning tab, one dropdown per field.
 * Copied from the matching Linktree pages, so edits made there must be repeated here.
 */
export const CAREER_ROADMAPS: LinkSection[] = [
  {
    title: 'Web Development',
    icon: 'code-slash',
    links: [
      { label: '#100Devs - Learn With Leon', url: 'https://shawncharles.com/100devs' },
      { label: 'FreeCodeCamp', url: 'https://www.freecodecamp.org/' },
      { label: 'Codecademy', url: 'https://www.codecademy.com/' },
      { label: 'App Academy', url: 'https://www.appacademy.io/' },
      {
        label: 'Khan Academy',
        url: 'https://www.khanacademy.org/computing/computer-programming/html-css',
      },
      { label: 'Scrimba Web Dev', url: 'https://scrimba.com/' },
    ],
    sections: [
      {
        title: 'More Software Engineer Resources',
        icon: 'library',
        groups: [
          {
            heading: 'Learning How to Learn',
            links: [
              {
                label: 'Learn How to Learn',
                url: 'https://www.coursera.org/learn/learning-how-to-learn/',
              },
              {
                label: "Don't ask to ask, just ask",
                url: 'https://dontasktoask.com/',
              },
              {
                label: 'An effortless way to improve your memory',
                url: 'https://www.bbc.com/future/story/20180208-an-effortless-way-to-strengthen-your-memory',
              },
              {
                label: 'Study + Anki Flashcard Method',
                url: 'https://youtu.be/W-EpiaPcgTk',
              },
              {
                label: '3 Ways to Avoid Eye Strain While Working at a Computer',
                url: 'https://www.wikihow.com/Avoid-Eye-Strain-While-Working-at-a-Computer',
              },
              {
                label: 'Faster Typing Practice',
                url: 'https://www.keybr.com/',
              },
              {
                label: 'Hand + Wrist Exercises',
                url: 'https://www.youtube.com/watch?v=EiRC80FJbHU',
              },
            ],
          },
          {
            heading: 'Software Engineer Resources',
            links: [
              {
                label: 'Learn HTML & CSS',
                url: 'https://learn.shayhowe.com',
              },
              {
                label: 'Learn CS Layout',
                url: 'http://learnlayout.com/',
              },
              {
                label: 'CSS - Flex Box Froggy',
                url: 'http://flexboxfroggy.com/',
              },
              {
                label: 'CSS - Grid Garden',
                url: 'https://cssgridgarden.com/',
              },
              {
                label: "Mike Monteiro - \"F*ck You, Pay Me\"",
                url: 'https://youtu.be/6h3RJhoqgK8',
              },
            ],
          },
          {
            heading: 'More Resources',
            links: [
              {
                label: 'Intro to Javascript',
                url: 'https://www.codecademy.com/learn/introduction-to-javascript',
              },
              {
                label: 'JavaScript Courses & Tutorials | Codecademy',
                url: 'https://www.codecademy.com/tracks/javascript',
              },
              {
                label: 'Eloquent JavaScript',
                url: 'http://eloquentjavascript.net/3rd_edition/',
              },
              {
                label: 'JavaScript Crash Course For Beginners',
                url: 'https://www.youtube.com/watch?v=hdI2bqOjy3c',
              },
              {
                label: 'JavaScript OOP Crash Course (ES5 & ES6)',
                url: 'https://youtu.be/vDJpGenyHaA',
              },
              {
                label: 'Object-oriented Programming in JavaScript: Made Super Simple | Mosh',
                url: 'https://youtu.be/PFmuCDHHpwk',
              },
              {
                label: 'Object-oriented Programming in 7 minutes | Mosh',
                url: 'https://youtu.be/pTB0EiLXUC8',
              },
              {
                label: 'Four Pillars of Object Oriented Programming (OOP)',
                url: 'https://medium.com/@hamzzza.ahmed95/four-pillars-of-object-oriented-programming-oop-e8d7822aa219',
              },
              {
                label: 'Javascript - The JSWAY',
                url: 'https://github.com/bpesquet/thejsway',
              },
              {
                label: 'JavaScript 30 Projects',
                url: 'https://javascript30.com/',
              },
              {
                label: 'Javascript - Array methods',
                url: 'https://javascript.info/array-methods',
              },
              {
                label: 'Essential JavaScript String Methods',
                url: 'https://levelup.gitconnected.com/essential-javascript-string-methods-f1841dad1961',
              },
              {
                label: 'Learn Git',
                url: 'https://www.codecademy.com/learn/learn-git',
              },
              {
                label: 'Learn Git from the Bottom Up',
                url: 'https://jwiegley.github.io/git-from-the-bottom-up/',
              },
              {
                label: 'Git & GitHub Crash Course For Beginners',
                url: 'https://www.youtube.com/watch?v=SWYqp7iY_Tc',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    title: 'Design',
    icon: 'color-palette',
    groups: [
      {
        heading: 'Network',
        links: [
          {
            label: 'Miss SuperNerd aka TechBadu',
            url: 'https://twitter.com/misssupernerd',
          },
          {
            label: 'Design Queen 👩‍💻❤️✨',
            url: 'https://twitter.com/theruqayyah',
          },
          {
            label: 'Areous 🐐✊🏿 #kbtc22',
            url: 'https://twitter.com/itzareous',
          },
        ],
      },
      {
        heading: 'Communities',
        links: [
          {
            label: 'Design Twitter',
            url: 'https://twitter.com/i/communities/1453877367030484992',
          },
        ],
      },
      {
        heading: 'Events',
        links: [
          {
            label: 'Designers’ Hangout:How to Build Confidence as a Designer with @Mez',
            url: 'https://twitter.com/i/spaces/1mrGmaazlAwGy',
          },
          {
            label: 'Design Process (Legit or Just Vibes)',
            url: 'https://twitter.com/i/spaces/1OyKADDgVzzxb',
          },
          {
            label: 'Design Tests and Tasks (Scam or Legit Hiring Process ?)',
            url: 'https://twitter.com/i/spaces/1OdJrBzpzWXJX',
          },
        ],
      },
      {
        heading: 'Resources',
        links: [
          {
            label: 'The Figma 2021 Crash Course by Example',
            url: 'https://www.youtube.com/watch?v=Gu1so3pz4bA&t=3513s',
          },
          {
            label: 'INTRO TO TYPOGRAPHY: Free Web Design Course | Episode 4',
            url: 'https://www.youtube.com/watch?v=OUp7ale49lI',
          },
          {
            label: '14 Advanced Tips to Design FASTER in Figma',
            url: 'https://www.youtube.com/watch?v=eARLkF2P6Y4',
          },
          {
            label: 'Figma in 5: Auto Layout',
            url: 'https://www.youtube.com/watch?v=TyaGpGDFczw&t=50s',
          },
          {
            label: 'Figma Auto Layout | Getting Started with Auto Layout',
            url: 'https://www.youtube.com/watch?v=Do6HJBj984I',
          },
          {
            label: 'Figma Tutorial: Creating Styles',
            url: 'https://www.youtube.com/watch?v=gtQ_A3imzsg',
          },
          {
            label: 'Figma Crash Course for 2022 (Best Practices & Techniques!!)',
            url: 'https://www.youtube.com/watch?v=MENBUIJ9oow',
          },
          {
            label: 'Color in UI Design | Top 5 Tips',
            url: 'https://www.youtube.com/watch?v=s4XJEukEV3M',
          },
          {
            label: 'How to Choose Colors (Easy 3-Step Process)',
            url: 'https://www.youtube.com/watch?v=KMS3VwGh3HY',
          },
          {
            label: 'How to Use Color in UI Design (UI Principles Series)',
            url: 'https://www.youtube.com/watch?v=IlJo7c3J2Io',
          },
          {
            label: 'Super Practical Guide to Color Theory, Color Models and Perfect Color Palettes | UI Design',
            url: 'https://www.youtube.com/watch?v=GyVMoejbGFg',
          },
          {
            label: 'Hottest UX/UI Design Inspirations for 2022! | UX Design, UI Design, Web Design & More',
            url: 'https://www.youtube.com/watch?v=Hk00Fzdw-ks',
          },
          {
            label: "Apple's MOST USEFUL Design Resource is STUNNING!! (2022 Edition)",
            url: 'https://www.youtube.com/watch?v=BH5d809IH-o',
          },
        ],
      },
      {
        heading: 'Youtube Channels',
        links: [
          {
            label: 'Mizko',
            url: 'https://www.youtube.com/c/Mizko',
          },
          {
            label: 'Figma Design',
            url: 'https://www.youtube.com/c/Figmadesign',
          },
          {
            label: 'Design Course',
            url: 'https://www.youtube.com/c/DesignCourse',
          },
          {
            label: 'Flux with Ran Segall',
            url: 'https://www.youtube.com/c/FluxWithRanSegall',
          },
          {
            label: 'Jesse Showalter',
            url: 'https://www.youtube.com/c/JesseShowalter',
          },
        ],
      },
    ],
  },
  {
    title: 'Developer Relations',
    icon: 'chatbubbles',
    groups: [
      {
        heading: 'Network',
        links: [
          {
            label: 'Yuri👾 - Developer🥑Advocate',
            url: 'https://twitter.com/yuricodesbot',
          },
          {
            label: 'Arit Developer - Developer🥑Advocate',
            url: 'https://twitter.com/aritdeveloper',
          },
          {
            label: 'Jonaed | NoDegree.Com - Developer🥑Advocate',
            url: 'https://twitter.com/nodegreedotcom',
          },
          {
            label: 'Ramón Huidobro - Developer Advocate',
            url: 'https://twitter.com/hola_soy_milk',
          },
          {
            label: 'Tech4Abolition✊🏾 - NaiRobi - DevRel Engineer',
            url: 'https://twitter.com/tech4abolition',
          },
        ],
      },
      {
        heading: 'Events',
        links: [
          {
            label: 'Timeout Tuesday: Tech Talk Q - “How to ‘DevRel’” 🤝🏼👩🏻‍💻',
            url: 'https://twitter.com/i/spaces/1zqKVPnpBgZJB',
          },
          {
            label: 'DevRel: is there a formula of success',
            url: 'https://twitter.com/i/spaces/1MYxNngPrOnxw',
          },
          {
            label: 'DevRel Real Talk #4 // Q&A',
            url: 'https://twitter.com/i/spaces/1vOxwydLmmbGB',
          },
          {
            label: 'Let’s Talk Tech : Developer Relations',
            url: 'https://twitter.com/i/spaces/1yNGaNEoWNNJj',
          },
          {
            label: 'DevRel + Open Source',
            url: 'https://twitter.com/i/spaces/1mnGedpdzzrKX',
          },
        ],
      },
      {
        heading: 'Articles',
        links: [
          {
            label: '7 Tips for Breaking Into DevRel',
            url: 'https://dev.to/dabit3/7-tips-for-breaking-into-devrel-7jk',
          },
          {
            label: 'Developer ‘Marketing’',
            url: 'https://helenmin.com/blog/marketing-to-developers',
          },
          {
            label: 'Technical Community Builder is the Hottest New Job in Tech',
            url: 'https://www.swyx.io/community-builder',
          },
          {
            label: 'What is DevRel?',
            url: 'https://www.whatisdevrel.com/',
          },
          {
            label: 'What is DevRel and how can you start doing it today?',
            url: 'https://dev.to/jacobandrewsky/what-is-devrel-and-how-can-you-start-doing-it-today-lpc',
          },
        ],
      },
      {
        heading: 'Blogs',
        links: [
          {
            label: 'Swyx Idea Showcase',
            url: 'https://www.swyx.io/ideas?filter=devrel',
          },
          {
            label: "The Worst Dev - Hey, I'm Kurt!",
            url: 'https://theworst.dev/content',
          },
          {
            label: 'DevRel — Blog — Mary Thengvall - Community Builder',
            url: 'https://www.marythengvall.com/blog/category/DevRel',
          },
          {
            label: 'Kim Maida',
            url: 'https://maida.kim/',
          },
        ],
      },
      {
        heading: 'Books',
        links: [
          {
            label: 'Business Value of Developer Relations',
            url: 'https://www.amazon.com/dp/1484237471',
          },
          {
            label: 'Hi! | DevRel Handbook',
            url: 'https://www.devrelhandbook.com/',
          },
          {
            label: 'Getting Started in Developer Relations (eBook)',
            url: 'https://learn.samjulien.com/getting-started-in-developer-relations',
          },
          {
            label: 'Product Page | Stephanie Morillo',
            url: 'https://www.stephaniemorillo.co/product-page/the-developer-s-guide-to-content-creation',
          },
          {
            label: 'Developers Relations - How to build and grow a successful Developer Program',
            url: 'https://www.devrelbook.com/',
          },
        ],
      },
      {
        heading: 'Podcasts',
        links: [
          {
            label: 'DevRel Radio',
            url: 'https://devrelrad.io/',
          },
          {
            label: 'Developer Advocate Stories',
            url: 'https://podcasts.apple.com/gb/podcast/developer-advocate-stories/id1527645854',
          },
          {
            label: 'Community Pulse',
            url: 'https://www.communitypulse.io/',
          },
          {
            label: 'The DevRelX Podcast | ex Under the Hood of Developer Marketing | DevRel Podcast',
            url: 'https://www.devrelx.com/podcast',
          },
        ],
      },
    ],
  },
  {
    title: 'Cyber Security',
    icon: 'shield-checkmark',
    groups: [
      {
        heading: 'Network',
        links: [
          {
            label: 'Ilhan - CEO of Everything - Cloud Security',
            url: 'https://twitter.com/syzygiess',
          },
          {
            label: 'Tikki - #SpicyTikki - Cloud Security',
            url: 'https://twitter.com/ubahroon',
          },
          {
            label: '_DeejustDee - CyberSecurity',
            url: 'https://twitter.com/_deejustdee',
          },
        ],
      },
      {
        heading: 'Events',
        links: [
          {
            label: 'Entering Cyber Security',
            url: 'https://twitter.com/i/spaces/1YqJDoBkmLkGV',
          },
          {
            label: 'Cybersecurity: The Career Journey',
            url: 'https://twitter.com/i/spaces/1ypKddaWmzNKW',
          },
        ],
      },
      {
        heading: 'Resources',
        links: [
          {
            label: 'Certified in Cybersecurity',
            url: 'https://t.co/CdRiiEAZK2',
          },
          {
            label: 'Introduction to Information Security',
            url: 'https://t.co/tY8tYvaZVi',
          },
          {
            label: 'Introduction to Ethical Hacking',
            url: 'https://www.mygreatlearning.com/academy/learn-for-free/courses/introduction-to-ethical-hacking',
          },
        ],
      },
    ],
  },
  {
    title: 'Mobile Development',
    icon: 'phone-portrait',
    groups: [
      {
        heading: 'Events',
        links: [
          {
            label: 'Industry Experts Talk 3: Understanding Mobile Applications Development',
            url: 'https://twitter.com/i/spaces/1yoKMZNZqQoGQ',
          },
        ],
      },
      {
        heading: 'Resources',
        links: [
          {
            label: 'Mobile App Development Course at Harvard',
            url: 'https://t.co/6xohlG6h1d',
          },
          {
            label: 'Android Handheld Systems: Part 1',
            url: 'https://t.co/tooeqD6ypx',
          },
          {
            label: 'Mobile Development Course in iOS and Swift 5',
            url: 'https://t.co/pLcYdrLMsV',
          },
          {
            label: 'Mobile App Development with AWS and Java',
            url: 'https://t.co/Ph0UZALxp4',
          },
        ],
      },
    ],
  },
  {
    title: 'Systems',
    icon: 'server',
    groups: [
      {
        heading: 'Events',
        links: [
          {
            label: 'Getting started as a business analyst with Fisayo Ade',
            url: 'https://twitter.com/i/spaces/1vAxRkOeEzYKl',
          },
          {
            label: 'Business, Tech, Professional Mentoring Opportunities 4 UK #ZWITTER',
            url: 'https://twitter.com/i/spaces/1rmGPgMwZnmKN',
          },
        ],
      },
      {
        heading: 'Resources',
        links: [
          {
            label: 'Windows Fundamentals',
            url: 'https://t.co/ldnYErUP1k',
          },
          {
            label: 'Linux for Blue Team',
            url: 'https://t.co/a96UUsk5NU',
          },
          {
            label: '10 System Design courses',
            url: 'https://t.co/E4eKkx4fkm',
          },
        ],
      },
    ],
  },
  {
    title: 'Data',
    icon: 'bar-chart',
    groups: [
      {
        heading: 'Network',
        links: [
          {
            label: 'Jae Taylor',
            url: 'https://twitter.com/jaeintech',
          },
          {
            label: 'Ivy Barley',
            url: 'https://twitter.com/ivybarley',
          },
          {
            label: 'Teneika Askew | Analytics & Automation',
            url: 'https://twitter.com/teneikaask_you',
          },
          {
            label: 'Jessica Ayodele - Data Analyst',
            url: 'https://twitter.com/jessica_xls',
          },
        ],
      },
      {
        heading: 'Communities',
        links: [
          {
            label: 'Data and the Media',
            url: 'https://twitter.com/i/communities/1497408508148469761',
          },
        ],
      },
      {
        heading: 'Events',
        links: [
          {
            label: 'Talk Data To Me: LIVE LinkedIn Profile Reviews with @jessica_xls',
            url: 'https://twitter.com/i/spaces/1ypKddDMwjaKW',
          },
          {
            label: 'Data Analytics',
            url: 'https://twitter.com/i/spaces/1ynKOZadADOxR',
          },
        ],
      },
      {
        heading: 'Resources',
        links: [
          {
            label: 'Data Science with Python for FREE from Google',
            url: 'https://t.co/nFaJG0HPx4',
          },
          {
            label: 'Roadmap for Azure Data Scientist Associate',
            url: 'https://learn.microsoft.com/en-us/certifications/azure-data-scientist/',
          },
          {
            label: 'Introduction to Python Programming',
            url: 'https://t.co/b9zPPiVSFB',
          },
          {
            label: 'SQL for Data Analysis',
            url: 'https://t.co/myvla6PvR3',
          },
          {
            label: 'Data Analysis with Python',
            url: 'https://t.co/RdOSonfIDT',
          },
          {
            label: 'Data Visualization with Python',
            url: 'https://t.co/hOvA3lV7Cy',
          },
          {
            label: 'Harvard Introduction to Data Science with Python',
            url: 'https://www.edx.org/course/introduction-to-data-science-with-python',
          },
          {
            label: 'Python Basics',
            url: 'https://t.co/n8FRTqx0Op',
          },
          {
            label: 'Data Science Foundations',
            url: 'https://t.co/eXGpUyYH8P',
          },
          {
            label: 'ML Crash Course',
            url: 'https://t.co/pfFGLLo2NE',
          },
          {
            label: 'Google Cloud Computing Foundations',
            url: 'https://t.co/8Hrrh3xSgu',
          },
        ],
      },
    ],
  },
  {
    title: 'Social Media and Marketing',
    icon: 'megaphone',
    groups: [
      {
        heading: 'Network',
        links: [
          {
            label: 'The M🌼n3y Mom - COO - Branding',
            url: 'https://twitter.com/themon3ymom',
          },
          {
            label: 'StackieRobinson.ETH(🗝,🗝) - CEO - Finance, Business, Web3',
            url: 'https://twitter.com/stackierobins0n',
          },
          {
            label: 'Joselin Mane✅ - Social Media Strategist',
            url: 'https://twitter.com/joselinmane',
          },
          {
            label: 'Chris Do',
            url: 'https://twitter.com/thechrisdo',
          },
        ],
      },
      {
        heading: 'Events',
        links: [
          {
            label: '#SocialMedia & #Social Data #Analytics. 5 Tips to Connect w/#WEB3',
            url: 'https://twitter.com/i/spaces/1YqGoABMzgbxv',
          },
          {
            label: '#SocialMedia #Marketing Tips - Analytics #NFTs #Metaverse #Crypto',
            url: 'https://twitter.com/i/spaces/1OyKAVXZQkaGb',
          },
        ],
      },
      {
        heading: 'Resources',
        links: [
          {
            label: 'Fundamentals of digital marketing',
            url: 'https://learndigital.withgoogle.com/digitalgarage/course/digital-marketing',
          },
          {
            label: 'Social Media Marketing Professional Certificate',
            url: 'https://www.facebook.com/business/learn/social-media-marketing-certificate-coursera',
          },
          {
            label: 'Social Media Marketing Course',
            url: 'https://academy.hubspot.com/courses/social-media',
          },
          {
            label: 'Neil Patel Free YouTube Marketing And SEO Course',
            url: 'https://t.co/pFHi4vycPO',
          },
          {
            label: 'AI Applications in Marketing & Finance',
            url: 'https://t.co/qFcgB7S0Gk',
          },
          {
            label: 'DIGITAL MARKETING Course',
            url: 'https://t.co/TCIlkptiKr',
          },
        ],
      },
    ],
  },
  {
    title: 'Quality Assurance and SRE',
    icon: 'bug',
    groups: [
      {
        heading: 'Network',
        links: [
          {
            label: 'Fatima',
            url: 'https://twitter.com/fatumtiii',
          },
          {
            label: '🌻Diamond',
            url: 'https://twitter.com/engineeredcurlz',
          },
        ],
      },
      {
        heading: 'Events',
        links: [
          {
            label: 'QA Remote Opportunities',
            url: 'https://twitter.com/i/spaces/1nAKEYLkmLgKL',
          },
          {
            label: 'QaTechBro QA Mentorship Q & A Session',
            url: 'https://twitter.com/i/spaces/1BRKjZOQedaKw',
          },
          {
            label: 'SRE Path: Intro to Site Reliability Engineering',
            url: 'https://twitter.com/i/spaces/1BRJjnmPNVoJw',
          },
        ],
      },
      {
        heading: 'Resources',
        links: [
          {
            label: 'Software Testing Tutorial',
            url: 'https://www.guru99.com/software-testing.html',
          },
          {
            label: 'BA/QA/Scrum Master course',
            url: 'https://t.co/yZB2oIHcVu',
          },
          {
            label: 'LinkedIn SRE course',
            url: 'https://t.co/PBo63vw3mn',
          },
          {
            label: 'Linux, Ansible, SRE, containers, Kubernetes & more',
            url: 'https://t.co/xLRsHKeBpw',
          },
          {
            label: 'Introduction to DevOps and Site Reliability Engineering',
            url: 'https://www.edx.org/course/introduction-to-devops-and-site-reliability-engineering',
          },
          {
            label: 'Introduction to Jenkins',
            url: 'https://t.co/llcRPZoEBG',
          },
          {
            label: 'Introduction to Serverless on Kubernetes',
            url: 'https://www.edx.org/course/introduction-to-serverless-on-kubernetes',
          },
        ],
      },
    ],
  },
  {
    title: 'Sales and Customer Success',
    icon: 'happy',
    groups: [
      {
        heading: 'Network',
        links: [
          {
            label: 'Sham',
            url: 'https://twitter.com/sham_jab',
          },
          {
            label: 'Temz',
            url: 'https://twitter.com/real_temz',
          },
          {
            label: 'WOrldWideJess - #SpicyJess - Customer Success, Sales, & Recruitment',
            url: 'https://twitter.com/w0rldwidejess',
          },
          {
            label: 'Jarrett Albritton @DoctaNYC - Enterprise Account Executive',
            url: 'https://twitter.com/doctanyc',
          },
        ],
      },
      {
        heading: 'Events',
        links: [
          {
            label: 'Crazy Sales Closing Techniques That You Need to Scale Your Business',
            url: 'https://twitter.com/i/spaces/1mnGeRqwjoLJX',
          },
          {
            label: 'Leveraging Customer Success to Reduce Churn',
            url: 'https://twitter.com/i/spaces/1BRJjZblOZpJw',
          },
          {
            label: 'How Customer Success can influence Growth #TeamAptBusinessClass',
            url: 'https://twitter.com/i/spaces/1MYxNgaeqbPKw',
          },
          {
            label: 'Driving Growth With Customer Success. #TeamAptBusinessClass',
            url: 'https://twitter.com/i/spaces/1yoKMZNLWqdGQ',
          },
        ],
      },
      {
        heading: 'Resources',
        links: [
          {
            label: 'How to Get a Customer Success Job — Todd Eby',
            url: 'https://youtu.be/PMpPKbJDdYE',
          },
          {
            label: 'What is Customer Success — A Smart & Actionable Guide',
            url: 'https://www.saleshacker.com/what-is-customer-success/',
          },
          {
            label: '10 Great Examples of Customer Onboarding',
            url: 'https://www.groovehq.com/support/great-examples-of-customer-onboarding',
          },
          {
            label: 'Tapping Into Your Soft Side with Emotional Intelligence',
            url: 'https://www.saleshacker.com/sell-like-a-human/',
          },
          {
            label: 'Sales Development: What It Is, Why It Matters',
            url: 'https://www.saleshacker.com/sales-development/',
          },
          {
            label: 'Top 10 Customer Success Blogs',
            url: 'https://customersuccessbox.com/guides/top-50-resources-for-customer-success#top-10-customer-success-blogs',
          },
          {
            label: 'Top 10 Customer Success Books',
            url: 'https://customersuccessbox.com/guides/top-50-resources-for-customer-success#top-10-customer-success-books',
          },
          {
            label: 'Top 5 Customer Success Communities',
            url: 'https://customersuccessbox.com/guides/top-50-resources-for-customer-success#top-5-customer-success-communities',
          },
          {
            label: 'Top 5 LinkedIn Groups to follow',
            url: 'https://customersuccessbox.com/guides/top-50-resources-for-customer-success#top-5-linkedin-groups-to-follow',
          },
          {
            label: 'Top 5 Influencers to follow',
            url: 'https://customersuccessbox.com/guides/top-50-resources-for-customer-success#top-5-influencers-to-follow',
          },
          {
            label: 'Top Customer Success Courses',
            url: 'https://customersuccessbox.com/guides/top-50-resources-for-customer-success#top-customer-success-courses',
          },
          {
            label: 'Top 5 Customer Success Podcasts',
            url: 'https://customersuccessbox.com/guides/top-50-resources-for-customer-success#top-5-customer-success-podcasts',
          },
          {
            label: 'Top 5 upcoming Customer Success Events',
            url: 'https://customersuccessbox.com/guides/top-50-resources-for-customer-success#top-5-upcoming-customer-success-events',
          },
          {
            label: 'Top 5 Customer Success Newsletter',
            url: 'https://customersuccessbox.com/guides/top-50-resources-for-customer-success#top-5-customer-success-newsletter',
          },
        ],
      },
    ],
  },
  {
    title: 'Product and Project Manager',
    icon: 'clipboard',
    groups: [
      {
        heading: 'Network',
        links: [
          {
            label: 'Queen of the Cool Kids👸🏾 - Miss SuperNerd - Front-End Design & Brand Comms Strategist',
            url: 'https://twitter.com/misssupernerd',
          },
          {
            label: 'Jae Taylor | @MentorMesh - Senior Director of Product',
            url: 'https://twitter.com/jaeintech',
          },
          {
            label: 'Chandeep Khosa - Tech Lead',
            url: 'https://twitter.com/chandeepkhosa',
          },
          {
            label: 'David Nuñez - Director of Tech',
            url: 'https://twitter.com/davidnunez',
          },
          {
            label: 'Anthony Disney - IT Manager',
            url: 'https://twitter.com/buildinglegends',
          },
        ],
      },
      {
        heading: 'Events',
        links: [
          {
            label: 'Product Management in web2 Vs web3',
            url: 'https://twitter.com/i/spaces/1MYxNnnOXvPxw',
          },
          {
            label: 'Pivoting into Product Management',
            url: 'https://twitter.com/i/spaces/1mnxedRYDArJX',
          },
          {
            label: 'Project Management: Professional Certification Path',
            url: 'https://twitter.com/i/spaces/1YqKDqZMzwQGV',
          },
          {
            label: 'Project Management 101 for Beginners AMA Session #PMSpace',
            url: 'https://twitter.com/i/spaces/1OwxWwavXZZxQ',
          },
          {
            label: 'Project Management tips, info & resources with @nisot & @bukki_o #ABPM',
            url: 'https://twitter.com/i/spaces/1yoKMZvvaeDGQ',
          },
          {
            label: 'Project Management for Marketing Agencies',
            url: 'https://twitter.com/i/spaces/1djGXlBZgzXGZ',
          },
          {
            label: 'Let’s talk Project Management with Elizabeth Harrin of @rebelsguideto',
            url: 'https://twitter.com/i/spaces/1ynJOZlZrYAGR',
          },
        ],
      },
      {
        heading: 'Resources',
        links: [
          {
            label: 'Introduction to Project Management',
            url: 'https://www.udemy.com/course/project-management-101-pm101/',
          },
          {
            label: 'KICKOFF™ is a free project management course',
            url: 'https://www.pmi.org/kickoff',
          },
          {
            label: 'Project Management Full Course 2022',
            url: 'https://m.youtube.com/watch?v=ZRaZVLRXctU',
          },
          {
            label: '25 Free Project Management Templates',
            url: 'https://clickup.com/blog/project-management-templates/',
          },
        ],
      },
    ],
  },
  {
    title: 'Recruitment',
    icon: 'person-add',
    groups: [
      {
        heading: 'Network',
        links: [
          {
            label: 'Jessica B. Davis, MBA, M.Ed 🌶',
            url: 'https://twitter.com/w0rldwidejess',
          },
          {
            label: 'Mahi (MyAspirants)🚀',
            url: 'https://twitter.com/myaspirants',
          },
          {
            label: 'Sofia',
            url: 'https://twitter.com/culturedcoder',
          },
          {
            label: 'Dan R',
            url: 'https://twitter.com/D0821Recruits',
          },
          {
            label: 'Heather Colvin ➪ 𝒀𝒐𝒖 𝑷𝒍𝒂𝒚 𝒕𝒐 𝑾𝒊𝒏.',
            url: 'https://twitter.com/RecruitingMVR',
          },
        ],
      },
      {
        heading: 'Communities',
        links: [
          {
            label: 'HackerNews',
            url: 'https://news.ycombinator.com/',
          },
        ],
      },
      {
        heading: 'Events',
        links: [
          {
            label: 'Making it in Tech: Recruiter AMA',
            url: 'https://twitter.com/i/spaces/1lDxLnEvBzyGm',
          },
        ],
      },
      {
        heading: 'Resources',
        links: [
          {
            label: 'Remote Work Resources: 15 Guides',
            url: 'https://recruitment.com/remote/remote-work-resources',
          },
          {
            label: 'The Number 1 Technical Recruiting Cheat Sheet',
            url: 'https://www.celential.ai/blog/technical-recruiting-cheat-sheet/',
          },
          {
            label: "Technical Recruiting Cheat Sheet: A Beginner's Guide",
            url: 'https://www.adaface.com/blog/technical-recruiting-cheat-sheet/',
          },
          {
            label: 'Technical Recruiting: The Skills And Best Practices',
            url: 'https://recruitment.com/process/technical-recruiting',
          },
          {
            label: 'Newsprompt - Keeping tabs on relevant tech news',
            url: 'https://www.newsprompt.co/',
          },
          {
            label: 'Slashdot - TL;DR version of most tech news sites',
            url: 'https://slashdot.org/',
          },
          {
            label: 'Pymetrics’ game matches you to jobs',
            url: 'https://www.pymetrics.com/',
          },
          {
            label: 'Predictive Index - workplace behavioral expert',
            url: 'http://www.predictiveindex.com/the-predictive-index',
          },
        ],
      },
    ],
  },
  {
    title: 'Web3',
    icon: 'cube',
    groups: [
      {
        heading: 'Network',
        links: [
          {
            label: 'ilhan',
            url: 'https://twitter.com/syzygiess',
          },
          {
            label: 'The M🌼n3y Mom - COO - Branding',
            url: 'https://twitter.com/themon3ymom',
          },
          {
            label: 'StackieRobinson.ETH(🗝,🗝) - CEO - Finance, Business, Web3',
            url: 'https://twitter.com/stackierobins0n',
          },
          {
            label: 'NFTPrincess.eth - Web3',
            url: 'https://twitter.com/princess_nft',
          },
          {
            label: 'Pawn - #HardcorePawn - Web3 Engineer',
            url: 'https://twitter.com/elixir_js',
          },
        ],
      },
      {
        heading: 'Communities',
        links: [
          {
            label: 'CryptoDevHub',
            url: 'https://cryptodevhub.io/',
          },
          {
            label: 'Surge Women of Web3',
            url: 'https://surgewomen.io/',
          },
          {
            label: 'FWB DAO Twitter',
            url: 'https://twitter.com/FWBtweets',
          },
          {
            label: 'Ethereum discord',
            url: 'https://ethereum.org/en/',
          },
          {
            label: 'Buildspace',
            url: 'https://buildspace.so/',
          },
          {
            label: 'Alchemy',
            url: 'https://www.alchemy.com/',
          },
          {
            label: 'Web3 Marketing Discord',
            url: 'https://discord.gg/web3marketing',
          },
        ],
      },
      {
        heading: 'Events',
        links: [
          {
            label: 'Imposter Syndrome in Web3',
            url: 'https://twitter.com/i/spaces/1ynJOaLaOOQKR',
          },
          {
            label: 'How to Fund your Web3 Project with FREE (Non Dilutive) Grant Money',
            url: 'https://twitter.com/i/spaces/1gqxvyvWEgqJB',
          },
          {
            label: 'Web3 Starter Pack - Business Edition',
            url: 'https://twitter.com/i/spaces/1MYGNgrkMewJw',
          },
          {
            label: 'How to Fund your Web3 Project with FREE (Non Dilutive) Grant Money Pt2',
            url: 'https://twitter.com/i/spaces/1yNGaNrvpyRJj',
          },
          {
            label: 'WEB3 DEV Q&A week 53 eth merge',
            url: 'https://twitter.com/i/spaces/1yoKMZvpzBRGQ',
          },
          {
            label: 'Getting started on Solana w/ @Solana’s developer relations team 🚀',
            url: 'https://twitter.com/i/spaces/1djGXPVRYQBGZ',
          },
          {
            label: 'Game Development: Making a great Web3 game 🎮🕹',
            url: 'https://twitter.com/i/spaces/1eaKbNNnpeRKX',
          },
          {
            label: 'Introduction to Web3 with FTX',
            url: 'https://twitter.com/i/spaces/1OwxWwjvemqxQ',
          },
          {
            label: '#SocialMedia #Marketing Tips - Analytics #NFTs #Metaverse #Crypto',
            url: 'https://twitter.com/i/spaces/1OyKAVXZQkaGb',
          },
          {
            label: '#SocialMedia & #Social Data #Analytics. 5 Tips to Connect w/#WEB3',
            url: 'https://twitter.com/i/spaces/1YqGoABMzgbxv',
          },
          {
            label: 'The #BlockchainEvolved show - Game development with @gifdotgames',
            url: 'https://twitter.com/i/spaces/1ynJOaENldXKR',
          },
          {
            label: 'Indie Blockchain Game Development and Management',
            url: 'https://twitter.com/i/spaces/1djxXPlAlnXxZ',
          },
          {
            label: 'Web3 Game Development (play-to-earn games, NFTs and more!)',
            url: 'https://twitter.com/i/spaces/1jMJgLakbzwxL',
          },
        ],
      },
      {
        heading: 'Resources',
        links: [
          {
            label: 'Web3 Onboarding Toolkit: Part 1',
            url: 'https://nigellee.substack.com/p/web3-onboarding-toolkit-part-1-knowledge',
          },
          {
            label: 'Blog - 101 Blockchains',
            url: 'https://101blockchains.com/blog/',
          },
          {
            label: 'Blockchain Blog | Accenture',
            url: 'https://www.accenture.com/us-en/blogs/blockchain-mps',
          },
          {
            label: 'How blockchain can disrupt the status quo',
            url: 'https://www.unisys.com/blog-post/how-blockchain-can-disrupt-the-status-quo-for-unlikely-industries/',
          },
          {
            label: 'IBM Supply Chain and Blockchain Blog',
            url: 'https://www.ibm.com/blogs/blockchain/',
          },
        ],
      },
    ],
  },
];
