# GRIT

**Your personal training OS.** Train hard. Track every rep. Build strength.

GRIT is a mobile-first workout tracker. Users answer a short questionnaire and get a recommended plan. They can adjust their routines, log sets in the gym, and see their volume, consistency, records and bodyweight calculated from what they actually lifted.

Architecture, conventions and design rules are in [CLAUDE.md](CLAUDE.md).

## Features

- Email and password auth with email verification, password reset and persistent sessions. Google sign-in is optional.
- An onboarding questionnaire covering goal, experience, schedule, equipment, style, target muscles and limitations. It can be edited later from Profile.
- An exercise library of 71 movements with technique steps, primary and secondary muscles, rep and rest guidance, filters, favourites and custom exercises.
- A routine builder: add, remove and reorder exercises; set sets, rep ranges, rest and notes; duplicate and delete routines.
- 8 plan templates, from Beginner Full Body to the Arnold Split and advanced splits. Adopting a template copies it into the user's account, where it can be fully edited. Routines can be assigned to weekdays.
- Live workout logging with previous performance, a rest timer that survives a reload, and resume from any page.
- A dashboard showing today's workout, this week, an 8-week volume chart, consistency, personal records (Epley e1RM), bodyweight trend and history.

## Getting started

Requirements: Node 22+, Docker (for local Supabase).

```bash
npm install
cp .env.example .env.local
npm run db:start          # prints the local API URL, anon key and service role key
# put them into .env.local
npm run dev               # http://localhost:3000
```

Local auth emails go to Mailpit at http://127.0.0.1:54324.

## Hosted Supabase setup

1. Link the project and push the migrations:
   ```bash
   npx supabase link --project-ref <project-ref>
   npx supabase db push
   ```
   This applies `supabase/migrations/*`, which contains the schema, RLS, functions and the exercise library and plan template seed.
2. Go to **Authentication > URL Configuration**. Set the Site URL to your deployed URL and add `<site>/**` to the redirect URLs.
3. Go to **Authentication > Email Templates**. Paste `supabase/templates/confirmation.html` (Confirm signup) and `supabase/templates/recovery.html` (Reset password). They link to `/auth/confirm` with a `token_hash`, which works across devices.
4. (Optional) Enable Google under **Authentication > Providers**, then set `NEXT_PUBLIC_GOOGLE_AUTH_ENABLED=true`.
5. Set `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in your host's environment. The service role key is not needed by the app.

## Checks

```bash
npm run lint && npm run typecheck && npm test && npm run build
npm run db:test                                   # RLS and ownership checks (local DB)
E2E_BASE_URL=http://localhost:3000 npm run test:e2e   # with `npm start` running
```
