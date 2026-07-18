# Prompt Patterns That Fit This Repo

These examples are useful only because they refer to the actual structure of this codebase.

## Weak prompt

"Update the notes page."

Why it is weak:
- it does not name the files involved
- it does not say where permissions must stay
- it does not say what must be verified

## Better prompt

"Update the notes feature in this repo. The route is `src/app/notes/page.tsx`, the mapper is `src/features/notes/server/get-notes-page-data.ts`, and permissions live in `src/features/shared/server/permissions.ts`. Keep permission filtering server-side and run lint and build after the change."

## Strong prompt

"Change the notes page in the Hiring Pipeline Tracker so the UI shows an extra note summary field. Keep the route file thin, keep data shaping in `src/features/notes/server/get-notes-page-data.ts`, and keep all visibility logic in `src/features/shared/server/permissions.ts`. If the dataset shape needs to change, update `src/features/shared/types/hiring.ts` first, then `src/features/shared/data/hiring-dataset.ts`, then the shared service or mapper as needed. Run `npm run lint` and `npm run build`, and update any docs that describe the notes read path."

## Another good prompt shape for shared changes

"I need to change the application data model in this repo. Start by reviewing `src/features/shared/types/hiring.ts`, `src/features/shared/data/hiring-dataset.ts`, and `src/features/shared/server/hiring-service.ts`. Explain which feature mappers will likely be affected before editing anything."
