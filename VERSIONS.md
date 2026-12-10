# Versions

A home for mathematical projects, each one exploring a theorem with its proofs, computations and generalizations, starting with Pick's theorem.
Its versions are seasons: a minor bump (P 0.x.0) closes one season and releases it, and every pull request in between bumps the patch version.
Each section says what a season brought; the date is the day its work started.

## P 3 · Beyond the plane (2026-12-10) · in progress

- The generalizations of Pick's theorem, starting with solids made of unit cubes and a survey of what is known; the website's polish alongside (answer 25 A).

## P 2 · A clearer website (2026-12-10) · released as P 0.3.0

- Light and dark themes: the site follows the device, and a switch in the header chooses *Auto*, *Light* or *Dark*.
- A quiet reading style: a serif face for the text, one accent colour, nothing decorative; every page works on a phone.
- A header with the path on every page, and a table of contents on theory pages: beside the text on wide screens, a folding bar on phones.
- Definitions and results in boxes, each with its own link; proofs set apart by a rule.
- A page per project, and every Lean file readable on the site, highlighted.
- Pick's interactive page: drag the vertices, or draw a nearly regular polygon of 3 to 12 vertices.
- Entries: [archive/PROGRESS_P02.md](design/Progress/archive/PROGRESS_P02.md).

## P 1 · The beginning (2026-12-10) · released as P 0.2.0

- The workflow is set up: design documents (Concepts, SDD, Progress), git hooks, checks and Claude's configuration.
- How every project is organized: one folder per project with its theory, Lean, Python and interactive pages; everything in English.
- Pick's theorem in 2D: the statement and a complete proof by triangulation into primitive triangles.
- A Python check of the formula: 3000 of 3000 random lattice polygons satisfy it.
- Lean 4 with Mathlib: the definitions and the statement of Pick's theorem, ready for the proof step by step.
- A website on GitHub Pages: the theory typeset, links to the Lean files, and an interactive page to draw lattice polygons and watch the formula hold.
- Entries: [archive/PROGRESS_P01.md](design/Progress/archive/PROGRESS_P01.md).
