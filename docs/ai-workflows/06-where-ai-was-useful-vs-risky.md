# Where AI Helped And Where It Needed Supervision In This Repo

## AI was helpful for

- scaffolding the repeated route -> mapper -> screen structure
- turning the recruiting domain into typed seed data
- filling out multiple feature slices consistently
- rewriting docs to point at concrete files

## AI needed close supervision for

- shared type boundaries
- permission logic
- build verification
- stale documentation after file changes

## Concrete example from this repo

A build failure caught a real mistake:
- priority badge tones were typed too loosely
- lint passed
- build failed during type-checking

Why this matters:
- "looks correct" was not enough
- the shared helper contract had to be tightened
- verification changed the code, not just the docs

## Takeaway for this codebase

Use AI aggressively for speed inside clear boundaries.

Do not trust AI by default when changing:
- `src/features/shared/types/*`
- `src/features/shared/server/*`
- permission behavior
- persistence boundaries

## Second concrete example (found 2026-10-06)

The first example above was caught by the build. These were not, because they are type-correct:

- **Permission applied in the wrong layer.** The decisions mapper passes `compensationBand` to the screen for every role (`src/features/decisions/server/get-decisions-page-data.ts:32`); the screen hides it (`src/features/decisions/components/decisions-screen.tsx:81`). Meanwhile the README and architecture docs — also AI-assisted — stated that compensation is "filtered before render". The code and the docs were each plausible; together they were inconsistent, and nobody compared them line by line.
- **Sorting a display string.** `get-dashboard-page-data.ts:78` sorts formatted times, so "9:30 AM" ranks above "12:05 PM". The kind of bug that reads fine and renders wrong.
- **Overstated UI copy.** `notes-screen.tsx:37` and `:43` describe a workflow-scoped policy that `permissions.ts:8-10` does not implement.

Lesson for this repo: add **"claims vs code"** to the supervision list. When AI writes or edits docs or UI copy about permissions, require a `file:line` for each claim and check it.
