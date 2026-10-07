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

## 2026-10-06: Verification pass over docs and code

Decision:
- run a single-agent, docs-only pass that re-reads every source file and checks each documented claim against specific lines; change no source code

Reason:
- the codebase is small (six mappers, one service, one policy file), so one reader can hold all of it; the risk being addressed was drift between docs and code, which needs one consistent view rather than parallel passes

Method:
- dependency-free verification: the pure modules were imported unmodified into a scratch `node --test` file with Node's type stripping; mapper logic was copied by hand; 8/8 checks passed
- no installs, so `npm run lint` and `npm run build` were not run

Effect on the repo:
- corrected the compensation-filtering claim in the README and architecture docs, the "client components" and "validation" claims, and two feature READMEs
- documented a real ordering bug on the dashboard and several policy questions (`docs/architecture/07-auth-and-permissions-notes.md`, P1-P6)
- added exercises, a review checklist, debugging scenarios and an explicit honesty-cap note on how far the docs were expanded

Lesson:
- AI-assisted docs can be fluent, concrete (they cite real files) and still wrong about *where* a rule is applied; citing a file is not the same as citing the line that does the work
