# Decisions Feature

This slice will own:
- hiring decisions
- approvals
- offer preparation states
- audit-friendly decision history

Current training files:
- `server/get-decisions-page-data.ts` handles decision queue shaping and compensation visibility.
- `components/decisions-screen.tsx` renders the queue with sensitive-field awareness.
