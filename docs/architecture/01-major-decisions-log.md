# Major Decisions Log

| Stage | Decision | Status | Notes |
| --- | --- | --- | --- |
| Stack and architecture | Next.js full-stack monolith | Chosen | TypeScript, React, Node runtime, with a future PostgreSQL migration path |
| Module/package structure | Feature-first monolith | Chosen | Business slices own UI, schemas, server calls, and tests |
| Auth strategy | Demo current-user context | Chosen | Single mock current user for training; real provider intentionally deferred |
| Domain model | Application-centric workflow | Chosen | Application is the primary workflow record linking candidate and job |
| Persistence/data access | Typed in-repo dataset behind repository layer | Chosen | Easy to swap for PostgreSQL later |
| Validation strategy | Type-first internal contracts | Chosen | Strong TypeScript contracts for current static dataset phase |
| State management | Server-rendered page data | Chosen | No client state library needed yet |
| API/server structure | Thin route pages + feature server mappers + shared services | Chosen | One example API route included for server boundary study |
| Permissions | Server-side role and visibility helpers | Chosen | Sensitive note and compensation access filtered before render |
| Search/filter/table architecture | Pending | Open | Important for workflow-heavy UIs |
| Events/notifications | Activity timeline seed model | Chosen for now | Enough to demonstrate audit history flow |
| Testing strategy | Lint + build verification now, automated tests later | Chosen | Tooling intentionally lightweight for training phase |
| Deployment assumptions | Static pages plus server route support | Chosen for now | Ready for later database-backed upgrade |

## Verification notes (2026-10-06)

Each "Notes" cell above was compared with the code. Rows not listed here matched.

| Row | What the code shows |
| --- | --- |
| Module/package structure — "slices own UI, schemas, server calls, and tests" | Slices own UI (`components/`) and server mappers (`server/`). There are no schemas and no tests anywhere in the repo. Each slice also has a `README.md` describing intended ownership. |
| Validation strategy — "Type-first internal contracts" | Accurate, and the dataset is checked with `satisfies HiringDataset` (`src/features/shared/data/hiring-dataset.ts:515`), so a typo'd stage or role in seed data is a compile error. Types do not check *relationships* (dangling ids, stage outside the job's template); those are runtime concerns (`hiring-service.ts:53-55` checks dangling ids only). |
| Permissions — "Sensitive note and compensation access filtered before render" | **Notes: yes** (`get-notes-page-data.ts:15-26`). **Compensation: no** — filtered *during* render by the screen (`decisions-screen.tsx:81`); the mapper passes the band through (`get-decisions-page-data.ts:32`). See `07-auth-and-permissions-notes.md`, P1. |
| Events/notifications — "Enough to demonstrate audit history flow" | Activity is static seed data with no writer. It demonstrates a *timeline*, not an audit flow; two seed events contradict other records (see `03-domain-model-notes.md`). |
| Testing strategy — "Lint + build verification now" | No CI exists; the commands are run by hand. Dependency-free scratch checks were run for this docs pass (8/8 passed; `08-testing-strategy-notes.md`). |
| Auth strategy — "Single mock current user" | Accurate: `CURRENT_USER_ID = "user_jordan"` (`current-user.ts:5`). Consequence not recorded in the original row: `/api/workspace` is unauthenticated. |

### Decision worth adding

**"Where a permission is applied."** Options: (a) in the mapper, so disallowed fields never enter page data; (b) in the screen, with the mapper passing a capability flag; (c) both. The notes slice chose (a); the decisions slice chose (b) without recording it. Recommendation: (a), with (b) optional as defence in depth — because (b) silently becomes a data leak the day a screen gains `"use client"`.
