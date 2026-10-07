# Backend Services Notes

Backend baseline:
- Next.js server runtime for initial version
- feature-first server code placement where practical
- minimal shared infrastructure modules for cross-cutting concerns such as auth, database access, and common utilities
- validation at transport boundaries (status 2026-10-06: **not implemented** — there are no transport inputs to validate yet; the only route handler takes no request argument, `src/app/api/workspace/route.ts:6`, and there is no validation library in `package.json`)

Current direction:
- feature-local server code may live alongside feature modules
- shared infrastructure can live in small root-level support folders such as `src/lib/*` when it is clearly cross-feature (no `src/lib` exists yet; all shared code is under `src/features/shared/`)

Implemented server layers:

### Shared repository layer
- [src/features/shared/server/hiring-repository.ts](../../src/features/shared/server/hiring-repository.ts)

Responsibility:
- provide raw data access
- hide the current storage choice from page-specific code

### Shared service layer
- [src/features/shared/server/hiring-service.ts](../../src/features/shared/server/hiring-service.ts)
- [src/features/shared/server/permissions.ts](../../src/features/shared/server/permissions.ts)
- [src/features/shared/server/current-user.ts](../../src/features/shared/server/current-user.ts)

Responsibility:
- create enriched application records
- provide labels and shared derived logic
- centralize role/visibility decisions

### Feature server mappers
- `src/features/dashboard/server/*`
- `src/features/jobs/server/*`
- `src/features/candidates/server/*`
- `src/features/interviews/server/*`
- `src/features/notes/server/*`
- `src/features/decisions/server/*`

Responsibility:
- take shared service data
- shape page-specific view models
- keep feature display concerns out of shared infrastructure

Risk to watch:
- feature-first layouts can accidentally duplicate important rules if shared concerns are not intentionally extracted

Current backend teaching point:
- the shared service layer should know the domain
- the feature mapper should know the page
- the UI should not know how to join records

## What `cache()` does here

All three shared server functions are wrapped in React's `cache()`: `getHiringDataset` (`hiring-repository.ts:5`), `getCurrentUser` (`current-user.ts:7`) and `getWorkspaceSnapshot` (`hiring-service.ts:38`). In a server render, `cache()` memoizes the result **for that request only**. So when a mapper calls `getCurrentUser()` and `getWorkspaceSnapshot()` together (`Promise.all`, e.g. `get-notes-page-data.ts:10-13`), and both call `getHiringDataset()`, the dataset is fetched once. That is the right tool for de-duplicating within a render; it is **not** a cross-request cache, so it will not hide stale data once a database is behind the repository.

One subtlety: `getHiringDataset` returns the module-level `hiringDataset` object itself (`hiring-repository.ts:5`, `hiring-dataset.ts:3`), and `getWorkspaceSnapshot` sorts arrays it **creates** (`hiring-service.ts:73-75` sorts a filtered copy; `:82` sorts the mapped array). Nothing mutates the shared object today. If someone adds an in-place `dataset.applications.sort(...)`, every subsequent request in that server process sees the mutated order.

## Each mapper, what it computes, and where its labels overstate

Line numbers are from the committed files. "Checked" = executed in the scratch test over the real dataset.

| Mapper | Computes | Label vs code |
| --- | --- | --- |
| `dashboard/server/get-dashboard-page-data.ts` | 4 metrics, stage counts, 4 attention items, 6 recent events | "Decision queue … still in play" includes `offer_sent` (`:52-53`); activity sorted by display string (`:74`, `:78`) — **bug, checked** |
| `jobs/server/get-jobs-page-data.ts` | per-job rows, 3 summary numbers, highlighted job | `activeApplications: applications.length` counts all statuses (`:28`); `bottleneck` is the newest application's `nextStep` (`:32-33`), not a computed bottleneck; `highlightedJob = snapshot.jobs[0]` (`:37`) — with an empty job list, `:60` throws |
| `candidates/server/get-candidates-page-data.ts` | 3 summary numbers, application rows | "Applications in motion" counts every application regardless of status (`:24-25`); `assignment` shows only the first assignment (`:55-56`) |
| `interviews/server/get-interviews-page-data.ts` | schedule, interviewer load, overdue-feedback count | schedule sorted by display string (`:20`, `:28`) — correct for the seed, wrong in general (**checked**); load counts only `interviewer` and `hiring_manager` roles (`:31`), so panel slots held by Ava (admin), Mia (coordinator) and Jordan (recruiter, on `int_hana_close`) are not shown |
| `notes/server/get-notes-page-data.ts` | visible notes, hidden count | correct use of `canViewNote` per note with the application's interviewer ids (`:15-26`) — **checked** across all seven users |
| `decisions/server/get-decisions-page-data.ts` | decision rows + `canViewCompensation` flag | passes `compensationBand` unconditionally (`:32`) — the permission is applied in the screen; uses non-null assertions `record.decision!` (`:30-34`) after a `.filter` that TypeScript cannot narrow through |

The API route (`src/app/api/workspace/route.ts:12-23`) re-implements the "upcoming interviews" count (`:20-22`) rather than reusing the dashboard's — the same expression, written twice. If the definition changes (e.g. to exclude past dates), one of the two will be forgotten. A shared `countUpcomingInterviews(snapshot)` in `hiring-service.ts` would fix that.

## Risks, made concrete

- **Duplicate rules (the risk this doc already names).** Found one: the upcoming-interview count above. The stage-label and priority-tone helpers are correctly shared (`hiring-service.ts:100-130`).
- **Shared service returns everything.** `WorkspaceSnapshot.users` (`hiring-service.ts:80`) hands every user to every mapper; only the interviews mapper uses it (`get-interviews-page-data.ts:30`). With a database, return what each page needs.
- **Errors are not typed.** The only error paths are two `throw new Error(...)` calls (`current-user.ts:12`, `hiring-service.ts:54`). There is no error boundary file (`error.tsx`) under `src/app`, so a throw renders Next's default error page.

## Exercises

- **Goal:** remove the duplicated rule. **Check:** after extracting `countUpcomingInterviews`, a search for `=== "scheduled"` in `src/app` and `src/features/*/server` finds one occurrence, inside `hiring-service.ts` (today it finds two: `route.ts:22` and `get-dashboard-page-data.ts:47`).
- **Goal:** fix the activity sort. **Check:** sorting on `event.createdAt` before formatting yields `activity_1 … activity_6` in order (the scratch test's `byTime` order).
- **Goal:** make `highlightedJob` safe. **Check:** with `jobs: []` the jobs mapper returns `highlightedJob: null` and the screen renders an empty state instead of throwing.
