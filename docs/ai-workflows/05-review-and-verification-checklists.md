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
