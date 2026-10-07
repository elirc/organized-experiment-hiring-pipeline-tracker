# Hiring Pipeline Tracker

A production-style learning project built with TypeScript, React, and Next.js App Router.

The product models a recruiting workflow with:
- job postings
- candidates
- applications
- interviews
- notes
- assignments
- hiring decisions
- activity timelines
- role-based visibility

## Why this repo exists

This codebase is meant to do two jobs at the same time:
1. Show a realistic feature-first monolith for workflow-heavy CRUD.
2. Train a newer engineer to read a real codebase by following deliberate file interactions instead of guessing.

## Verified status (2026-10-06)

Checked by reading every file under `src/` and running dependency-free logic checks (see `docs/architecture/08-testing-strategy-notes.md`):

- **Read-only.** There is no create, update or delete path anywhere: six pages and one `GET` route handler (`src/app/api/workspace/route.ts:6`). "CRUD" in this README describes the domain, not the code.
- **No authentication.** The current user is the constant `"user_jordan"` (`src/features/shared/server/current-user.ts:5`), a recruiter. `/api/workspace` answers anyone.
- **Note visibility is enforced on the server** — `canViewNote` runs inside the notes mapper before data reaches the screen (`src/features/notes/server/get-notes-page-data.ts:15-26`). Verified.
- **Compensation visibility is *not* enforced on the server.** The decisions mapper always includes `compensationBand` (`src/features/decisions/server/get-decisions-page-data.ts:32`); the screen hides it (`src/features/decisions/components/decisions-screen.tsx:81`). Because every component is a server component (no file in the repo has `"use client"`), the band is not sent to the browser today — but the rule lives in the view, not in the data shaping that the docs describe.
- **No tests, no validation layer.** `package.json:5-10` has `dev`, `build`, `start`, `lint` only; there is no test runner and no schema library.

## How the app is structured

The read path is intentionally simple:
1. A route page in `src/app/*` is the entry point.
2. The route calls a feature-specific server mapper in `src/features/*/server/*`.
3. That mapper uses shared repository and service functions in `src/features/shared/server/*`.
4. Shared server code reads from a typed dataset in `src/features/shared/data/hiring-dataset.ts`.
5. The mapped data is rendered by a feature screen component in `src/features/*/components/*`.

Example:
- `/` -> [src/app/page.tsx](./src/app/page.tsx)
- dashboard data mapper -> [src/features/dashboard/server/get-dashboard-page-data.ts](./src/features/dashboard/server/get-dashboard-page-data.ts)
- shared service -> [src/features/shared/server/hiring-service.ts](./src/features/shared/server/hiring-service.ts)
- repository -> [src/features/shared/server/hiring-repository.ts](./src/features/shared/server/hiring-repository.ts)
- dataset -> [src/features/shared/data/hiring-dataset.ts](./src/features/shared/data/hiring-dataset.ts)
- screen -> [src/features/dashboard/components/dashboard-home.tsx](./src/features/dashboard/components/dashboard-home.tsx)

## How the files connect in practice

The most important thing to understand is that this repo is organized around a deliberate handoff chain.

Each layer has a different job:

- `src/app/*`
  Owns routing only.
  These files should stay tiny.
  Their job is to call a feature-specific server mapper and render a feature screen.

- `src/features/*/server/*`
  Owns page-level data shaping.
  These files decide what a page needs to render, but they should not become generic domain libraries.

- `src/features/shared/server/*`
  Owns shared backend logic.
  This is where cross-feature rules live:
  - loading the dataset
  - constructing enriched application records
  - resolving the current user
  - enforcing permissions

- `src/features/shared/data/*`
  Owns raw seed data.
  Right now the app uses a typed in-repo dataset so the architecture is easier to study before introducing a database.

- `src/features/shared/types/*`
  Owns the domain contracts.
  These types define what the rest of the code is allowed to assume.

- `src/features/*/components/*`
  Owns rendering.
  These files should mostly receive already-shaped data and turn it into UI.

- `src/features/shared/components/*`
  Owns small reusable UI building blocks.
  Shared UI should stay limited and should not become a dumping ground for feature-specific logic.

## End-to-end walkthrough

Here is the exact flow for the dashboard page:

1. [src/app/page.tsx](./src/app/page.tsx)
   Calls `getDashboardPageData()` and passes the result into `DashboardHome`.

2. [src/features/dashboard/server/get-dashboard-page-data.ts](./src/features/dashboard/server/get-dashboard-page-data.ts)
   Builds dashboard-specific view data.
   It asks shared server code for:
   - the current user
   - the full workspace snapshot
   Then it reshapes that data into dashboard cards, stage summaries, attention items, and recent activity.

3. [src/features/shared/server/current-user.ts](./src/features/shared/server/current-user.ts)
   Resolves the active user for the session.
   Right now this is a demo implementation with a fixed user, but the rest of the app treats it as a server boundary.

