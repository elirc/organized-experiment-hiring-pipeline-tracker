# Future Extension Risks

Initial risks to watch:
- permissions becoming scattered across UI and backend
- workflow rules hard-coded in controllers
- activity timeline generated inconsistently
- interview scheduling modeled too loosely
- notes and decisions lacking auditability
- tables and filters becoming tightly coupled to API response shapes

Current implementation-specific risks:
- page mappers may grow too large if filtering and pagination are added without refactoring
- the typed in-repo dataset could tempt future contributors to skip the repository boundary
- shared UI could still become a junk drawer if feature-specific components move there too quickly
- permissions are demonstrated, but a real auth provider will add edge cases around org membership and record scoping
- activity events are still append-only seed data, not true write-side domain events

## Status of each risk, checked against the code (2026-10-06)

| Risk | Status today | Evidence |
| --- | --- | --- |
| Permissions scattered across UI and backend | **Already happening, once** | Compensation is decided in `permissions.ts:12-18` but applied in `decisions-screen.tsx:81`; the mapper passes the band through (`get-decisions-page-data.ts:32`) |
| Workflow rules hard-coded in controllers | Not yet (no write path) | The only route handler is read-only (`src/app/api/workspace/route.ts`) — but it already duplicates a read rule (`:20-22` vs `get-dashboard-page-data.ts:45-47`) |
| Activity timeline generated inconsistently | Visible in seed data | `activity_4` title says "rescheduled", kind says `interview_scheduled` (`hiring-dataset.ts:487-495`); `activity_5` claims a review completed before it was scheduled (`:496-504` vs `:301-310`) |
| Interview scheduling modeled too loosely | Yes | Interview `status` and `feedbackStatus` are independent; `int_hana_close` is scheduled with feedback submitted (`:322-330`). "Upcoming" ignores dates (`get-dashboard-page-data.ts:47`) |
| Notes/decisions lacking auditability | Yes | `HiringDecision` has one `updatedAt` and no history (`types/hiring.ts:143-152`); `Note` has no edit history (`:133-141`) |
| Tables coupled to response shapes | Mitigated | Screens type props from mapper return types (`Awaited<ReturnType<…>>`, e.g. `dashboard-home.tsx:6`), so drift is a compile error |
| Mappers growing too large | Not yet | Largest mapper is 81 lines (`get-dashboard-page-data.ts`) |
| Skipping the repository boundary | **Not happening** | Only `hiring-repository.ts:3` imports the dataset; `current-user.ts` and `hiring-service.ts` both go through `getHiringDataset` |
| Shared UI as junk drawer | Not happening | Three shared components, 190 lines total |
| Auth edge cases (membership, record scoping) | Partly present already | Compensation has no record scoping (`permissions.ts:12-18`); "leadership" sees all notes on all applications (`:8-10`) |

## Risks the original list does not mention

- **Display-string sorting** (`get-dashboard-page-data.ts:78`, `get-interviews-page-data.ts:28`). A real bug today on the dashboard; confirmed by running the code's own formatter over the seed (see `08-testing-strategy-notes.md`, check 4).
- **Whole-app failure on one bad reference.** `hiring-service.ts:53-55` throws for any dangling id, and every page depends on that function. With hand-edited seed data this is a feature (loud failure); with a database, one orphaned row would take down every page. Decide: fail the page, or skip and log the record.
- **Load-everything snapshot.** `getWorkspaceSnapshot` joins the entire dataset per render (`hiring-service.ts:38-86`). The migration plan in `04-data-flow-notes.md` assumes the service API stays the same; it probably cannot.
- **Hard-coded timezone.** All dates render in `America/Los_Angeles` (`formatters.ts:6`, `:12`) regardless of the viewer. Fine for a single-office demo; wrong for distributed hiring teams and for anyone comparing with UTC timestamps in the data.
- **Build-time identity.** With no dynamic inputs, pages are eligible for static prerendering; once identity comes from a cookie, every page becomes dynamic. Plan for that before measuring performance. (Reasoned from Next.js defaults; not verified with a build here.)
