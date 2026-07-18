# Backend Services Notes

Backend baseline:
- Next.js server runtime for initial version
- feature-first server code placement where practical
- minimal shared infrastructure modules for cross-cutting concerns such as auth, database access, and common utilities
- validation at transport boundaries

Current direction:
- feature-local server code may live alongside feature modules
- shared infrastructure can live in small root-level support folders such as `src/lib/*` when it is clearly cross-feature

Implemented server layers:

### Shared repository layer
- [src/features/shared/server/hiring-repository.ts](/c:/Users/Owner/Desktop/z7/src/features/shared/server/hiring-repository.ts)

Responsibility:
- provide raw data access
- hide the current storage choice from page-specific code

### Shared service layer
- [src/features/shared/server/hiring-service.ts](/c:/Users/Owner/Desktop/z7/src/features/shared/server/hiring-service.ts)
- [src/features/shared/server/permissions.ts](/c:/Users/Owner/Desktop/z7/src/features/shared/server/permissions.ts)
- [src/features/shared/server/current-user.ts](/c:/Users/Owner/Desktop/z7/src/features/shared/server/current-user.ts)

Responsibility:
- create enriched application records
- provide labels and shared derived logic
- centralize role/visibility decisions

### Feature server mappers
- `src/features/dashboard/server/*`
- `src/features/jobs/server/*`
- `src/features/candidates/server/*`
- `src/features/interviews/server/*`
- `src/features/notes/server/*`
- `src/features/decisions/server/*`

Responsibility:
- take shared service data
- shape page-specific view models
- keep feature display concerns out of shared infrastructure

Risk to watch:
- feature-first layouts can accidentally duplicate important rules if shared concerns are not intentionally extracted

Current backend teaching point:
- the shared service layer should know the domain
- the feature mapper should know the page
- the UI should not know how to join records
