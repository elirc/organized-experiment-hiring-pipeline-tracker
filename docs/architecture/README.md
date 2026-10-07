# Architecture Docs

This folder explains how the Hiring Pipeline Tracker is shaped and why.

Recommended reading order:
1. `00-project-goals.md`
2. `01-major-decisions-log.md`
3. `03-domain-model-notes.md`
4. `04-data-flow-notes.md`
5. `05-frontend-structure-notes.md`
6. `06-backend-services-notes.md`
7. `07-auth-and-permissions-notes.md`
8. `08-testing-strategy-notes.md`
9. `09-future-extension-risks.md`
10. `02-options-considered.md`

What these docs are for:
- teach a new developer how the app is organized
- explain the code paths that matter most
- preserve tradeoffs instead of only final answers

Current implementation shape:
- Next.js full-stack monolith
- feature-first organization
- application-centric recruiting workflow
- shared repository and service helpers
- server-side permission filtering for sensitive data (notes: yes; compensation: applied in the screen component — see `07-auth-and-permissions-notes.md`)

## Most important verified findings (2026-10-06)

| Finding | Where it is documented | Evidence |
| --- | --- | --- |
| Compensation band reaches the screen for every role; hiding happens in the view | `07`, P1 | `get-decisions-page-data.ts:32`, `decisions-screen.tsx:81` |
| `canViewCompensation` is role-only — any hiring manager sees every band | `07`, P2 | `permissions.ts:12-18` |
| Dashboard recent activity is sorted by display string, so 9:30 AM ranks above 12:05 PM | `04` | `get-dashboard-page-data.ts:74,78` |
| One dangling reference in the dataset fails every page | `04`, D1 | `hiring-service.ts:53-55` |
| No authentication; `/api/workspace` answers anyone | `07` | `current-user.ts:5`, `route.ts:6` |
| No tests, no validation, no write paths | `00`, `08` | `package.json:5-10` |

## Verification convention

Every `path:line` reference added on 2026-10-06 was re-read against the committed source. Statements marked **Checked** were executed by a dependency-free `node --test` scratch file (8/8 passed — list in `08-testing-strategy-notes.md`); statements marked as reasoning (for example about Next.js static rendering) were not executed. Absolute machine-specific links in `04`-`07` were replaced with repo-relative links.
