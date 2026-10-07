# Frontend Structure Notes

Frontend baseline:
- React with Next.js App Router
- feature-first organization
- route files in `src/app/*` should stay thin and compose feature modules
- server-rendered pages where practical
- client components used intentionally for interactivity-heavy workflows (status 2026-10-06: **there are none** — no file under `src/` contains `"use client"`; every screen is a server component, and there is no interactivity beyond `next/link` navigation)

Current structure direction:
- `src/features/dashboard/*`
- `src/features/jobs/*`
- `src/features/candidates/*`
- `src/features/interviews/*`
- `src/features/notes/*`
- `src/features/decisions/*`
- `src/features/shared/*`

Current scaffold:
- `src/app/page.tsx` delegates to the dashboard feature
- `src/features/dashboard/components/dashboard-home.tsx` owns the main screen
- `src/features/shared/components/app-shell.tsx` holds shared page chrome

Current route map:
- `src/app/page.tsx`
- `src/app/jobs/page.tsx`
- `src/app/candidates/page.tsx`
- `src/app/interviews/page.tsx`
- `src/app/notes/page.tsx`
- `src/app/decisions/page.tsx`

What belongs in route files:
- call the feature server mapper
- pass mapped data into the feature screen
- remain easy to read in under 20 seconds

What does not belong in route files:
- permission rules
- data joins
- aggregation logic
- formatting-heavy view model construction

Rule of thumb:
- pages assemble screens
- feature folders own feature UI, view models, local schemas, and server-facing calls
- cross-feature UI patterns go in `src/features/shared`

Current shared frontend building blocks:
- [src/features/shared/components/app-shell.tsx](../../src/features/shared/components/app-shell.tsx)
- [src/features/shared/components/section-card.tsx](../../src/features/shared/components/section-card.tsx)
- [src/features/shared/components/status-badge.tsx](../../src/features/shared/components/status-badge.tsx)

Why this is a good training shape:
- each screen is owned by a feature
- each screen can be traced back to one server mapper
- shared UI stays limited and intentional

## Verified details (2026-10-06)

**Route files.** All five feature routes are exactly 8 lines (`src/app/{jobs,candidates,interviews,notes,decisions}/page.tsx`), and so is `src/app/page.tsx`. Each is an `async` server component that awaits one mapper and spreads the result into one screen. The "under 20 seconds" rule holds.

**The screen contract.** Every screen types its props as `Awaited<ReturnType<typeof get…PageData>>` (e.g. `dashboard-home.tsx:6`, `decisions-screen.tsx:6`, `notes-screen.tsx:6`) using an `import type` of the mapper. There is no separate view-model type to keep in sync — the mapper's return value *is* the contract. Rename a field in a mapper and the screen stops compiling. Keep this pattern.

**Screen sizes.** The six screens are 89-128 lines each (838 lines including the three shared components). None fetches data, none holds state.

**Shared components.**

- `app-shell.tsx` (110 lines) — header, the "Current view" card that prints `currentUser.name`, `roleLabel` and a mapper-supplied `focus` sentence (`:71-73`), and the nav (`:29-40`, `:89-105`). The active nav item is passed in as a prop (`activeNav`), not derived from the URL.
- `section-card.tsx` (41 lines) — titled card wrapper.
- `status-badge.tsx` (39 lines) — five tones (`:5-10`) mapped to classes (`:12-18`).

**"Local schemas".** The rule of thumb above says feature folders own "local schemas". None exist; there is no schema/validation library in `package.json` and no input to validate (the app is read-only).

**Copy that disagrees with code.** UI strings are claims too:

- `decisions-screen.tsx:25`: "If the active user changed, the page data would change before the UI rendered." Only the `canViewCompensation` boolean changes; the band is always in the page data (`get-decisions-page-data.ts:32`).
- `notes-screen.tsx:37` and `:43` say leadership visibility is limited to people "on the workflow"; `isLeadershipRole` (`permissions.ts:8-10`) is not workflow-scoped.
- `get-dashboard-page-data.ts:28` says the demo user sees "most hiring-team notes"; Jordan sees **all** five `hiring_team` notes (the one note hidden from him is `private`) — checked in the visibility matrix in `07-auth-and-permissions-notes.md`.

**React Compiler is on** (`next.config.ts:5`, `babel-plugin-react-compiler` `1.0.0` in `package.json:21`). With no client components, it currently has nothing to optimize; it will matter once interactivity is added.

**A dependency points the wrong way.** `hiring-service.ts:4` imports `type StatusBadgeTone` from `src/features/shared/components/status-badge.tsx`, so the server-side service layer depends on a UI component's type (via `getPriorityTone`, `:119-130`). It is type-only, so there is no runtime coupling, but it means the "domain" layer knows about badge colours. Moving `getPriorityTone` into a UI helper (or the tone type into `types/`) would restore the direction.

## Exercises

- **Goal:** confirm the server-only claim. **Check:** a search for `"use client"` under `src/` returns nothing.
- **Goal:** see the screen contract work. **Check:** in `get-notes-page-data.ts:48`, rename `hiddenCount` to `hiddenNotes` in your head; name the file and line that would fail type-checking (`notes-screen.tsx:10`, the destructuring).
- **Goal:** plan a client component safely. **Check:** if you add `"use client"` to `decisions-screen.tsx`, list every prop that becomes visible in the browser payload — including `compensationBand` for roles that "cannot view compensation" — and say which mapper line to change first (`get-decisions-page-data.ts:32`).
