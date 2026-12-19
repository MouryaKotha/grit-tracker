# GRIT: working notes for Claude and contributors

GRIT is a mobile-first personal training app: onboarding questionnaire, structured plans, a routine builder, an exercise library, live workout logging and a dashboard computed from logged sets.

## Status

**Phase 1 (foundation) is complete.** That covers auth, onboarding, profile, exercise library, routines, plans, workout logging, dashboard and landing page. Lint, typecheck, unit tests, RLS tests and Playwright on desktop and mobile all pass.

Phase 2 has not started. Candidates: richer workout logging (supersets, RPE, warm-up sets, plate calculator), progression suggestions, per-exercise progress charts, `week_starts_on` support in summaries, and PWA/offline support.

## Stack

- Next.js 16 App Router, React 19, TypeScript. Read `node_modules/next/dist/docs` before using an API you are unsure about, because Next 16 differs from older versions.
  - `src/proxy.ts` replaces `middleware.ts`.
  - `PageProps<"/route">` and `LayoutProps` are global types. Run `npx next typegen` after adding a route.
  - `cacheComponents` is deliberately off, because every page here is per-user and dynamic.
- Tailwind CSS v4. Tokens live in `src/app/globals.css` (`@theme`). There is no `tailwind.config`.
- UI primitives are shadcn-style components hand-written on `radix-ui` in `src/components/ui`.
- Supabase (Auth plus Postgres) via `@supabase/ssr`. Use `getClaims()` in the proxy and `getUser()` in the data layer (`src/lib/auth/session.ts`).
- Forms use react-hook-form with Zod 4. The same schema validates on the client and again in the server action.
- Other libraries: Zustand (onboarding draft and rest timer only), Recharts, framer-motion (small layout transitions), GSAP ScrollTrigger (landing hero only), React Three Fiber and drei (landing barbell only), and lucide-react for every icon.
- Tests use Vitest with jsdom for unit tests and Playwright for end-to-end tests.

## Layout

```
src/
  app/                 routes only: pages, layouts, route handlers
    (auth)/            login, signup, forgot/reset password, verify email
    (app)/             signed-in, onboarded area (layout enforces it)
    auth/              confirm + OAuth callback route handlers, error page
    onboarding/
  features/<name>/     everything for one feature
    schema.ts          Zod schemas (shared client/server)
    actions.ts         "use server" mutations returning ActionResult
    queries.ts         server-only reads
    components/
    data/              static source data (exercise library, plan templates)
  components/ui        design-system primitives
  components/layout    app shell (side nav, bottom nav, banners)
  lib/                 env, logger, units, utils, domain vocabulary, supabase clients, auth/session
  types/               database.generated.ts (do not edit) + database.ts aliases
supabase/
  migrations/          schema, RLS, RPCs, generated seed
  templates/           auth email templates (token_hash links)
scripts/               seed SQL generator, RLS/ownership test
tests/unit, tests/e2e
```

## Coding standards

- Server actions return `ActionResult` (`src/lib/action-result.ts`). Never throw to the client. Map database errors with `fromDbError` and log them with `logger`.
- Validate every action input with Zod on the server, even when the client already did.
- Ownership is enforced by RLS. Do not rely on filtering by `owner_id` in app code as the only guard. Multi-row writes go through `SECURITY INVOKER` SQL functions (`save_routine`, `adopt_training_plan`, `start_workout` and others), so RLS still applies and the write is atomic.
- Store weights in kg and heights in cm. Convert at the edges with `src/lib/units.ts`.
- Domain vocabularies (muscles, equipment, goals and so on) live in `src/lib/domain.ts` and are mirrored by SQL check functions. Change both together.
- The exercise library and plan templates are written in TypeScript. After editing them, run `npm run db:seed-sql` to regenerate the seed migration.
- React Compiler lint rules are on. Do not call setState in effects, read refs during render, or use `form.watch`; use `useWatch` or `form.subscribe` instead.
- Keep comments for intent and constraints, not narration.

## Design rules

- The palette is black, white and neutral. `signal` (#ff5b1f) is reserved for live state only: an in-progress workout, the rest timer and today's marker.
- Type: Archivo condensed uppercase for display (`.display`), Inter for body text, JetBrains Mono for eyebrows and labels (`.eyebrow`).
- Radius is 6px. Avoid pill buttons, gradients, glassmorphism and blur, neon, and cursor effects.
- Use only Lucide icons. Never use emoji.
- **No em dashes in user-facing copy.** A Playwright test checks the landing page.
- Never show fake numbers. Never invent reviews, user counts or metrics. Previews of the app on the landing page are labelled "example data". Dashboard numbers come only from logged sets.
- Copy should be plain, specific and short. Avoid marketing filler.
- Design mobile first. Every screen must work at 360px wide, with tap targets of at least 44px.
- Respect `prefers-reduced-motion`. The 3D scene has an SVG fallback when WebGL is unavailable.

## Commands

```bash
npm run dev            # dev server on :3000
npm run lint           # eslint
npm run typecheck      # tsc --noEmit
npm test               # vitest unit tests
npm run build          # production build

# Local database (needs Docker)
npm run db:start       # supabase start; prints URL and keys for .env.local
npm run db:reset       # re-apply migrations from scratch
npm run db:types       # regenerate src/types/database.generated.ts
npm run db:seed-sql    # regenerate the seed migration from TS data
npm run db:test        # RLS and ownership checks against the local DB

# End-to-end (needs local Supabase and a running app)
npm run build && npm start &
E2E_BASE_URL=http://localhost:3000 npm run test:e2e
# If Playwright cannot download browsers, use the system Chrome:
PLAYWRIGHT_CHANNEL=chrome E2E_BASE_URL=http://localhost:3000 npm run test:e2e
```

Always restart `npm start` after `npm run build`. An old server keeps serving stale chunks and the pages break.

## Environment

Copy `.env.example` to `.env.local`. Never commit `.env.local` or any key. `SUPABASE_SERVICE_ROLE_KEY` is used only by tests and scripts and must never be imported into app code.

## Known limitations

- Google sign-in is wired but hidden until `NEXT_PUBLIC_GOOGLE_AUTH_ENABLED=true` and the provider is configured in Supabase. It has not been tested end to end.
- `user_preferences.week_starts_on` is stored but not used yet. Weekly summaries use ISO weeks (Monday).
- When `notFound()` is called in a streamed page, the response returns HTTP 200 with a noindex tag. This is a Next.js streaming behaviour.
- Workout logging covers sets, weight, reps and rest. Supersets, RPE and warm-up sets are out of scope for Phase 1.
