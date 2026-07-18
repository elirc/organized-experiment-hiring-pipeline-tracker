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
