# When To Use One Agent Vs Separate Passes In This Repo

This repo is small enough that most work should stay in one coherent pass.

## Use one pass for

- editing a single page
- changing one feature mapper
- updating shared types
- changing the seed dataset
- fixing styling or wording

Why:
- the important context usually fits in a few files
- the route -> mapper -> shared server -> screen path is easy to hold in one head

## Split the work into separate passes for

- permission changes
- shared service refactors
- replacing the in-repo dataset with a real database
- adding tests across several features
- documentation rewrites after code changes

Recommended split:
1. inspect current files
2. implement the code change
3. run verification
4. update docs

## What usually goes wrong if you split too early

- one pass edits the UI without understanding the server mapper
- one pass changes the dataset shape without updating shared types
- one pass rewrites docs that no longer match the code

## Practical rule for this repo

If the change stays mostly inside one feature slice, keep it together.

If the change touches:
- `src/features/shared/server/*`
- `src/features/shared/types/*`
- permissions
- persistence

then treat it as a multi-step change and verify more carefully.
