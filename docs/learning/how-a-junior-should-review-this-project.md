# How A Junior Should Review This Project

Use this review order:
1. Read the goal and decision docs first.
2. Start with one route file, not the whole directory tree.
3. Follow the route into the feature server mapper.
4. Follow the mapper into shared server code.
5. Find the raw data source.
6. Return to the screen component and see what data shape it expects.
7. Write down which file you think should change for each type of future requirement.

Common junior mistake:
- Reading files in directory order instead of by request flow.

Helpful prompts to ask yourself:
- If note visibility changed tomorrow, where would I edit first?
- If PostgreSQL replaced the in-repo dataset, which files would remain stable?
- If a new page needed the same application record shape, should it reuse the shared service or copy a mapper?
- Which parts of this repo are domain logic and which are presentation choices?
- Where is each permission *applied* — in the mapper, or in the screen?
- Does each label on screen mean what the code computes?

## Review checklist derived from this repo's real gaps

Every item exists because the current code fails it, or nearly does. Evidence is in `docs/architecture/`.

- [ ] **Sensitive fields are removed in the mapper**, not hidden in the screen. (Fails today: `get-decisions-page-data.ts:32` vs `decisions-screen.tsx:81`.)
- [ ] **Permission helpers take the record, not just the user.** (Fails today: `canViewCompensation(currentUser)`, `permissions.ts:12`.)
- [ ] **Sorting happens on raw values, formatting happens last.** (Fails today: `get-dashboard-page-data.ts:74,78`.)
- [ ] **A rule is written once.** (Fails today: "upcoming interviews" in `route.ts:20-22` and `get-dashboard-page-data.ts:45-47`.)
- [ ] **Labels match calculations.** ("Active applications" on the jobs page counts every status, `get-jobs-page-data.ts:28`; "Decision queue … still in play" includes sent offers, `get-dashboard-page-data.ts:52-53`.)
- [ ] **UI copy about security is true.** (`decisions-screen.tsx:25`, `notes-screen.tsx:37,43` overstate the code.)
- [ ] **New API routes use the same mappers or policy as pages.** (`/api/workspace` counts everything, `route.ts:18-22`.)
- [ ] **Shared server code does not import UI modules.** (`hiring-service.ts:4` imports a type from `status-badge.tsx`.)
- [ ] **Indexing `[0]` has an empty-list plan.** (`get-jobs-page-data.ts:37`, `:60`.)

## Worked review: the decisions slice as if it were a new PR

Files: `src/app/decisions/page.tsx`, `src/features/decisions/server/get-decisions-page-data.ts`, `src/features/decisions/components/decisions-screen.tsx`, `src/features/shared/server/permissions.ts`.

> **Blocking:** `compensationBand` is included for every row regardless of `canViewCompensation` (`get-decisions-page-data.ts:32`). Please drop it in the mapper when access is denied; the screen can keep its check as defence in depth. As written, adding `"use client"` to the screen later would leak bands to the browser.
>
> **Blocking (policy):** `canViewCompensation` grants every hiring manager every band (`permissions.ts:12-18`). Noah would see the RevOps and Platform bands. Pass the application and check `hiringManagerId`, as `canViewNote` already does (`:40`).
>
> **Non-blocking:** the copy at `decisions-screen.tsx:25` says page data changes with the user; only the flag changes. Update once the mapper is fixed (then it becomes true).
>
> **Non-blocking:** `record.decision!` is asserted five times (`:30-34`) after `.filter((record) => record.decision)` (`:24`). A type-guard filter (`.filter((r): r is ... => Boolean(r.decision))`) or mapping first would remove the assertions.
>
> **Nit:** status tones are chosen inline in the screen (`decisions-screen.tsx:62-70`) while priority tones live in the service (`hiring-service.ts:119-130`); pick one home for tone mapping.

## Exercise

- **Goal:** review the interviews slice the same way. **Check:** you produce at least one finding with a line number from `get-interviews-page-data.ts`. Strong answers mention the display-string sort (`:20`, `:28`), the role filter that hides some panelists from the load table (`:31`), and that `overdueFeedback` counts only interviews marked `overdue` in data, not interviews whose feedback is actually late (`:48-50`).
