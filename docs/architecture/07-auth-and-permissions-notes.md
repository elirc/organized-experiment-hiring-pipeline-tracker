# Auth And Permissions Notes

## Current approach

The project uses a demo current-user model:
- [src/features/shared/server/current-user.ts](/c:/Users/Owner/Desktop/z7/src/features/shared/server/current-user.ts)

The active user is intentionally fixed so a new developer can study permission flow without first wiring a real auth provider.

## Current roles in the dataset

- admin
- recruiter
- hiring manager
- interviewer
- coordinator

## What is protected today

### Notes
- visibility is stored on the note record
- access is enforced in [src/features/shared/server/permissions.ts](/c:/Users/Owner/Desktop/z7/src/features/shared/server/permissions.ts)
- notes are filtered in [src/features/notes/server/get-notes-page-data.ts](/c:/Users/Owner/Desktop/z7/src/features/notes/server/get-notes-page-data.ts)

### Compensation data
- compensation band visibility is enforced through `canViewCompensation`
- decision page data is shaped in [src/features/decisions/server/get-decisions-page-data.ts](/c:/Users/Owner/Desktop/z7/src/features/decisions/server/get-decisions-page-data.ts)

## Important design rule

Permissions are enforced before data reaches the UI.

That matters because:
- UI-only hiding is not security
- API routes and pages should follow the same permission rules
- future client-side interactivity should not weaken sensitive-field handling

## What this would look like later

When real auth is added:
- `current-user.ts` becomes auth-provider backed
- permission helpers should remain reusable
- feature server mappers should still call the same permission functions

## Junior pitfall

A junior engineer often checks permissions in components because that is where the data is visible.

A stronger pattern is:
- decide access on the server
- send only authorized fields forward
