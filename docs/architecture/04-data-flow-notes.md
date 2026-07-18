# Data Flow Notes

## Main request flow

For page routes, the intended path is:
1. `src/app/*/page.tsx`
2. feature server mapper in `src/features/*/server/*`
3. shared service helpers in `src/features/shared/server/hiring-service.ts`
4. shared repository in `src/features/shared/server/hiring-repository.ts`
5. typed dataset in `src/features/shared/data/hiring-dataset.ts`
6. presentational feature component in `src/features/*/components/*`

## Example: dashboard page

1. [src/app/page.tsx](/c:/Users/Owner/Desktop/z7/src/app/page.tsx) is the route entry.
2. It calls [src/features/dashboard/server/get-dashboard-page-data.ts](/c:/Users/Owner/Desktop/z7/src/features/dashboard/server/get-dashboard-page-data.ts).
3. That mapper calls:
   - [src/features/shared/server/current-user.ts](/c:/Users/Owner/Desktop/z7/src/features/shared/server/current-user.ts)
   - [src/features/shared/server/hiring-service.ts](/c:/Users/Owner/Desktop/z7/src/features/shared/server/hiring-service.ts)
4. The shared service reads raw records from [src/features/shared/server/hiring-repository.ts](/c:/Users/Owner/Desktop/z7/src/features/shared/server/hiring-repository.ts).
5. The repository returns the typed dataset from [src/features/shared/data/hiring-dataset.ts](/c:/Users/Owner/Desktop/z7/src/features/shared/data/hiring-dataset.ts).
6. The mapper shapes page-specific view data.
7. [src/features/dashboard/components/dashboard-home.tsx](/c:/Users/Owner/Desktop/z7/src/features/dashboard/components/dashboard-home.tsx) renders it.

## Why this matters

This structure prevents three common failures:
- route files becoming business-logic dumps
- UI components pulling raw database-shaped data directly
- permission rules getting copied into multiple components

## Permission flow

The notes and decisions pages are the clearest examples:
- [src/features/notes/server/get-notes-page-data.ts](/c:/Users/Owner/Desktop/z7/src/features/notes/server/get-notes-page-data.ts) filters notes before render
- [src/features/shared/server/permissions.ts](/c:/Users/Owner/Desktop/z7/src/features/shared/server/permissions.ts) decides what the current user can see
- the UI receives only already-approved data

## API flow

The project also includes one explicit route handler:
- [src/app/api/workspace/route.ts](/c:/Users/Owner/Desktop/z7/src/app/api/workspace/route.ts)

It exists to show that the same shared service layer can support both:
- server-rendered pages
- API responses

## Later migration path

When the project moves to PostgreSQL:
- feature page mappers should stay roughly the same
- shared services should stay roughly the same
- the main swap should happen inside the repository and persistence-adjacent helpers
