# Major Decisions Log

| Stage | Decision | Status | Notes |
| --- | --- | --- | --- |
| Stack and architecture | Next.js full-stack monolith | Chosen | TypeScript, React, Node runtime, with a future PostgreSQL migration path |
| Module/package structure | Feature-first monolith | Chosen | Business slices own UI, schemas, server calls, and tests |
| Auth strategy | Demo current-user context | Chosen | Single mock current user for training; real provider intentionally deferred |
| Domain model | Application-centric workflow | Chosen | Application is the primary workflow record linking candidate and job |
| Persistence/data access | Typed in-repo dataset behind repository layer | Chosen | Easy to swap for PostgreSQL later |
| Validation strategy | Type-first internal contracts | Chosen | Strong TypeScript contracts for current static dataset phase |
| State management | Server-rendered page data | Chosen | No client state library needed yet |
| API/server structure | Thin route pages + feature server mappers + shared services | Chosen | One example API route included for server boundary study |
| Permissions | Server-side role and visibility helpers | Chosen | Sensitive note and compensation access filtered before render |
| Search/filter/table architecture | Pending | Open | Important for workflow-heavy UIs |
| Events/notifications | Activity timeline seed model | Chosen for now | Enough to demonstrate audit history flow |
| Testing strategy | Lint + build verification now, automated tests later | Chosen | Tooling intentionally lightweight for training phase |
| Deployment assumptions | Static pages plus server route support | Chosen for now | Ready for later database-backed upgrade |
