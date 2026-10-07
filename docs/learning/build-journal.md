# Build Journal

This journal is intentionally short.

Its job is not to preserve every conversation.
Its job is to explain how the current codebase came to exist.

## Stage 1: Repository scaffold

What changed:
- the docs structure was created first
- the project was set up as a Next.js TypeScript app

Why it matters:
- the repo was always meant to be both a product demo and a teaching repo

Main files affected:
- `docs/*`
- base Next.js app files in `src/app/*`

What a new developer should learn from this stage:
- documentation was treated as part of the architecture, not an afterthought

## Stage 2: Architecture choices

What changed:
- the app was kept as a Next.js full-stack monolith
- the structure became feature-first instead of generic framework folders
- the workflow became application-centric instead of candidate-centric

Why it matters:
- these choices explain where most future code should go

Main files affected:
- `docs/architecture/*`
- `README.md`

What a new developer should learn from this stage:
- `Application` is the central workflow record
- route files should stay thin
- shared server files should hold cross-feature logic

## Stage 3: Shared domain and server layer

What changed:
- shared domain types were introduced
- a typed seed dataset was added
- a shared repository and shared service layer were added
- permission helpers and current-user resolution were added

Main files affected:
- `src/features/shared/types/hiring.ts`
- `src/features/shared/data/hiring-dataset.ts`
- `src/features/shared/server/current-user.ts`
- `src/features/shared/server/hiring-repository.ts`
- `src/features/shared/server/hiring-service.ts`
- `src/features/shared/server/permissions.ts`

Why it matters:
- this layer is the backbone of the repo
- most feature pages depend on it

What a new developer should learn from this stage:
- the dataset is raw input
- `hiring-service.ts` creates richer application records
- permission checks happen before the UI receives data

## Stage 4: Feature slices

What changed:
- dashboard, jobs, candidates, interviews, notes, and decisions pages were implemented
- each page follows the same route -> mapper -> screen pattern
- one API route was added to show that shared server code can serve more than pages

Main files affected:
- `src/app/*`
- `src/features/dashboard/*`
- `src/features/jobs/*`
- `src/features/candidates/*`
- `src/features/interviews/*`
- `src/features/notes/*`
- `src/features/decisions/*`
- `src/app/api/workspace/route.ts`

Why it matters:
- this is where the repo stops being a scaffold and becomes something worth studying

What a new developer should learn from this stage:
- feature mappers are page-specific
- shared server files are cross-feature
- notes and decisions are the best places to study permissions

## Stage 5: Verification and cleanup

What changed:
- lint and build were run
- a type issue in shared badge tone handling was fixed
- docs were rewritten to explain file connections more clearly

Why it matters:
- the verification pass found a real shared-type problem
- the docs were updated after the code, not instead of verification

What a new developer should learn from this stage:
- build verification matters even when lint passes
- shared helper contracts are high-leverage and easy to get wrong
- docs should describe the repo as it actually exists now

## Stage 6 (2026-10-06): Docs verification pass

What changed:
- every file under `src/` was re-read and each docs claim compared with the code; no source code was changed
- machine-specific absolute links in six docs were replaced with repo-relative links
- claims corrected in place: "compensation filtered before render" (it is hidden in the screen, `decisions-screen.tsx:81`, while the mapper passes it through, `get-decisions-page-data.ts:32`); "client components used intentionally" (there are none); "validation at transport boundaries" and "slices own schemas and tests" (none exist); lint/build described as "automated" (no CI)
- new findings documented: dashboard activity sorted by display string (a real ordering bug), role-only compensation access, a duplicated "upcoming interviews" rule, seed-data contradictions, the load-everything snapshot
- dependency-free checks run: the unmodified `permissions.ts`, `formatters.ts` and `hiring-dataset.ts` were imported into a scratch `node --test` file (Node 22, type stripping) alongside copied mapper logic — 8/8 passed. `npm run lint`/`build` were not run (nothing installed)
- added a Goal/**Check** exercise ladder, a findings-based review checklist, a worked review, debugging scenarios and an honesty-cap note on the expansion

Why it matters:
- Stage 5 says the docs were "updated after the code"; this stage found the docs still overstated the code in a security-relevant place. Type-checking cannot catch "the rule is applied in the wrong layer".

What a new developer should learn from this stage:
- a passing build proves types, not policies
- check *where* a rule is applied, not only *that* it exists
- the cheapest verification for pure logic is a tiny `node --test` file over the real data
