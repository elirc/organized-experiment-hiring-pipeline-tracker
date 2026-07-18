# How To Work On This Repo With AI Without Getting Lost

1. Inspect the current feature files first.
2. Trace the read path before editing anything.
3. Decide whether the change belongs in:
   - route file
   - feature mapper
   - shared server code
   - shared types
   - seed data
   - screen component
4. Make the smallest coherent change that preserves those boundaries.
5. Run lint.
6. Run build.
7. Update docs if the reading path or architecture explanation changed.

## The most important habit

Before asking AI to edit, tell it which files are allowed to own the change.

For this repo, that is usually the difference between:
- a clean feature-first change
- a messy change that smears logic across the wrong layer
