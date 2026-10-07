# Review And Verification Checklist For This Repo

Use this checklist whether a human or AI made the change.

## File-boundary checks

- Route files in `src/app/*` should stay small.
- Feature mappers in `src/features/*/server/*` should shape page data, not become generic domain libraries.
- Shared server files in `src/features/shared/server/*` should hold cross-feature logic.
- Screen components should receive already-shaped data.

## Domain checks

- `Application` should remain the main workflow record.
- Candidate-global status should not leak back into the model by accident.
- Sensitive note and compensation logic should stay server-side.
- Shared types should match the seed dataset.

## Verification commands

- Run `npm run lint`
- Run `npm run build`

## Questions to ask during review

- If the dataset shape changed, were shared types updated first?
- If a page changed, did the feature mapper change with it?
- If permissions changed, was `src/features/shared/server/permissions.ts` updated?
- If a helper was added, is it truly shared or should it stay in the feature?

## Docs checks

- If the read path changed, does `README.md` still describe it accurately?
- If a feature gained a new important file, is it reflected in the learning docs?
- Does every doc sentence of the form "X is enforced / filtered / validated / tested" point to a line that does it?

## Checks lint and build will not do for you

Added 2026-10-06 after a verification pass found type-correct defects that both commands would accept. Each row is a concrete check with the place it failed in this repo.

| Check | How to do it in under a minute | Where it failed here |
| --- | --- | --- |
| Sensitive fields removed in the mapper, not hidden in the screen | Read the mapper's returned object; is the field present when access is denied? | `get-decisions-page-data.ts:32` |
| Permission helpers consider the record | Read the helper's signature: does it take the application? | `canViewCompensation(currentUser)`, `permissions.ts:12` |
| Sort keys are raw values | Search the diff for `.sort(` after a `format…` call | `get-dashboard-page-data.ts:74,78` |
| Rule defined once | Search for the filter expression across `src/app` and `src/features` | `status === "scheduled"` at `route.ts:22` and `get-dashboard-page-data.ts:47` |
| UI copy matches policy | Read the copy next to the permission it describes | `notes-screen.tsx:37,43`; `decisions-screen.tsx:25` |
| `"use client"` added? Then list every prop now shipped to the browser | Read the screen's props type (`Awaited<ReturnType<…>>`) | Would leak `compensationBand` from `decisions-screen.tsx` today |

## Cheapest real verification for this repo

`permissions.ts`, `formatters.ts` and `hiring-dataset.ts` import nothing at runtime (only `import type`), so Node 22 can import them directly with `--experimental-strip-types`. A small `node --test` file over the real dataset verified the note-visibility matrix and reproduced the sort bug in the 2026-10-06 pass (8/8 checks; details in `docs/architecture/08-testing-strategy-notes.md`). Ask an AI assistant for this kind of check — with its output — rather than for "looks correct".
