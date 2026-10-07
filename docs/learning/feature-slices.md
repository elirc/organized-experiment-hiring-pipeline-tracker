# Feature Slices

## Dashboard

Purpose:
- aggregate top-level recruiting workflow health

Files:
- `src/app/page.tsx`
- `src/features/dashboard/server/get-dashboard-page-data.ts`
- `src/features/dashboard/components/dashboard-home.tsx`

## Jobs

Purpose:
- show requisitions, stage templates, and role-level bottlenecks

Files:
- `src/app/jobs/page.tsx`
- `src/features/jobs/server/get-jobs-page-data.ts`
- `src/features/jobs/components/jobs-screen.tsx`

## Candidates

Purpose:
- show application-centric candidate progress, not just people records

Files:
- `src/app/candidates/page.tsx`
- `src/features/candidates/server/get-candidates-page-data.ts`
- `src/features/candidates/components/candidates-screen.tsx`

## Interviews

Purpose:
- combine scheduling, feedback risk, and interviewer load

Files:
- `src/app/interviews/page.tsx`
- `src/features/interviews/server/get-interviews-page-data.ts`
- `src/features/interviews/components/interviews-screen.tsx`

## Notes

Purpose:
- demonstrate record visibility and server-side filtering

Files:
- `src/app/notes/page.tsx`
- `src/features/notes/server/get-notes-page-data.ts`
- `src/features/notes/components/notes-screen.tsx`

## Decisions

Purpose:
- demonstrate sensitive workflow state and compensation visibility

Files:
- `src/app/decisions/page.tsx`
- `src/features/decisions/server/get-decisions-page-data.ts`
- `src/features/decisions/components/decisions-screen.tsx`

## Shared slice support

Files:
- `src/features/shared/server/*`
- `src/features/shared/components/*`
- `src/features/shared/data/hiring-dataset.ts`
- `src/features/shared/types/hiring.ts`

Study note:
- Each feature slice should be understandable on its own.
- Shared files should explain cross-cutting concerns, not hide feature ownership.

## Slice facts (verified 2026-10-06)

Sizes are line counts of the committed files. Seed values were checked by running the mapper logic over the dataset unless marked otherwise.

| Slice | Mapper (lines) | Screen (lines) | What the mapper really computes | One thing to notice |
| --- | --- | --- | --- | --- |
| Dashboard | 81 | 128 | 4 metrics (3 / 6 / 4 / 3), stage counts, first 4 records as "attention", 6 recent events | recent events sorted by display string — wrong order today (`:74`, `:78`) |
| Jobs | 66 | 117 | per-job rows; open requisitions, total headcount, urgent roles; `jobs[0]` as highlighted job | "active applications" is every application for the job (`:28`); `bottleneck` is the newest application's `nextStep` (`:32-33`) |
| Candidates | 59 | 106 | one row per **application** (not per candidate); 3 summary numbers | "Offer-ready" = stage `decision` or `offer` (`:29-33`) — 2 in the seed (Avery, Hana) (Read) |
| Interviews | 54 | 107 | schedule, interviewer load, overdue-feedback count | load only counts `interviewer`/`hiring_manager` roles (`:31`); `overdueFeedback` is 1 (`int_dylan_hm`) (Read) |
| Notes | 51 | 89 | notes filtered by `canViewNote`, hidden count | the only slice that applies a permission in the mapper (`:17-26`) |
| Decisions | 37 | 101 | decision rows + `canViewCompensation` flag | passes `compensationBand` to the screen for every role (`:32`) |

Each slice also has a `README.md` under `src/features/<slice>/` describing intended ownership. Two of them overstate today's code: `src/features/notes/README.md` and `src/features/decisions/README.md` (corrected in this pass).

## Slice dependencies

All six mappers depend on exactly two shared functions — `getCurrentUser` and `getWorkspaceSnapshot` — plus label helpers from `hiring-service.ts`. Only two mappers import `permissions.ts` (notes and decisions). Only one reads `snapshot.users` (interviews, `get-interviews-page-data.ts:30`). This is why the shared service is the highest-leverage file to change carefully: every page breaks if it throws (`hiring-service.ts:53-55`).

## Exercise

- **Goal:** add a seventh slice without breaking the pattern. **Check:** your plan for an "Assignments" page has an 8-line route, a mapper that calls the same two shared functions, a screen typed as `Awaited<ReturnType<typeof getAssignmentsPageData>>`, and a nav entry added to `app-shell.tsx:8-14` and `:33-40`. Decide whether reviewer-only assignment details need a permission helper (they would, if `Assignment.summary` is sensitive — `types/hiring.ts:130`).
