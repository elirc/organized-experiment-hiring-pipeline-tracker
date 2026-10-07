# PR Slices

If this repo were built through realistic PRs, a clean review order would be:

1. Project scaffold and docs baseline
   Focus on repository shape, docs coverage, and route skeleton.

2. Shared domain model and seed data
   Focus on entity relationships, naming, and source-of-truth decisions.

3. Shared server layer
   Focus on repository boundaries, service responsibilities, and permission helpers.

4. Dashboard and jobs
   Focus on whether page mappers and screens are separated cleanly.

5. Candidates and interviews
   Focus on whether application-centric modeling stays intact.

6. Notes and decisions
   Focus on permissions, sensitive-field handling, and audit-related data.

7. Documentation hardening
   Focus on whether the repo teaches the reader how it works instead of merely describing outcomes.

Why this order helps:
- each later PR depends on concepts introduced earlier
- reviewers can validate architecture before UI scale hides mistakes

Note on history: git history contains a single import commit, so these slices describe how the work *would* be reviewed, not commits you can check out.

## What slice 6's review should have caught

Slice 6 ("Notes and decisions — focus on permissions, sensitive-field handling") is where the compensation band slipped through: the mapper copies it for every role (`src/features/decisions/server/get-decisions-page-data.ts:32`) and the screen hides it (`src/features/decisions/components/decisions-screen.tsx:81`). A reviewer comparing the notes mapper (`get-notes-page-data.ts:15-26`, filters before returning) with the decisions mapper side by side would have seen the asymmetry. That comparison is the single most useful review habit this repo can teach.

## Proposed next slices (small, each independently reviewable)

8. **Compensation enforced in the mapper**
   Files: `get-decisions-page-data.ts`, `permissions.ts`, `decisions-screen.tsx`.
   Change: emit `compensationBand` only when allowed; make `canViewCompensation` take the application (HMs only for their own applications).
   Reviewer focus: run the role matrix by hand for Noah, Priya, Ava, Mia.
   Size: about 15 changed lines.

9. **Sort on raw timestamps**
   Files: `get-dashboard-page-data.ts`, `get-interviews-page-data.ts`.
   Change: sort by `createdAt` / `scheduledAt` before formatting.
   Reviewer focus: the recent-activity list becomes `activity_1 … activity_6`.
   Size: a few lines per file.

10. **One definition of "upcoming interview"**
    Files: `hiring-service.ts`, `get-dashboard-page-data.ts`, `src/app/api/workspace/route.ts`.
    Change: extract a shared helper; decide whether past-dated `scheduled` interviews count.
    Reviewer focus: both call sites use the helper; no inline `status === "scheduled"` remains outside it.

11. **First tests**
    Files: a test runner in `package.json`, `permissions.test.ts` and one mapper test.
    Change: lock the visibility matrix (see `docs/architecture/08-testing-strategy-notes.md`) and the slice-8/9 behaviour.
    Reviewer focus: tests fail on the pre-fix code.

12. **Copy that matches code**
    Files: `notes-screen.tsx:31-44`, `decisions-screen.tsx:25`, `get-dashboard-page-data.ts:28,53`.
    Change: align UI text with the policy actually implemented (or change the policy, as a separate decision).
