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

## Why a junior engineer should care

The most common modeling mistake is putting too much workflow state directly on `Candidate`.

That seems simpler at first, but it breaks as soon as:
- one candidate applies to multiple jobs
- different roles require different stage templates
- one application is offer-ready while another is still in intake
