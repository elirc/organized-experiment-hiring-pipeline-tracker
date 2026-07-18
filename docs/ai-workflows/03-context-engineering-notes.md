# Context To Include When Asking AI To Change This Repo

Good AI help on this repo depends on naming the exact boundaries involved.

## Always include

- the feature you are changing
- the route file
- the feature mapper file
- any shared server files involved
- whether permissions are relevant
- whether docs should be updated too

## Example: good context for a notes change

- route: `src/app/notes/page.tsx`
- mapper: `src/features/notes/server/get-notes-page-data.ts`
- permission logic: `src/features/shared/server/permissions.ts`
- screen: `src/features/notes/components/notes-screen.tsx`
- rule: filtering must stay server-side

## Example: good context for a jobs change

- route: `src/app/jobs/page.tsx`
- mapper: `src/features/jobs/server/get-jobs-page-data.ts`
- shared service: `src/features/shared/server/hiring-service.ts`
- screen: `src/features/jobs/components/jobs-screen.tsx`

## Do not include unless needed

- every doc in the repo
- unrelated feature slices
- generic instructions about writing clean code
- speculative future architecture

## The key repo-specific rule

If the AI suggestion would move:
- permission logic into components
- shared domain joins into route files
- feature-specific display shaping into shared helpers

then the suggestion is probably a regression.
