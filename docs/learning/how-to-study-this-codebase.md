# How To Study This Codebase

## The right mindset

Do not read this repo folder-by-folder.

Read it by execution path.

The main question to ask is:
- "When a page renders, which files participate, and why does each one exist?"

## Recommended study loop

1. Read `docs/architecture/00-project-goals.md`.
2. Read `docs/architecture/03-domain-model-notes.md`.
3. Read `docs/architecture/04-data-flow-notes.md`.
4. Pick one feature route.
5. Trace it from page entry to feature server mapper to shared service to dataset to screen component.
6. Compare what you saw to `docs/learning/build-journal.md`.
7. Write down where you expected logic to live before checking the code.

## First feature to study

Start with the dashboard:
- route: [src/app/page.tsx](../../src/app/page.tsx)
- feature mapper: [src/features/dashboard/server/get-dashboard-page-data.ts](../../src/features/dashboard/server/get-dashboard-page-data.ts)
- shared service: [src/features/shared/server/hiring-service.ts](../../src/features/shared/server/hiring-service.ts)
- repository: [src/features/shared/server/hiring-repository.ts](../../src/features/shared/server/hiring-repository.ts)
- data source: [src/features/shared/data/hiring-dataset.ts](../../src/features/shared/data/hiring-dataset.ts)
- screen: [src/features/dashboard/components/dashboard-home.tsx](../../src/features/dashboard/components/dashboard-home.tsx)

## Questions to ask while reading

- Why is the route file small?
- Why is the feature mapper not shared across all pages?
- Why is the repository so boring?
- Which file should change if note permissions change?
- Which file should change if the shape of the dashboard cards changes?
- Which file should change if the storage layer becomes PostgreSQL?

## What to notice as you level up

Junior:
- notice where the code lives
- notice what data each file receives

Mid-level:
- notice what logic is intentionally repeated per feature and what is intentionally shared
- notice which files are stable boundaries versus just convenient helpers

Senior:
- notice what can be swapped later without rewriting feature screens
- notice where future complexity will accumulate first
- notice where a rule is *decided* versus where it is *applied* — in this repo the compensation rule is decided in `permissions.ts` and applied in a screen component, which is the opposite of what the docs promised

## Exercise ladder (Goal + Check)

Work top to bottom. Each level assumes the previous one.

### Level 1 — Trace one page (Read)

- **Goal:** follow `/` from route to pixels.
- **Check:** name, in order, `src/app/page.tsx:4-8` → `get-dashboard-page-data.ts:10-13` → `current-user.ts:7-16` and `hiring-service.ts:38-86` → `hiring-repository.ts:5` → `hiring-dataset.ts` → back to the mapper `:24-80` → `dashboard-home.tsx`. Compare with the trace in `docs/architecture/04-data-flow-notes.md`.

### Level 2 — Predict the dashboard numbers (Run)

- **Goal:** compute the four metric cards from `hiring-dataset.ts` by hand.
- **Check:** open roles 3, active applications 6, upcoming interviews 4, decision queue 3. All four were confirmed by running the mapper logic over the dataset. Bonus: name the "upcoming" interview whose feedback is already submitted (`int_hana_close`, `hiring-dataset.ts:322-330`).

### Level 3 — Predict note visibility (Run)

- **Goal:** apply `canViewNote` (`permissions.ts:20-50`) by hand.
- **Check:** Jordan (the demo user) sees 7 of 8 notes and the hidden one is `note_5`; Elena sees none; Sam sees only `note_3`; Priya sees `note_2` and `note_5`. These match the matrix produced by running the unmodified `permissions.ts` against the unmodified dataset.

### Level 4 — Find the sort bug (Run)

- **Goal:** explain why the dashboard's "recent activity" is out of order.
- **Check:** you point at `get-dashboard-page-data.ts:74` (format) and `:78` (sort the formatted string), and predict the displayed order `activity_4, activity_5, activity_1, activity_2, activity_3, activity_6`. That order was reproduced with the repo's own `formatters.ts`. Then explain why the interviews page (`get-interviews-page-data.ts:28`) is correct *by luck* for this data.

### Level 5 — Find where a permission is applied (Read)

- **Goal:** compare the notes and decisions slices.
- **Check:** for notes, the filter is in the mapper (`get-notes-page-data.ts:17-26`); for decisions, the mapper passes `compensationBand` through (`get-decisions-page-data.ts:32`) and the screen hides it (`decisions-screen.tsx:81`). State in one sentence why the second is riskier (adding `"use client"` to the screen would ship the band to the browser).

### Level 6 — Switch user (Needs install)

- **Goal:** see the app as another role.
- **Check:** set `CURRENT_USER_ID` to `"user_elena"` (`current-user.ts:5`), run `npm run dev`, open `/notes`: zero visible notes, "Hidden from this user" shows 8. Open `/decisions`: "Restricted". Revert afterwards. (Expected values come from the Run checks above; the dev server itself was not started in the docs pass.)

### Level 7 — Design the fixes (Read / design)

- **Goal:** fix P1 and P2 from `docs/architecture/07-auth-and-permissions-notes.md` on paper.
- **Check:** (a) the mapper emits `compensationBand: undefined` when access is denied; (b) `canViewCompensation` takes the application and returns false for Noah on `app_avery_revops` and `app_hana_platform`, true for Priya on `app_hana_platform`, true for Ava everywhere. Write the three assertions you would put in a test.

### Level 8 — Plan the database migration (design)

- **Goal:** decide what changes when `hiring-repository.ts` reads PostgreSQL.
- **Check:** your plan names at least: replacing the load-everything `getWorkspaceSnapshot` with page-specific queries (`hiring-service.ts:38-86`), deciding the dangling-reference behaviour (`:53-55`), enforcing one decision per application (a unique constraint, since `find` at `:70-72` hides duplicates), and resolving which copy of `recruiterId`/`hiringManagerId` is authoritative (`types/hiring.ts:81-82` vs `:102-103`).
