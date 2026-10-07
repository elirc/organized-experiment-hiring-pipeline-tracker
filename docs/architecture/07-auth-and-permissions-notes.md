# Auth And Permissions Notes

## Current approach

The project uses a demo current-user model:
- [src/features/shared/server/current-user.ts](../../src/features/shared/server/current-user.ts)

The active user is intentionally fixed so a new developer can study permission flow without first wiring a real auth provider.

## Current roles in the dataset

- admin
- recruiter
- hiring manager
- interviewer
- coordinator

## What is protected today

### Notes
- visibility is stored on the note record
- access is enforced in [src/features/shared/server/permissions.ts](../../src/features/shared/server/permissions.ts)
- notes are filtered in [src/features/notes/server/get-notes-page-data.ts](../../src/features/notes/server/get-notes-page-data.ts)

### Compensation data
- compensation band visibility is *decided* by `canViewCompensation` (`permissions.ts:12-18`)
- decision page data is shaped in [src/features/decisions/server/get-decisions-page-data.ts](../../src/features/decisions/server/get-decisions-page-data.ts)
- **correction (verified 2026-10-06):** the decision is *applied* in the screen component, not in the mapper. The mapper sends `compensationBand` for every decision regardless of role (`get-decisions-page-data.ts:32`) along with the boolean (`:22`); `decisions-screen.tsx:81` chooses what to render. See finding P1 below.

## Important design rule

Permissions are enforced before data reaches the UI.

Status: **true for notes, not yet true for compensation.** The rule is the right one; the decisions slice does not follow it.

That matters because:
- UI-only hiding is not security
- API routes and pages should follow the same permission rules
- future client-side interactivity should not weaken sensitive-field handling

## What this would look like later

When real auth is added:
- `current-user.ts` becomes auth-provider backed
- permission helpers should remain reusable
- feature server mappers should still call the same permission functions

## Junior pitfall

A junior engineer often checks permissions in components because that is where the data is visible.

A stronger pattern is:
- decide access on the server
- send only authorized fields forward

---

## How identity actually works today

`getCurrentUser` (`src/features/shared/server/current-user.ts:7-16`) looks up the constant `CURRENT_USER_ID = "user_jordan"` (`:5`) in the dataset and throws if it is missing (`:11-13`). It is wrapped in React's `cache()` (`:7`), which memoizes the result for the duration of one server render, so a page that calls it several times does one lookup. There is no cookie, header, session or request object involved — every visitor is Jordan Lee, Senior Recruiter (`src/features/shared/data/hiring-dataset.ts:5-11`).

Consequences worth naming:

