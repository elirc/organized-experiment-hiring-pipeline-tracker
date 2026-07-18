# Decision Journal

This file keeps only the AI-related decisions that still help explain the current repo.

## Why the repo stayed single-threaded most of the time

Reason:
- the project stayed small enough that one coherent pass was usually better than splitting context

Effect on the repo:
- feature slices follow one consistent pattern
- fewer overlapping abstractions were introduced

## Why shared types and shared server code were created before finishing pages

Reason:
- without shared types and shared service data, each page would have invented its own local data shape

Effect on the repo:
- the feature pages now share the same application-centric model
- notes, interviews, and decisions all read from the same enriched application records

Key files:
- `src/features/shared/types/hiring.ts`
- `src/features/shared/server/hiring-service.ts`

## Why verification was required after implementation

Reason:
- shared helpers can fail in ways that are not obvious from reading the JSX

Effect on the repo:
- a real type issue in shared badge tone handling was fixed only after build verification

Key files:
- `src/features/shared/components/status-badge.tsx`
- `src/features/shared/server/hiring-service.ts`

## Why the docs were rewritten to focus on file paths

Reason:
- generic process advice was less helpful than concrete reading guidance

Effect on the repo:
- the docs now tell a junior developer where to start, what each layer owns, and where a future change should land

Best examples:
- `README.md`
- `docs/learning/how-to-study-this-codebase.md`
- `docs/learning/file-reading-order.md`
- `docs/architecture/04-data-flow-notes.md`