4. [src/features/shared/server/hiring-service.ts](./src/features/shared/server/hiring-service.ts)
   Builds a richer domain view called `WorkspaceSnapshot`.
   This file is one of the most important in the repo because it joins together:
   - users
   - jobs
   - candidates
   - applications
   - interviews
   - assignments
   - notes
   - decisions
   - activity events

   It produces `ApplicationRecord` objects so feature pages do not need to manually repeat those joins.

5. [src/features/shared/server/hiring-repository.ts](./src/features/shared/server/hiring-repository.ts)
   Hides where raw data comes from.
   Right now it returns the in-repo dataset.
   Later, this is where a PostgreSQL-backed implementation would sit.

6. [src/features/shared/data/hiring-dataset.ts](./src/features/shared/data/hiring-dataset.ts)
   Contains the actual sample records.
   This is the current source of raw persistence data.

7. [src/features/dashboard/components/dashboard-home.tsx](./src/features/dashboard/components/dashboard-home.tsx)
   Renders the UI using already-shaped props.
   It does not need to know how the underlying data was joined or filtered.

## Shared backend files and why they matter

If you want to understand how most of the repo works, study these first:

- [src/features/shared/types/hiring.ts](./src/features/shared/types/hiring.ts)
  Defines the core domain language.
  Start here if you want to understand the entities.

- [src/features/shared/server/hiring-service.ts](./src/features/shared/server/hiring-service.ts)
  Builds shared enriched records and exposes reusable domain helpers like stage labels and priority tones.

- [src/features/shared/server/permissions.ts](./src/features/shared/server/permissions.ts)
  Encodes visibility rules.
  This is the most important file for understanding how the app avoids leaking sensitive note and compensation data.

- [src/features/shared/server/current-user.ts](./src/features/shared/server/current-user.ts)
  Represents the auth boundary, even though auth is mocked for now.

- [src/features/shared/components/app-shell.tsx](./src/features/shared/components/app-shell.tsx)
  Provides shared page chrome and navigation.

## Route-to-feature map

- `/`
  - route: [src/app/page.tsx](./src/app/page.tsx)
  - mapper: [src/features/dashboard/server/get-dashboard-page-data.ts](./src/features/dashboard/server/get-dashboard-page-data.ts)
  - screen: [src/features/dashboard/components/dashboard-home.tsx](./src/features/dashboard/components/dashboard-home.tsx)

- `/jobs`
  - route: [src/app/jobs/page.tsx](./src/app/jobs/page.tsx)
  - mapper: [src/features/jobs/server/get-jobs-page-data.ts](./src/features/jobs/server/get-jobs-page-data.ts)
  - screen: [src/features/jobs/components/jobs-screen.tsx](./src/features/jobs/components/jobs-screen.tsx)

- `/candidates`
  - route: [src/app/candidates/page.tsx](./src/app/candidates/page.tsx)
  - mapper: [src/features/candidates/server/get-candidates-page-data.ts](./src/features/candidates/server/get-candidates-page-data.ts)
  - screen: [src/features/candidates/components/candidates-screen.tsx](./src/features/candidates/components/candidates-screen.tsx)

- `/interviews`
  - route: [src/app/interviews/page.tsx](./src/app/interviews/page.tsx)
  - mapper: [src/features/interviews/server/get-interviews-page-data.ts](./src/features/interviews/server/get-interviews-page-data.ts)
  - screen: [src/features/interviews/components/interviews-screen.tsx](./src/features/interviews/components/interviews-screen.tsx)

- `/notes`
  - route: [src/app/notes/page.tsx](./src/app/notes/page.tsx)
  - mapper: [src/features/notes/server/get-notes-page-data.ts](./src/features/notes/server/get-notes-page-data.ts)
  - permission policy: [src/features/shared/server/permissions.ts](./src/features/shared/server/permissions.ts)
  - screen: [src/features/notes/components/notes-screen.tsx](./src/features/notes/components/notes-screen.tsx)

- `/decisions`
  - route: [src/app/decisions/page.tsx](./src/app/decisions/page.tsx)
  - mapper: [src/features/decisions/server/get-decisions-page-data.ts](./src/features/decisions/server/get-decisions-page-data.ts)
  - permission policy: [src/features/shared/server/permissions.ts](./src/features/shared/server/permissions.ts)
  - screen: [src/features/decisions/components/decisions-screen.tsx](./src/features/decisions/components/decisions-screen.tsx)

- `/api/workspace`
  - route handler: [src/app/api/workspace/route.ts](./src/app/api/workspace/route.ts)
  - shared dependencies:
    - [src/features/shared/server/current-user.ts](./src/features/shared/server/current-user.ts)
    - [src/features/shared/server/hiring-service.ts](./src/features/shared/server/hiring-service.ts)

## The most important domain connection

The key model choice is:

- `Candidate` is the person
- `JobPosting` is the role
- `Application` is the workflow record connecting them

That means most workflow-heavy records hang off the application:
- `InterviewSession`
- `Assignment`
- `Note`
- `HiringDecision`
- `ActivityEvent`

