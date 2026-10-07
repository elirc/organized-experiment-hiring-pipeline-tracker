# Domain Model Notes

## Chosen model

The app uses an application-centric recruiting model.

Core rule:
- `Candidate` is the person.
- `JobPosting` is the role.
- `Application` is the workflow record that connects them.

That choice matters because one candidate can exist in multiple hiring pipelines at the same time.

## Core entities

- `User`
  Represents the signed-in actor or teammate in the recruiting workflow.

- `JobPosting`
  Represents the open role, its team, priority, headcount, and stage template.

- `Candidate`
  Represents the person and their reusable profile information.

- `Application`
  Represents the candidate pursuing a specific role.
  This is the record that owns:
  - stage
  - status
  - recruiter ownership
  - hiring manager ownership
  - next-step responsibility
  - urgency

- `InterviewSession`
  Represents a scheduled or completed interview tied to one application.

- `Assignment`
  Represents take-home or exercise work tied to one application.

- `Note`
  Represents workflow commentary with explicit visibility.

- `HiringDecision`
  Represents recommendation, approval state, and optionally compensation band.

- `ActivityEvent`
  Represents audit-style workflow history.

## Entity relationships

- One `JobPosting` can have many `Application` records.
- One `Candidate` can have many `Application` records.
- One `Application` can have many `InterviewSession` records.
- One `Application` can have many `Assignment` records.
- One `Application` can have many `Note` records.
- One `Application` can have zero or one active `HiringDecision` in this simplified model.
- One `Application` can have many `ActivityEvent` records.

## Source-of-truth rules

- Current stage belongs to `Application.stage`.
- Current workflow status belongs to `Application.status`.
- Sensitive decision details belong to `HiringDecision`.
- Visibility rules belong to note metadata plus server-side permission checks.
- Audit history belongs to `ActivityEvent`.

## Invariants worth protecting

- An application cannot exist without a valid candidate and job.
- An application should always point to a recruiter and hiring manager.
- Notes should never be treated as globally visible by default.
- Compensation data should not be assumed safe to render for every role.
- Activity events should describe workflow changes, not just UI clicks.

### Where each invariant is (and is not) enforced — verified 2026-10-06

There is no write path in the app, so "enforced" can only mean "checked when read" or "guaranteed by types".

| Invariant | Enforced? | Where |
| --- | --- | --- |
| Application has a valid candidate and job | At read time, by throwing | `hiring-service.ts:53-55` — one bad reference fails every page (checked in a scratch test) |
| Application has a recruiter and hiring manager | Same throw | `hiring-service.ts:50-55` |
| Stage is one of the known stages | By type | `ApplicationStage` union (`types/hiring.ts:10-19`) + `satisfies HiringDataset` (`hiring-dataset.ts:515`) |
| Stage belongs to the job's `stageTemplate` | **No** | `JobPosting.stageTemplate` (`types/hiring.ts:83`) is only displayed (`get-jobs-page-data.ts:62`); nothing checks an application's stage against it |
| Zero or one decision per application | **No** | `find` picks the first (`hiring-service.ts:70-72`); duplicates are silently ignored (checked) |
| Notes not globally visible by default | Yes for the notes page | `canViewNote` (`permissions.ts:20-50`) has no "public" branch |
| Compensation not rendered for every role | In the view only | `decisions-screen.tsx:81`; the mapper passes it through (`get-decisions-page-data.ts:32`) |
| Activity describes real workflow changes | **No** | free-text `title`/`detail`; see data inconsistencies below |

### Two sources of truth for ownership

`Application` has `recruiterId` and `hiringManagerId` (`types/hiring.ts:102-103`), and so does `JobPosting` (`:81-82`). The seed keeps them consistent (every application's recruiter/HM matches its job's), but nothing requires it. When one changes — a job is reassigned to a new hiring manager — which wins? The permission policy reads only the application's copy (`permissions.ts:39-40`, `:46-47`), so a stale application row would keep granting the old manager access. Decide whether the application copy is a snapshot ("who owned it at the time") or a cache that must follow the job.

### Seed-data inconsistencies a careful reader will find

These do not break anything, but they are exactly what the domain rules above should eventually reject:

- `int_hana_close` is `status: "scheduled"` with `feedbackStatus: "submitted"` (`hiring-dataset.ts:322-330`) — feedback for an interview that has not happened.
- `activity_4` is titled "Panel interview **rescheduled** for Mina Patel" but has `kind: "interview_scheduled"` (`:487-495`), and no interview in the dataset has `status: "rescheduled"` even though the type allows it (`types/hiring.ts:30`).
- `activity_5` (15:05 UTC) says "Portfolio review was completed" (`:496-504`), but the portfolio review `int_dylan_hm` is scheduled for 19:30 UTC the same day (`:301-310`).
- A coordinator (`user_mia`) sits on an interview panel (`int_avery_panel`, `:319`). Plausible in real life; worth noting because it makes her an "interviewer" for rule 4 of the note policy even though she is already "leadership".
- Every candidate has exactly one application, so the model's headline benefit ("one candidate can exist in multiple pipelines") is not exercised by the data. Adding a second application for, say, `candidate_hana` is a good first exercise (below).

### Status vocabularies at a glance

From `src/features/shared/types/hiring.ts`:

- `ApplicationStage` (9 values, `:10-19`) — where in the funnel.
- `ApplicationStatus` (5 values, `:21-26`) — whether the application is live (`active`, `paused`) or terminal (`withdrawn`, `rejected`, `hired`). Stage and status are independent: an application can be at stage `offer` and status `active` (all six seed applications are `active`).
- `InterviewStatus` (`:30`) and `FeedbackStatus` (`:32`) — two independent axes for one interview, which is why the inconsistent `int_hana_close` combination is representable.
- `DecisionStatus` (`:49-54`) — `none` through `accepted`; there is no `rejected` or `withdrawn`, even though `HiringDecision.recommendation` can be `"reject"` (`:147`).

## Exercises

- **Goal:** exercise the application-centric claim. **Check:** add a second application for `candidate_hana` to `job_revops`; the candidates page shows Hana twice (once per application) and the jobs page's RevOps row shows 2 applications — without any code change. (Design exercise; not run in the docs pass.)
- **Goal:** find the unenforced invariant. **Check:** set an application's `stage` to `"offer"` for `job_product_designer` (whose template stops at `decision`, `hiring-dataset.ts:86-93`). TypeScript accepts it and every page renders — explain why, and name the function where a guard belongs.
- **Goal:** decide the ownership rule. **Check:** one sentence stating whether `Application.hiringManagerId` is a snapshot or must follow `JobPosting.hiringManagerId`, and which file changes if it must follow.

## Why a junior engineer should care

The most common modeling mistake is putting too much workflow state directly on `Candidate`.

That seems simpler at first, but it breaks as soon as:
- one candidate applies to multiple jobs
- different roles require different stage templates
- one application is offer-ready while another is still in intake
