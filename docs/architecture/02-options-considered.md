# Options Considered

This file records architecture options that were discussed, including rejected paths and why they were not chosen.

## Stage: Stack and top-level architecture

### Option A: Next.js full-stack monolith
- Chosen.
- Best balance of delivery speed, maintainability, and teaching value.
- Lets us keep the codebase in one deployable app while still enforcing domain, service, and repository boundaries.

### Option B: React frontend + Node API backend
- Rejected for version one.
- Strong separation, but too much setup and coordination cost for the current project stage.
- More likely to create shared-contract drift before the product workflows are stable.

### Option C: Next.js frontend + Fastify backend monorepo
- Rejected for version one.
- Architecturally strong, but too expensive upfront for a greenfield learning project.
- Better fit if we later need separate scaling, multiple clients, or service extraction.

## Why Option A won

- Faster path to a realistic product
- Easier to study end-to-end
- Lower operational overhead
- Still compatible with senior-level internal boundaries if we are disciplined

## Stage: Internal module and package structure

### Option A: Framework-first structure
- Rejected.
- Easy to start, but too likely to create generic folders with mixed responsibilities.

### Option B: Feature-first monolith
- Chosen.
- Keeps business workflows front and center.
- Best fit for a CRUD-heavy recruiting product where most work happens inside feature slices.

### Option C: Layered domain-oriented monolith
- Rejected.
- Strong structure, but heavier than needed for the current learning-first build.

### Option D: Hybrid feature + layered structure
- Rejected by user preference.
- Good default recommendation, but not selected.

## Why Option B won

- Easier to study one workflow at a time
- Strong fit for product-heavy CRUD development
- Lower ceremony than a heavily layered structure
- Keeps implementation attention on recruiting workflows instead of architecture overhead

## Stage: Domain model

### Option A: Job-centric
- Rejected.
- Too easy to blur candidate history and workflow state.

### Option B: Application-centric
- Chosen.
- Gives each candidate-job pairing its own workflow record.
- Makes stages, decisions, notes, and interviews easier to reason about.

### Option C: Event-centric workflow model
- Rejected for this phase.
- Strong audit potential, but too heavy for the current training-first codebase.

## Why application-centric won

- It matches real recruiting systems better.
- It keeps stage and next-step ownership in one place.
- It scales to repeat applicants without confusing global candidate status.
