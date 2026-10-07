# Learning Docs

This folder is the onboarding track for a new developer.

Recommended reading order:
1. `how-to-study-this-codebase.md`
2. `file-reading-order.md`
3. `feature-slices.md`
4. `pr-slices.md`
5. `build-journal.md`
6. `how-a-junior-should-review-this-project.md`

Primary goal:
- help a newer engineer learn how code, architecture, and workflow concerns connect across files

Secondary goal (added 2026-10-06):
- learn to check what docs and UI copy *claim* against what the code *does*. Several claims in this repo were found to be partly untrue — most importantly, that compensation is filtered before render. Each correction cites the line.

## How the exercises work

Exercises are written as **Goal** + **Check**. A check is an observable result, so you know whether you got it right without asking anyone. Labels:

- **Run** — the check was executed during the 2026-10-06 docs pass with a dependency-free `node --test` scratch file (results in `docs/architecture/08-testing-strategy-notes.md`, 8/8 passed).
- **Read** — answerable by reading the cited lines.
- **Needs install** — needs `npm install` / `npm run dev`; not run in the docs pass.

The ladder lives in `how-to-study-this-codebase.md`; the review checklist and a worked review are in `how-a-junior-should-review-this-project.md`.

## Scope note (honesty cap)

These docs were already reasonably full before the 2026-10-06 pass (about 7,100 words), and the code they describe is small and read-only: six pages, one `GET` route, six mappers, a 130-line service, a 50-line policy and a 515-line seed file. The pass expanded the docs only where the code supplied new, checkable material — line-level traces, a verified permission matrix, a real sorting bug, corrected claims, exercises and debugging scenarios — which came to roughly 2.3x the original word count, not the 5-7x a thinner starting point might allow. Going further would have meant restating the same six mappers or describing features that do not exist.
