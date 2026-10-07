# File Reading Order

## Pass 1: Understand the request flow

1. [src/app/page.tsx](../../src/app/page.tsx)
2. [src/features/dashboard/server/get-dashboard-page-data.ts](../../src/features/dashboard/server/get-dashboard-page-data.ts)
3. [src/features/shared/server/current-user.ts](../../src/features/shared/server/current-user.ts)
4. [src/features/shared/server/hiring-service.ts](../../src/features/shared/server/hiring-service.ts)
5. [src/features/shared/server/hiring-repository.ts](../../src/features/shared/server/hiring-repository.ts)
6. [src/features/shared/data/hiring-dataset.ts](../../src/features/shared/data/hiring-dataset.ts)
7. [src/features/dashboard/components/dashboard-home.tsx](../../src/features/dashboard/components/dashboard-home.tsx)

## Pass 2: Understand shared UI and page composition

1. [src/features/shared/components/app-shell.tsx](../../src/features/shared/components/app-shell.tsx)
2. [src/features/shared/components/section-card.tsx](../../src/features/shared/components/section-card.tsx)
3. [src/features/shared/components/status-badge.tsx](../../src/features/shared/components/status-badge.tsx)
4. [src/app/globals.css](../../src/app/globals.css)

## Pass 3: Compare features

1. [src/app/jobs/page.tsx](../../src/app/jobs/page.tsx)
2. [src/features/jobs/server/get-jobs-page-data.ts](../../src/features/jobs/server/get-jobs-page-data.ts)
3. [src/features/jobs/components/jobs-screen.tsx](../../src/features/jobs/components/jobs-screen.tsx)
4. [src/app/notes/page.tsx](../../src/app/notes/page.tsx)
5. [src/features/notes/server/get-notes-page-data.ts](../../src/features/notes/server/get-notes-page-data.ts)
6. [src/features/shared/server/permissions.ts](../../src/features/shared/server/permissions.ts)
7. [src/features/notes/components/notes-screen.tsx](../../src/features/notes/components/notes-screen.tsx)

## Why this order works

- It teaches execution flow before implementation details.
- It shows the difference between shared server logic and feature-specific mapping.
- It highlights permissions as a cross-cutting concern without scattering them everywhere.

## Pass 4 (added 2026-10-06): the decisions slice, to compare with notes

1. [src/app/decisions/page.tsx](../../src/app/decisions/page.tsx)
2. [src/features/decisions/server/get-decisions-page-data.ts](../../src/features/decisions/server/get-decisions-page-data.ts)
3. [src/features/decisions/components/decisions-screen.tsx](../../src/features/decisions/components/decisions-screen.tsx)

Read it straight after Pass 3's notes files. The two slices use the same policy module but apply it in different places — notes in the mapper, compensation in the screen. Spotting that difference yourself is the point of this pass.

## What to look for in each file

| File | Look at | Question to answer before moving on |
| --- | --- | --- |
| `src/app/page.tsx` | all 8 lines | Why is `HomePage` `async`? |
| `get-dashboard-page-data.ts` | `:10-13`, `:68-79` | Which line sorts a formatted string? (`:78`) |
| `current-user.ts` | `:5`, `:7` | What would change if identity came from a cookie? |
| `hiring-service.ts` | `:47-77`, `:53-55`, `:70-72` | What happens if one application points at a missing job? What if an application has two decisions? |
| `hiring-repository.ts` | `:5` | Does it return a copy or the original object? (the original) |
| `hiring-dataset.ts` | users `:4-54`, notes `:354-427`, decisions `:428-458` | Which user is the demo user, and what is their role? (`user_jordan`, recruiter) |
| `dashboard-home.tsx` | `:6` | Where does the prop type come from? |
| `app-shell.tsx` | `:29-40`, `:67-75` | Where does the "focus" sentence come from? (each mapper) |
| `status-badge.tsx` | `:5-18` | Which server file imports this component's type? (`hiring-service.ts:4`) |
| `get-jobs-page-data.ts` | `:28`, `:37` | What does "active applications" really count? What if `jobs` is empty? |
| `get-notes-page-data.ts` | `:15-26`, `:38-40` | Which list does the policy run over, and what does `hiddenCount` reveal? |
| `permissions.ts` | `:8-10`, `:20-50` | Is "leadership" scoped to the application? (no) |
| `notes-screen.tsx` | `:29-44` | Does the copy match `permissions.ts`? (not for leadership) |
| `get-decisions-page-data.ts` | `:22`, `:32` | Is the band removed when access is denied? (no) |
| `decisions-screen.tsx` | `:25`, `:81-89` | Where is the band actually hidden? |

Budget: about 60 minutes for Passes 1, 3 and 4; Pass 2 is optional styling context.
