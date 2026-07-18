# File Reading Order

## Pass 1: Understand the request flow

1. [src/app/page.tsx](/c:/Users/Owner/Desktop/z7/src/app/page.tsx)
2. [src/features/dashboard/server/get-dashboard-page-data.ts](/c:/Users/Owner/Desktop/z7/src/features/dashboard/server/get-dashboard-page-data.ts)
3. [src/features/shared/server/current-user.ts](/c:/Users/Owner/Desktop/z7/src/features/shared/server/current-user.ts)
4. [src/features/shared/server/hiring-service.ts](/c:/Users/Owner/Desktop/z7/src/features/shared/server/hiring-service.ts)
5. [src/features/shared/server/hiring-repository.ts](/c:/Users/Owner/Desktop/z7/src/features/shared/server/hiring-repository.ts)
6. [src/features/shared/data/hiring-dataset.ts](/c:/Users/Owner/Desktop/z7/src/features/shared/data/hiring-dataset.ts)
7. [src/features/dashboard/components/dashboard-home.tsx](/c:/Users/Owner/Desktop/z7/src/features/dashboard/components/dashboard-home.tsx)

## Pass 2: Understand shared UI and page composition

1. [src/features/shared/components/app-shell.tsx](/c:/Users/Owner/Desktop/z7/src/features/shared/components/app-shell.tsx)
2. [src/features/shared/components/section-card.tsx](/c:/Users/Owner/Desktop/z7/src/features/shared/components/section-card.tsx)
3. [src/features/shared/components/status-badge.tsx](/c:/Users/Owner/Desktop/z7/src/features/shared/components/status-badge.tsx)
4. [src/app/globals.css](/c:/Users/Owner/Desktop/z7/src/app/globals.css)

## Pass 3: Compare features

1. [src/app/jobs/page.tsx](/c:/Users/Owner/Desktop/z7/src/app/jobs/page.tsx)
2. [src/features/jobs/server/get-jobs-page-data.ts](/c:/Users/Owner/Desktop/z7/src/features/jobs/server/get-jobs-page-data.ts)
3. [src/features/jobs/components/jobs-screen.tsx](/c:/Users/Owner/Desktop/z7/src/features/jobs/components/jobs-screen.tsx)
4. [src/app/notes/page.tsx](/c:/Users/Owner/Desktop/z7/src/app/notes/page.tsx)
5. [src/features/notes/server/get-notes-page-data.ts](/c:/Users/Owner/Desktop/z7/src/features/notes/server/get-notes-page-data.ts)
6. [src/features/shared/server/permissions.ts](/c:/Users/Owner/Desktop/z7/src/features/shared/server/permissions.ts)
7. [src/features/notes/components/notes-screen.tsx](/c:/Users/Owner/Desktop/z7/src/features/notes/components/notes-screen.tsx)

## Why this order works

- It teaches execution flow before implementation details.
- It shows the difference between shared server logic and feature-specific mapping.
- It highlights permissions as a cross-cutting concern without scattering them everywhere.
