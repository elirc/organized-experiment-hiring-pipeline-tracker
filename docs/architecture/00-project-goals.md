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
