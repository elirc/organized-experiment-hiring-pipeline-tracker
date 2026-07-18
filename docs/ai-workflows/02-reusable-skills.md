# Repeatable Workflows In This Repo

These are the repeatable patterns that actually matter in this codebase.

## Pattern 1: Read a page end-to-end

Use this order:
1. route file in `src/app/*`
2. feature mapper in `src/features/*/server/*`
3. shared server files if used
4. seed data or shared types if needed
5. screen component in `src/features/*/components/*`

Use this when:
- learning a page
- reviewing a change
- debugging missing data

## Pattern 2: Add or change a page

Use this order:
1. update or create the route file
2. update or create the feature mapper
3. reuse shared service data where possible
4. update the screen component
5. run lint and build
6. update the docs if the reading path changed

## Pattern 3: Change a domain concept

Use this order:
1. update `src/features/shared/types/hiring.ts`
2. update `src/features/shared/data/hiring-dataset.ts`
3. update `src/features/shared/server/hiring-service.ts`
4. update affected feature mappers
5. update affected screens
6. run lint and build

## Pattern 4: Change permissions

Use this order:
1. read `src/features/shared/server/permissions.ts`
2. find the feature mapper that uses the permission rule
3. confirm the UI is not acting as the security boundary
4. run lint and build
5. update docs if the rule changed conceptually