Why this matters:
- one candidate can exist in multiple pipelines
- stage belongs to the application, not the candidate globally
- decisions and notes stay tied to the right hiring workflow

## How permissions flow through the system

The notes and decisions pages are the clearest permission examples.

For notes:
1. raw notes exist in [src/features/shared/data/hiring-dataset.ts](./src/features/shared/data/hiring-dataset.ts)
2. application context is assembled in [src/features/shared/server/hiring-service.ts](./src/features/shared/server/hiring-service.ts)
3. visibility is checked in [src/features/shared/server/permissions.ts](./src/features/shared/server/permissions.ts)
4. only allowed notes are returned by [src/features/notes/server/get-notes-page-data.ts](./src/features/notes/server/get-notes-page-data.ts)
5. the screen renders only filtered notes in [src/features/notes/components/notes-screen.tsx](./src/features/notes/components/notes-screen.tsx)

For compensation data:
1. decision records contain compensation bands
2. [src/features/shared/server/permissions.ts](./src/features/shared/server/permissions.ts) decides whether the active user may view them
3. [src/features/decisions/server/get-decisions-page-data.ts](./src/features/decisions/server/get-decisions-page-data.ts) shapes what the page sees
4. the decision screen renders only what was approved

Correction (verified 2026-10-06): step 3 does **not** remove the band. The mapper computes `canViewCompensation` (`get-decisions-page-data.ts:22`) and also copies `compensationBand` into every row unconditionally (`:32`). Step 4 is where the hiding actually happens: `canViewCompensation && decision.compensationBand ? ... : "Compensation hidden or not set"` (`decisions-screen.tsx:81-89`). Also, `canViewCompensation` is role-only (`permissions.ts:12-18`): any hiring manager may see every band, including for roles they do not manage. The fix is one line in the mapper — `compensationBand: canView ? record.decision!.compensationBand : undefined` — plus a record check. Details in `docs/architecture/07-auth-and-permissions-notes.md`.

The important lesson:
- the UI is not the security boundary
- server-side shaping is the security boundary
- notes follow this rule today; compensation does not yet

## If you need to change something, where should you start?

- Change visual layout or wording on one page
  Start in that feature's `components/*` file.

- Change what data a page shows
  Start in that feature's `server/get-*-page-data.ts` file.

- Change shared joins or application enrichment
  Start in [src/features/shared/server/hiring-service.ts](./src/features/shared/server/hiring-service.ts).

- Change note or compensation visibility
  Start in [src/features/shared/server/permissions.ts](./src/features/shared/server/permissions.ts).

- Change the raw sample data
  Start in [src/features/shared/data/hiring-dataset.ts](./src/features/shared/data/hiring-dataset.ts).

- Change domain shapes or field names
  Start in [src/features/shared/types/hiring.ts](./src/features/shared/types/hiring.ts).

- Replace the in-repo dataset with a real database
  Start at [src/features/shared/server/hiring-repository.ts](./src/features/shared/server/hiring-repository.ts), then work outward carefully.

## What a new developer should notice

- The same shared data can support both pages and API routes.
- Feature mappers are intentionally page-specific.
- Shared server code is intentionally cross-feature.
- Route files are intentionally boring.
- Permissions are intentionally centralized.
- The repo is trying to teach change boundaries, not just folder names.

## Routes

- `/` dashboard
- `/jobs`
- `/candidates`
- `/interviews`
- `/notes`
- `/decisions`
- `/api/workspace`

## Important concepts

- `Candidate` is the person.
- `JobPosting` is the open role.
- `Application` is the workflow record connecting a candidate to a job.
- `Interview`, `Assignment`, `Note`, `HiringDecision`, and `ActivityEvent` hang off the application.
- Permissions are enforced in server-side mapping code before sensitive data reaches the UI — for notes. For compensation, the mapper passes the band through and the screen component hides it (see the correction above).

## Study plan

Start here:
1. [docs/learning/how-to-study-this-codebase.md](./docs/learning/how-to-study-this-codebase.md)
2. [docs/learning/file-reading-order.md](./docs/learning/file-reading-order.md)
3. [docs/architecture/03-domain-model-notes.md](./docs/architecture/03-domain-model-notes.md)
4. [docs/architecture/04-data-flow-notes.md](./docs/architecture/04-data-flow-notes.md)
5. One feature slice end-to-end

## Commands

```bash
npm run lint
npm run build
npm run dev
```

These were not re-run during the 2026-10-06 docs pass (no `node_modules` in the checkout; nothing was installed). Note that `lint` is defined as bare `eslint` (`package.json:9`) and that `next.config.ts:5` enables `reactCompiler: true` (with `babel-plugin-react-compiler` pinned at `1.0.0`, `package.json:21`).

## What to pay attention to as you read

- Why route files are small
- Why feature server files exist instead of dumping logic into pages
- Why shared server code is narrow and typed
- Why permissions live on the server side
- Why the application is the main workflow record
