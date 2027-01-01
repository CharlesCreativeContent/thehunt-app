# The Hunt: Getting a Job Today

An iOS and Android app (Expo / React Native) for job hunting and building your career brand.

| Tab | What it does |
| --- | --- |
| Checklist | Job hunt steps with progress saved on the phone |
| Learning | Learning links and career roadmaps, in dropdowns with search |
| Network | Step 1, networking, and communities, with search |
| Career Journey | Steps 2 to 4: interviewing, negotiating and investing |
| Contact | Live event link, latest announcement, socials and "Buy me a sandwich" |

Contact also links to the privacy page (`src/app/privacy.tsx`). Keep it true if the app starts storing anything
new, and keep `site/privacy.html` the same.

**Admin** (link at the bottom of Contact): sign in to change the live event and links, and to send
a notification to everyone with alerts on. "Clear latest announcement" hides that section on Contact
until the next notification. Tapping a notification always opens Contact.

## Run it

```sh
npm install
npx expo start
```

Without a backend the app still works, using the links in `src/content/links.ts`. Notifications and
admin need the setup below. Push also needs a real phone and a development build, not Expo Go.

Photos and logos for links are listed in `src/content/link-images.ts`, with the files in `assets/links`.
To remove someone's photo, delete their line there and the file; their initial shows instead.

## Set up the backend (Supabase)

1. Create a project at [supabase.com](https://supabase.com).
2. Create the tables and deploy the notification sender:

   ```sh
   npx supabase login
   npx supabase link --project-ref YOUR_PROJECT_REF
   npx supabase db push --remote
   npx supabase functions deploy send-notification --use-api
   ```

3. In **Authentication**, turn off new sign-ups, then add your admin user with an email and password.
4. In the **SQL editor**, make that user an admin:

   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'you@example.com';
   ```

5. Copy `.env.example` to `.env.local` and fill in the project URL and public (publishable or anon)
   key. Never use the secret / `service_role` key in the app.

After pulling an update that adds a file in `supabase/migrations`, run `npx supabase db push --remote`
again.

## Set up push and store builds (Expo)

1. `npx eas-cli@latest login`, then `npx eas-cli@latest init`. This adds the project ID that push needs.
2. Add the two values from `.env.local` to the `development`, `preview` and `production`
   environments in your Expo project. Cloud builds do not read `.env.local`.
3. Android: create a Firebase project for `com.shawncharles.thehunt`. Save its `google-services.json`
   in this folder and set `android.googleServicesFile` to its path in `app.json`. Then upload an FCM V1
   service account key with `npx eas-cli@latest credentials`. Never commit that key.
4. iOS: you need an Apple Developer account. EAS offers to create the push key during the first build.
5. Development build:

   ```sh
   npx expo install expo-dev-client
   npx eas-cli@latest build --profile development --platform all
   ```

6. Store build: `npx eas-cli@latest build --profile production --platform all`, then
   `npx eas-cli@latest submit`.

### iPhone tips

Apple expects tips to use In-App Purchase, so iPhones show tips instead of the sandwich link. Android
keeps the link. The tips stay hidden until the App Store offers them:

1. In App Store Connect, accept the Paid Apps agreement and add your bank and tax details.
2. Add three **consumable** in-app purchases with these exact product IDs. You choose each name and price:
   - `com.shawncharles.thehunt.tip.small`
   - `com.shawncharles.thehunt.tip.medium`
   - `com.shawncharles.thehunt.tip.large`
3. Test on a real iPhone with a Sandbox Apple account, using a development build or TestFlight.
4. Submit the three purchases for review together with the app version that first includes them.

The app ID `com.shawncharles.thehunt` can't be changed after the first store release, so change it in
`app.json` first if you want a different one.

## Website and store listing

`site` holds the public pages the stores ask for: [home](https://thehunt-app.netlify.app),
[privacy](https://thehunt-app.netlify.app/privacy) and [support](https://thehunt-app.netlify.app/support).
To publish changes, run `npx netlify-cli deploy --prod --dir . --site thehunt-app` inside `site`.

`store` holds the listing text and answers (`LISTING.md`), screenshots and graphics.

## Checks

```sh
npm run typecheck
npm run lint
npm test
```
