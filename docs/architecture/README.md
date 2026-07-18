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
- server-side permission filtering for sensitive data
