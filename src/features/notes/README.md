# Notes Feature

This slice will own:
- recruiter notes
- interviewer notes
- visibility rules around notes
- assignment-related commentary

Current training files:
- `server/get-notes-page-data.ts` filters notes through the permission policy.
- `components/notes-screen.tsx` shows only what the current role may read (verified: filtering happens in the mapper, `server/get-notes-page-data.ts:15-26`, before the screen sees the data). Its explanatory copy (`:37`, `:43`) says leadership access is limited to people "on the workflow"; `isLeadershipRole` in `src/features/shared/server/permissions.ts:8-10` is not workflow-scoped, so either the copy or the policy needs to change.