- **`/api/workspace` is unauthenticated** (`src/app/api/workspace/route.ts:6-24`). It returns Jordan's id, name and role plus job/application/interview counts to any caller. Harmless with seed data; a template to fix before real data arrives.
- **To study another role you must edit code**: change `:5` to e.g. `"user_elena"` and reload. Nothing else selects the user.
- Because no page reads cookies or headers, Next.js can render these pages statically at build time; the "current user" is then effectively a build-time constant. (Reasoned from Next's default static rendering; `next build` was not run in this pass.)

## The note policy, rule by rule

`canViewNote` (`src/features/shared/server/permissions.ts:20-50`), in evaluation order:

1. Admin, or the note's author → visible (`:28-30`).
2. `private` → hidden from everyone else (`:32-34`).
3. `hiring_team` → visible to "leadership" (admin/recruiter/coordinator — **any** of them, on any application, via `isLeadershipRole` at `:8-10`), or to this application's recruiter or hiring manager (`:36-42`).
4. Otherwise (`interview_panel`) → visible to anyone on any interview for this application, this application's recruiter/HM, or leadership (`:44-49`).

### Verified visibility matrix

Run over the real seed data with the **unmodified** `permissions.ts` and `hiring-dataset.ts` (copied to a scratch folder and type-stripped by Node 22; see `08-testing-strategy-notes.md`). Result: pass.

| User (role) | Visible notes | Hidden |
| --- | --- | --- |
| `user_ava` (admin) | all 8 | 0 |
| `user_jordan` (recruiter, the demo user) | 1, 2, 3, 4, 6, 7, 8 | 1 (`note_5`, Priya's private note) |
| `user_mia` (coordinator) | 2, 3, 4, 6, 7, 8 | 2 (both private notes) |
| `user_priya` (hiring manager, Platform) | 2, 5 | 6 |
| `user_noah` (hiring manager, Design) | 3, 6, 7 | 5 |
| `user_sam` (interviewer) | 3 (his own) | 7 |
| `user_elena` (interviewer) | none | 8 |

Note `hiddenCount` (`get-notes-page-data.ts:38-40`) tells every user how many notes exist that they cannot see — Elena learns that 8 notes exist across the whole pipeline, although she can read none of them. Usually acceptable; worth a conscious decision.

## Findings (with evidence)

### P1 — Compensation is filtered in the view, not the data (medium)

`get-decisions-page-data.ts:32` copies `compensationBand` into every row. `decisions-screen.tsx:81` hides it when `canViewCompensation` is false. Today the screen is a server component, so the browser only receives rendered HTML and the band never leaves the server for a disallowed role. The moment someone adds `"use client"` to the screen (for sorting, filtering, expand/collapse), the full props — bands included — are serialized into the page payload. The screen's own copy says "If the active user changed, the page data would change before the UI rendered" (`decisions-screen.tsx:25`); that is false — only the boolean changes.
**Fix:** `compensationBand: canView ? record.decision!.compensationBand : undefined` in the mapper, and drop the conditional from the screen (or keep it as defence in depth).

### P2 — Compensation access is role-only (medium)

`canViewCompensation(currentUser)` (`permissions.ts:12-18`) takes no record. Every `hiring_manager` sees every band. Noah Kim (Director of Design) would see `$165k-$180k base` for the RevOps role and `$190k-$205k base + equity` for the Platform role (`hiring-dataset.ts:435`, `:445`), neither of which he manages. **Checked** in the scratch test (Noah → `canViewCompensation` true; two out-of-scope bands). Compare `canViewNote`, which *does* check `application.hiringManagerId` (`:40`, `:47`). Fix: pass the application and require `currentUser.id === application.hiringManagerId` for hiring managers.

### P3 — "Leadership" ignores the workflow (low-medium, policy question)

`isLeadershipRole` (`:8-10`) makes every recruiter and every coordinator see every `hiring_team` and `interview_panel` note on every application. The notes screen tells users "Hiring-team notes: Visible to recruiters, hiring managers, coordinators, and admins **on the workflow**" (`notes-screen.tsx:37`) and "panel plus leadership roles **that are already in the workflow**" (`:43`). The code has no "on the workflow" check for recruiters or coordinators. Either the copy or the policy should change.

### P4 — `interview_panel` is broader than `hiring_team` (low, naming)

Rule 4 grants panel notes to everyone rule 3 grants hiring-team notes to, **plus** interviewers. So "interview panel" is the *wider* audience. **Checked:** for every user, visible-as-`hiring_team` implies visible-as-`interview_panel`; Sam (interviewer) sees a panel note but not a hiring-team note on the same application. Readers expecting "panel" to mean "only the panel" will be surprised.

### P5 — Coordinators: note access ≠ compensation access (low)

Coordinators are leadership for notes (`:9`) but excluded from compensation (`:12-18`). Note `note_4` (hiring_team, visible to Mia) says "Finance approved band…" (`hiring-dataset.ts:389`). No figure leaks, but sensitive context flows through a channel the compensation rule does not govern. Decide whether decision-category notes need the compensation rule too.

### P6 — The API route bypasses the policy layer (low today)

`/api/workspace` returns only counts, so there is nothing to filter. But it counts **all** applications and interviews regardless of the caller (`route.ts:18-22`). If it grows to return records, it must call the same mappers or policy functions, or it will become the unfiltered path the docs warn about.

## Fix order

1. P1 (one-line mapper change) — makes the docs' central rule true.
2. P2 (record-aware `canViewCompensation`) — needs the application passed in; touches `permissions.ts` and the decisions mapper.
3. Decide P3/P4 as policy; then align either code or UI copy (`notes-screen.tsx:31-44`).
4. Before real auth: make `getCurrentUser` read a session, and give `/api/workspace` the same identity.

## Exercises

- **Goal:** see P1 with your own eyes. **Check:** change `CURRENT_USER_ID` to `"user_mia"` (coordinator) and, before reloading, predict what `/decisions` shows ("Restricted" and "Compensation hidden or not set" on all three cards). Then point at the line where the band was still present in the props (`get-decisions-page-data.ts:32`).
- **Goal:** reproduce one row of the matrix by hand. **Check:** for `user_priya`, walk `note_3` through rules 1-4 and land on "hidden" (Priya is not on Carlos's interviews, not his recruiter/HM, not leadership).
- **Goal:** write the P2 fix signature. **Check:** `canViewCompensation({ currentUser, application })` returns `false` for Noah on `app_avery_revops` and `true` for Ava (admin) on everything.
