# How To Study This Codebase

## The right mindset

Do not read this repo folder-by-folder.

Read it by execution path.

The main question to ask is:
- "When a page renders, which files participate, and why does each one exist?"

## Recommended study loop

1. Read `docs/architecture/00-project-goals.md`.
2. Read `docs/architecture/03-domain-model-notes.md`.
3. Read `docs/architecture/04-data-flow-notes.md`.
4. Pick one feature route.
5. Trace it from page entry to feature server mapper to shared service to dataset to screen component.
6. Compare what you saw to `docs/learning/build-journal.md`.
7. Write down where you expected logic to live before checking the code.

## First feature to study

Start with the dashboard:
- route: [src/app/page.tsx](/c:/Users/Owner/Desktop/z7/src/app/page.tsx)
- feature mapper: [src/features/dashboard/server/get-dashboard-page-data.ts](/c:/Users/Owner/Desktop/z7/src/features/dashboard/server/get-dashboard-page-data.ts)
- shared service: [src/features/shared/server/hiring-service.ts](/c:/Users/Owner/Desktop/z7/src/features/shared/server/hiring-service.ts)
- repository: [src/features/shared/server/hiring-repository.ts](/c:/Users/Owner/Desktop/z7/src/features/shared/server/hiring-repository.ts)
- data source: [src/features/shared/data/hiring-dataset.ts](/c:/Users/Owner/Desktop/z7/src/features/shared/data/hiring-dataset.ts)
- screen: [src/features/dashboard/components/dashboard-home.tsx](/c:/Users/Owner/Desktop/z7/src/features/dashboard/components/dashboard-home.tsx)

## Questions to ask while reading

- Why is the route file small?
- Why is the feature mapper not shared across all pages?
- Why is the repository so boring?
- Which file should change if note permissions change?
- Which file should change if the shape of the dashboard cards changes?
- Which file should change if the storage layer becomes PostgreSQL?

## What to notice as you level up

Junior:
- notice where the code lives
- notice what data each file receives

Mid-level:
- notice what logic is intentionally repeated per feature and what is intentionally shared
- notice which files are stable boundaries versus just convenient helpers

Senior:
- notice what can be swapped later without rewriting feature screens
- notice where future complexity will accumulate first
