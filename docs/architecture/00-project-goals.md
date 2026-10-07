# Project Goals

## Product

Build a realistic, production-style Hiring Pipeline Tracker with:
- job postings
- candidate records
- interview stages
- recruiter and hiring manager notes
- assignments and take-home tracking
- scheduling-related data
- hiring decisions
- activity timelines
- role-based visibility

## Engineering goals

The codebase should optimize for:
- maintainability
- explicit domain modeling
- production-style structure
- strong validation boundaries
- realistic CRUD workflows
- testability
- future extensibility
- teachable file interactions

## Learning goals

This project is also a teaching artifact for:
- architecture thinking
- navigating realistic codebases
- reviewing PR-sized changes
- understanding cross-file interactions
- tracing request flow across files
- understanding where a future change should land

## Current status

- Repository scaffold: implemented
- Current stack: TypeScript + Next.js + React + Node runtime
- Future persistence path: PostgreSQL behind the shared repository layer
- Top-level architecture: full-stack monolith with strict internal boundaries

## Current implementation notes

This version intentionally uses an in-repo typed dataset instead of a real database so the architecture stays easy to study.

That means:
- the repo demonstrates boundaries before infrastructure complexity
- pages still exercise server mapping, permissions, and feature ownership
- a later migration to PostgreSQL can happen behind the existing shared server layer

## Goals vs current state (checked 2026-10-06)

| Goal (from "Engineering goals" above) | Current state | Evidence |
| --- | --- | --- |
| Explicit domain modeling | Met | 174-line type module (`src/features/shared/types/hiring.ts`); dataset checked with `satisfies` (`hiring-dataset.ts:515`) |
| Production-style structure | Met for reads | route → mapper → shared service → repository → dataset, consistently in all six pages |
| Strong validation boundaries | **Not started** | no inputs, no validation library; types only |
| Realistic CRUD workflows | **Read-only** | no create/update/delete paths; one `GET` API route |
| Testability | Partly | the policy and formatters are pure and dependency-free (verified by importing them unmodified into a `node --test` scratch file); no test runner or tests in the repo |
| Teachable file interactions | Met | every screen types its props from its mapper (`Awaited<ReturnType<…>>`) |
| Role-based visibility (product list) | Partly | notes filtered on the server; compensation filtered in the view and role-only (`docs/architecture/07-auth-and-permissions-notes.md`) |

These are not criticisms of a learning repo at this stage; they are the honest baseline a reader should start from.
