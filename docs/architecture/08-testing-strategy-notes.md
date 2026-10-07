# Testing Strategy Notes

## Current verification level

What is currently automated:
- `npm run lint`
- `npm run build`

Precision note (2026-10-06): these are *available* commands (`package.json:5-10`), not automation — there is no CI configuration in the repository, no test script, and no test runner dependency. They run when someone runs them. They were not run during the 2026-10-06 docs pass (dependencies are not installed in the checkout).

What these checks currently protect:
- TypeScript compatibility
- route wiring
- JSX and lint correctness
- static generation safety for the existing pages

## Why the current level is still useful

For a training-first repo, lint and build verification already teach several important things:
- types are part of architecture, not an afterthought
- route and page contracts should compile cleanly
- a feature is not "done" until it survives verification

## Recommended next automated tests

### Pure logic tests
Target:
- `src/features/shared/server/permissions.ts`
- `src/features/shared/server/hiring-service.ts`

Reason:
- permission and aggregation logic are high-value and easy to regress

### Feature mapper tests
Target:
- each `get-*-page-data.ts` file

Reason:
- these files shape what the UI sees
- they are great places to lock in expected view models

### Route tests
Target:
- `src/app/api/workspace/route.ts`

Reason:
- confirms the shared server layer can be consumed through an API boundary too

## Manual review checklist

- Can the page render without raw dataset knowledge leaking into the component?
- Are sensitive fields filtered before render?
- Does a feature mapper contain page logic rather than generic domain rules?
- If the dataset changed shape, would the type system point to the right files?

## What lint and build cannot catch here (found 2026-10-06)

Type-checking passed on this code (per `docs/learning/build-journal.md`, Stage 5) and these defects remain, because each is type-correct:

- activity and schedule sorted by formatted display strings (`get-dashboard-page-data.ts:74,78`; `get-interviews-page-data.ts:20,28`);
- compensation band passed to the screen for every role (`get-decisions-page-data.ts:32`);
- role-only compensation permission (`permissions.ts:12-18`);
- a duplicated "upcoming interviews" rule (`route.ts:20-22` and `get-dashboard-page-data.ts:45-47`).

That is the case for the "pure logic tests" recommended above: the highest-risk code is pure functions over plain data, which is the cheapest code there is to test.

## Dependency-free checks run in this pass

No test runner is installed, so the checks were done the cheapest honest way: the three dependency-free source files — `src/features/shared/data/hiring-dataset.ts`, `src/features/shared/server/permissions.ts` and `src/features/shared/lib/formatters.ts` — were copied **unmodified** into a scratch folder and imported by a `node --test` file run with `node --experimental-strip-types` (Node 22.16). Logic from `hiring-service.ts` and the mappers, which import React's `cache()`, was copied into the test by hand. Nothing was installed and nothing in the repo was changed.

**Result: 8 tests, 8 passed, 0 failed.**

| # | Check | Outcome |
| --- | --- | --- |
| 1 | Note-visibility matrix for all seven users over the real notes (e.g. Jordan sees 7 of 8; Elena 0; admin 8) | pass — matches the table in `07-auth-and-permissions-notes.md` |
| 2 | For every user, seeing a `hiring_team` note implies seeing an `interview_panel` note on the same application; Sam sees panel but not team | pass — `interview_panel` is the wider audience |
| 3 | `canViewCompensation` is true for Noah (Design HM), and two banded decisions belong to applications he does not manage; false for the coordinator | pass — permission is role-only |
| 4 | Dashboard recent activity order with the real formatter: `activity_4, 5, 1, 2, 3, 6` instead of `1…6` | pass — sort bug confirmed |
| 5 | Interview schedule order is right for the seed; `Apr 10` sorts before `Apr 9`, `11:00 AM` before `9:00 AM` | pass — latent bug confirmed |
| 6 | Dashboard/API numbers: 3 open roles, 6 active applications, 4 scheduled interviews (one with feedback already submitted), 3 decisions, newest record `app_avery_revops` | pass |
| 7 | A dangling `hiringManagerId` makes the snapshot throw `Application app_mina_platform has an invalid relationship.` | pass |
| 8 | A duplicate decision for one application is silently ignored (`find` returns the first) | pass |

Limits: tests 1-3 and 4-5 exercise the real `permissions.ts` and `formatters.ts`; tests 4-8 also rely on hand-copied mapper/service logic, so they prove the logic as written, not that a future edit to those files is covered. These are not committed tests; the repo still has none.

## Suggested first test file (when a runner is added)

The three files above have no framework imports, so a test runner with TypeScript support can import them directly. A minimal first suite, in priority order:

1. `permissions.test.ts` — the matrix in check 1 as a table-driven test; it pins the current policy so P3/P4 decisions (see `07-auth-and-permissions-notes.md`) become visible diffs.
2. `get-decisions-page-data.test.ts` — asserts `compensationBand` is **absent** for a role without access. Fails today; passes after the one-line P1 fix.
3. `get-dashboard-page-data.test.ts` — asserts recent activity is newest-first by `createdAt`. Fails today.
4. `hiring-service.test.ts` — dangling-reference throw (check 7) and the duplicate-decision behaviour (check 8), whichever way you decide it should behave.

Mappers import `getCurrentUser`/`getWorkspaceSnapshot`, which use `cache()` from React; outside a React server render `cache()` simply calls through, but verify that with your chosen runner before relying on it.
