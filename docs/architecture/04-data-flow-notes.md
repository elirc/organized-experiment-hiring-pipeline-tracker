# Data Flow Notes

## Main request flow

For page routes, the intended path is:
1. `src/app/*/page.tsx`
2. feature server mapper in `src/features/*/server/*`
3. shared service helpers in `src/features/shared/server/hiring-service.ts`
4. shared repository in `src/features/shared/server/hiring-repository.ts`
5. typed dataset in `src/features/shared/data/hiring-dataset.ts`
6. presentational feature component in `src/features/*/components/*`

## Example: dashboard page

1. [src/app/page.tsx](../../src/app/page.tsx) is the route entry.
2. It calls [src/features/dashboard/server/get-dashboard-page-data.ts](../../src/features/dashboard/server/get-dashboard-page-data.ts).
3. That mapper calls:
   - [src/features/shared/server/current-user.ts](../../src/features/shared/server/current-user.ts)
   - [src/features/shared/server/hiring-service.ts](../../src/features/shared/server/hiring-service.ts)
4. The shared service reads raw records from [src/features/shared/server/hiring-repository.ts](../../src/features/shared/server/hiring-repository.ts).
5. The repository returns the typed dataset from [src/features/shared/data/hiring-dataset.ts](../../src/features/shared/data/hiring-dataset.ts).
6. The mapper shapes page-specific view data.
7. [src/features/dashboard/components/dashboard-home.tsx](../../src/features/dashboard/components/dashboard-home.tsx) renders it.

## Why this matters

This structure prevents three common failures:
- route files becoming business-logic dumps
- UI components pulling raw database-shaped data directly
- permission rules getting copied into multiple components

## Permission flow

The notes and decisions pages are the clearest examples:
- [src/features/notes/server/get-notes-page-data.ts](../../src/features/notes/server/get-notes-page-data.ts) filters notes before render
- [src/features/shared/server/permissions.ts](../../src/features/shared/server/permissions.ts) decides what the current user can see
- the UI receives only already-approved data — **for notes**. For decisions, the UI receives every `compensationBand` plus a `canViewCompensation` boolean and does the hiding itself (`src/features/decisions/server/get-decisions-page-data.ts:22`, `:32`; `src/features/decisions/components/decisions-screen.tsx:81`). See `07-auth-and-permissions-notes.md`, P1.

## API flow

The project also includes one explicit route handler:
- [src/app/api/workspace/route.ts](../../src/app/api/workspace/route.ts)

It exists to show that the same shared service layer can support both:
- server-rendered pages
- API responses

## Later migration path

When the project moves to PostgreSQL:
- feature page mappers should stay roughly the same
- shared services should stay roughly the same
- the main swap should happen inside the repository and persistence-adjacent helpers

Caveat on "stay roughly the same": `getWorkspaceSnapshot` loads **every** user, job, candidate, application, interview, assignment, note, decision and activity row on each render and joins them in memory (`hiring-service.ts:38-86`). That is fine for 6 applications; with a database it becomes "load the whole recruiting history per page view". The mappers then filter what they need. A database-backed version will need page-specific queries (or at least pagination), which means the service API — not just the repository — will change.

---

## Line-level trace: the dashboard (`/`)

1. `src/app/page.tsx:4-8` — `HomePage` is an `async` server component; it awaits `getDashboardPageData()` and spreads the result into `<DashboardHome />`.
2. `src/features/dashboard/server/get-dashboard-page-data.ts:10-13` — runs `getCurrentUser()` and `getWorkspaceSnapshot()` in parallel with `Promise.all`.
3. `src/features/shared/server/current-user.ts:7-16` — `cache()`-wrapped; returns the fixed user.
4. `src/features/shared/server/hiring-service.ts:38-86` — also `cache()`-wrapped:
   - `:39` gets the dataset from the repository;
   - `:41-45` builds `Map`s for users, candidates and jobs;
   - `:47-77` maps each application to an `ApplicationRecord`, **throwing** if candidate, job, recruiter or hiring manager is missing (`:53-55`);
   - `:63-75` attaches interviews, assignments, notes (filtered by `applicationId`), the **first** matching decision (`find`, `:70-72`) and activity sorted newest-first by ISO string (`:73-75`);
   - `:82-84` sorts records by `updatedAt` descending.
5. `src/features/shared/server/hiring-repository.ts:5` — `cache(async () => hiringDataset)`: returns the module-level object itself (not a copy).
6. Back in the mapper:
   - `:15-22` counts applications per stage;
   - `:30-55` builds four metric cards;
   - `:56-59` turns stage counts into labelled rows;
   - `:60-67` takes the first four records as "attention items";
   - `:68-79` flattens activity, **formats the timestamp to a display string, then sorts by that string** (`:74`, `:78`), and keeps six.
