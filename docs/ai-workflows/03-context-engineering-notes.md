# Context To Include When Asking AI To Change This Repo

Good AI help on this repo depends on naming the exact boundaries involved.

## Always include

- the feature you are changing
- the route file
- the feature mapper file
- any shared server files involved
- whether permissions are relevant
- whether docs should be updated too

## Example: good context for a notes change

- route: `src/app/notes/page.tsx`
- mapper: `src/features/notes/server/get-notes-page-data.ts`
- permission logic: `src/features/shared/server/permissions.ts`
- screen: `src/features/notes/components/notes-screen.tsx`
- rule: filtering must stay server-side

## Example: good context for a jobs change

- route: `src/app/jobs/page.tsx`
- mapper: `src/features/jobs/server/get-jobs-page-data.ts`
- shared service: `src/features/shared/server/hiring-service.ts`
- screen: `src/features/jobs/components/jobs-screen.tsx`

## Do not include unless needed

- every doc in the repo
- unrelated feature slices
- generic instructions about writing clean code
- speculative future architecture

## The key repo-specific rule

If the AI suggestion would move:
- permission logic into components
- shared domain joins into route files
- feature-specific display shaping into shared helpers

then the suggestion is probably a regression.

## Facts to state explicitly in a prompt (verified 2026-10-06)

Models infer conventions from the files they see. If the context pack includes the decisions slice, the model may copy its pattern — so say what is true:

- Every component is a server component; no file contains `"use client"`.
- The current user is a constant (`src/features/shared/server/current-user.ts:5`); there is no session.
- The notes mapper filters with `canViewNote` before returning (`get-notes-page-data.ts:15-26`) — **copy this pattern**.
- The decisions mapper passes `compensationBand` through and the screen hides it (`get-decisions-page-data.ts:32`, `decisions-screen.tsx:81`) — **do not copy this pattern**.
- Sort on ISO timestamps before formatting; `get-dashboard-page-data.ts:78` is a known bug, not a convention.
- Screens type props as `Awaited<ReturnType<typeof get…PageData>>`; keep that.
- There is no test runner; ask for a `node --test` check over the pure modules (`permissions.ts`, `formatters.ts`, `hiring-dataset.ts`) and its output.

## Example: good context for a decisions/compensation change

- mapper: `src/features/decisions/server/get-decisions-page-data.ts`
- policy: `src/features/shared/server/permissions.ts`
- screen: `src/features/decisions/components/decisions-screen.tsx`
- types: `src/features/shared/types/hiring.ts:143-152` (`HiringDecision`)
- seed rows: `src/features/shared/data/hiring-dataset.ts:428-458`
- the reference pattern: `src/features/notes/server/get-notes-page-data.ts`
- the rule: sensitive fields are removed in the mapper; the screen may double-check but must not be the only check
