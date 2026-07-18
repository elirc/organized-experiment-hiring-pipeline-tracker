# PR Slices

If this repo were built through realistic PRs, a clean review order would be:

1. Project scaffold and docs baseline
   Focus on repository shape, docs coverage, and route skeleton.

2. Shared domain model and seed data
   Focus on entity relationships, naming, and source-of-truth decisions.

3. Shared server layer
   Focus on repository boundaries, service responsibilities, and permission helpers.

4. Dashboard and jobs
   Focus on whether page mappers and screens are separated cleanly.

5. Candidates and interviews
   Focus on whether application-centric modeling stays intact.

6. Notes and decisions
   Focus on permissions, sensitive-field handling, and audit-related data.

7. Documentation hardening
   Focus on whether the repo teaches the reader how it works instead of merely describing outcomes.

Why this order helps:
- each later PR depends on concepts introduced earlier
- reviewers can validate architecture before UI scale hides mistakes