7. `src/features/dashboard/components/dashboard-home.tsx` — renders props; it declares its prop type as `Awaited<ReturnType<typeof getDashboardPageData>>` (`:6`), so the mapper's return type *is* the screen contract. That is the pattern every screen in this repo uses — a good one: rename a mapper field and the screen stops compiling.

## What each dashboard number means

| Card | Code | Seed value | Caveat |
| --- | --- | --- | --- |
| Open roles | `job.status === "open"` (`:33`) | 3 | the draft coordinator role is excluded — correct |
| Active applications | `application.status === "active"` (`:38-40`) | 6 | every seed application is `active` |
| Upcoming interviews | `interview.status === "scheduled"` (`:45-47`) | 4 | ignores the date: a "scheduled" interview in the past still counts; `int_hana_close` is `scheduled` but its feedback is already `submitted` (`hiring-dataset.ts:327-328`) |
| Decision queue | `record.decision` exists (`:52`) | 3 | includes `offer_sent` (Hana) — not only work "still in play" as the card's detail text says (`:53`) |
| Attention items | first 4 records by `updatedAt` (`:60`) | Avery, Carlos, Hana, Mina | "most recently touched", not "most urgent" — `priority` and `nextStepDueAt` are not consulted |

All of these values were **checked** by running the copied mapper logic over the real dataset (8/8 scratch tests passed; see `08-testing-strategy-notes.md`).

## Bug: activity and schedule sort by display strings

`get-dashboard-page-data.ts:74` formats each event's time with `formatDateTime` (`src/features/shared/lib/formatters.ts:1-7`, `en-US`, `America/Los_Angeles`), and `:78` sorts with `right.when.localeCompare(left.when)`. Comparing `"Apr 5, 9:30 AM"` with `"Apr 5, 12:05 PM"` character by character puts 9 after 1, so 9:30 AM sorts as "newer" than 12:05 PM.

**Checked** with the real formatter and dataset. The six events render in this order:

| Shown position | Event | Display string | Actual rank by time |
| --- | --- | --- | --- |
| 1 | `activity_4` | Apr 5, 9:30 AM | 4th |
| 2 | `activity_5` | Apr 5, 8:05 AM | 5th |
| 3 | `activity_1` | Apr 5, 12:05 PM | 1st (newest) |
| 4 | `activity_2` | Apr 5, 11:05 AM | 2nd |
| 5 | `activity_3` | Apr 5, 10:35 AM | 3rd |
| 6 | `activity_6` | Apr 4, 8:20 AM | 6th |

The interviews page has the same pattern (`get-interviews-page-data.ts:20`, `:28`, ascending). With the current seed it happens to produce the right order; the scratch test confirmed it breaks for `Apr 10` vs `Apr 9` (sorts first) and for `11:00 AM` vs `9:00 AM` on the same day. Month names would also sort alphabetically (`Apr` before `Mar`).

**Fix:** sort on the ISO timestamp (`event.createdAt`, `interview.scheduledAt`) *before* formatting; format last. `hiring-service.ts:73-75` already does it correctly for per-application activity — the mapper re-sorts and breaks it.

## Debugging scenarios (grounded in real code paths)

**D1 — "Every page returns a 500 after I edited the dataset."**
Path: `getWorkspaceSnapshot` throws `Application <id> has an invalid relationship.` when any application points at a missing candidate, job, recruiter or hiring manager (`hiring-service.ts:53-55`). Every page and `/api/workspace` call it, so one bad id takes down the whole app. Confirm by reading the error message in the dev server log; it names the application. **Checked:** setting `app_mina_platform.hiringManagerId` to a missing id throws exactly that message.

**D2 — "The recent-activity list is in the wrong order."**
Path: display-string sort at `get-dashboard-page-data.ts:78` (above). Confirm by comparing the list with `createdAt` values in `hiring-dataset.ts:459-514`.

**D3 — "I added a second decision for an application and the page ignores it."**
Path: `dataset.decisions.find(...)` returns the first match only (`hiring-service.ts:70-72`). **Checked:** a duplicate decision with status `accepted` is silently ignored. Nothing in the types prevents duplicates.

**D4 — "I changed `CURRENT_USER_ID` but the notes page still shows the old user's notes."**
Path: in dev, a full reload re-runs the server components; `cache()` only lasts for one render. If you are viewing a production build (`npm run build && npm start`), pages without dynamic inputs may have been prerendered at build time — rebuild. (Reasoned from Next.js static rendering defaults; not reproduced in this pass.)

**D5 — "TypeScript says my new stage is fine, but the label shows `undefined`."**
Path: `getStageLabel` indexes `stageLabels` (`hiring-service.ts:88-102`). Because `stageLabels` is typed `Record<ApplicationStage, string>`, adding a stage to `ApplicationStage` (`types/hiring.ts:10-19`) without a label is a compile error — so if you see `undefined`, the value came from data that bypassed the type (e.g. a cast like the one at `get-dashboard-page-data.ts:57`).
