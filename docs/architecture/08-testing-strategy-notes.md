# Testing Strategy Notes

## Current verification level

What is currently automated:
- `npm run lint`
- `npm run build`

What these checks currently protect:
- TypeScript compatibility
- route wiring
- JSX and lint correctness
- static generation safety for the existing pages

## Why the current level is still useful

For a training-first repo, lint and build verification already teach several important things:
- types are part of architecture, not an afterthought
- route and page contracts should compile cleanly
- a feature is not "done" until it survives verification

## Recommended next automated tests

### Pure logic tests
Target:
- `src/features/shared/server/permissions.ts`
- `src/features/shared/server/hiring-service.ts`

Reason:
- permission and aggregation logic are high-value and easy to regress

### Feature mapper tests
Target:
- each `get-*-page-data.ts` file

Reason:
- these files shape what the UI sees
- they are great places to lock in expected view models

### Route tests
Target:
- `src/app/api/workspace/route.ts`

Reason:
- confirms the shared server layer can be consumed through an API boundary too

## Manual review checklist

- Can the page render without raw dataset knowledge leaking into the component?
- Are sensitive fields filtered before render?
- Does a feature mapper contain page logic rather than generic domain rules?
- If the dataset changed shape, would the type system point to the right files?
