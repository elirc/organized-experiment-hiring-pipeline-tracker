# Decisions Feature

This slice will own:
- hiring decisions
- approvals
- offer preparation states
- audit-friendly decision history

Current training files:
- `server/get-decisions-page-data.ts` handles decision queue shaping and computes the `canViewCompensation` flag (`:22`). Note: it still copies `compensationBand` into every row (`:32`), so it does **not** yet enforce compensation visibility.
- `components/decisions-screen.tsx` renders the queue and is where the band is actually hidden (`:81`). Move that rule into the mapper before making this screen a client component. See `docs/architecture/07-auth-and-permissions-notes.md`, P1-P2.
- "Audit-friendly decision history" is not modeled yet: `HiringDecision` has a single `updatedAt` and no history (`src/features/shared/types/hiring.ts:143-152`).
