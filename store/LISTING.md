# Store listing

Copy and paste these into App Store Connect and Play Console. Check the questionnaire answers yourself
before you submit, because you are the one confirming them.

## Both stores

| Field | Value |
| --- | --- |
| App name | The Hunt: Getting a Job Today |
| Privacy policy | https://thehunt-app.netlify.app/privacy |
| Support page | https://thehunt-app.netlify.app/support |
| Website | https://thehunt-app.netlify.app |
| Category | Business (second choice on Apple: Education) |
| Price | Free |
| Contains ads | No |

### Description

```text
Looking for a job is easier when you know what to do next. The Hunt gives you a clear checklist, places to learn, and people to do it with.

CHECKLIST
Work through your story, portfolio, resume, LinkedIn and more, one step at a time. Your progress is saved on your phone.

LEARNING
Explore roadmaps for 13 career paths, from web development and design to sales, data and recruitment. Search to find what you need.

NETWORK
Find people to follow and communities to join.

CAREER JOURNEY
Get guides for interviewing, negotiating and investing.

LIVE EVENTS
Turn on alerts to hear about live events, networking and communities.

The Hunt is free. There are no ads, and you don't need an account.
```

## Apple

| Field | Value |
| --- | --- |
| Subtitle | Job hunt checklist & roadmaps |
| Promotional text | Know what to do next in your job hunt. Check off each step, explore 13 career roadmaps, find your community and join live events. |
| Keywords | resume,interview,career,portfolio,networking,linkedin,salary,hiring,recruiter,jobs,mentor,negotiate |
| iPhone screenshots | `iphone-6.9` (1320 x 2868) |
| iPad screenshots | `ipad-13` (2064 x 2752) |

**App Privacy.** Tracking: none.

| Data | Why | Linked to the person |
| --- | --- | --- |
| Device ID (the notification address) | App functionality | No |
| Email address (admin sign-in only) | App functionality | Yes |

**Review notes**

```text
The app needs no account. Every public feature works without signing in.

"Admin sign in" at the bottom of Contact is only for the team that runs our events. There is no sign-up in the app. Admins use it to change the live event link and send announcements. A review sign-in is in the App Review sign-in fields.

Tips are optional consumable in-app purchases on the Contact tab. They unlock nothing.
```

Create a separate admin user for the reviewer and put its sign-in in App Store Connect, never in this file.
It can send a real notification to everyone, so remove it after approval.

## Google Play

| Field | Value |
| --- | --- |
| Short description | A job hunt checklist, career roadmaps, communities and live event alerts. |
| App icon | `google-icon-512.png` |
| Feature graphic | `google-feature-graphic.png` |
| Phone screenshots | `google-phone` (1080 x 1920) |
| 7-inch and 10-inch tablet screenshots | `ipad-13` works for both |

**Data safety**

| Question | Answer |
| --- | --- |
| Collects data | Yes: device or other IDs (the notification address), and email address (admin sign-in only) |
| Shares data | No. Supabase, Expo and Google only process it for the app |
| Purpose | App functionality |
| Required or optional | Optional |
| Encrypted in transit | Yes |
| Can people ask for deletion | Yes, by turning alerts off or through the support page |

**App access.** Some features are restricted: give Google the same reviewer sign-in and note.

## Still needed from you

- [ ] A phone number and email for Apple's and Google's reviewers, and a public contact email on Google Play.
- [ ] Permission from the people whose photos are in the app.
- [ ] The three iPhone tips, each with a screenshot of the tip buttons from a real phone (see the main README).
- [ ] Age rating questionnaires in both stores. The app opens outside websites.
- [ ] Android notifications (Firebase). Until they work, take the alert lines and screenshot out of the Google listing.
- [ ] Google may require a closed test with real testers before a new personal account can publish.
