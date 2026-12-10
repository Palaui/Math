# Progress: P 1 · The beginning

The Progress entries of season 1 (P 0.1.x, released as P 0.2.0 on 2026-12-10), one section per area, newest first. What the season brought: [VERSIONS.md](../../../VERSIONS.md).

## General

- **2026-12-10 · General · Decided** · #5
  - Decision: CONCEPT_PickTheorem is accepted: all its questions (1–12) are answered and its decisions are in the SDD; it moves to `Concepts/done/`
  - Reason: answer 12 A closed its last open question

## Vision

- **2026-12-10 · Vision 1.2–1.4, 3, 4, 5.1 · Decided** · #1
  - Decision: a personal research notebook written for Marc first, in English, read on GitHub; the 2D stage of Pick's theorem holds the statement, one proof by triangulation, its Lean formalization and a Python check; the generalization starts with a survey
  - Reason: answers 2 A, 3 A, 9 A, 10 A, 11 A

## Modules

- **2026-12-10 · Modules 1 · Added** · #11
  - Changes: Pick's interactive page (`projects/pick/viz/`): click lattice points on a 14 × 10 lattice to draw a polygon; it colours interior and boundary points and shows `I`, `B`, `A` and `I + B/2 − 1`; a self-crossing polygon is reported, not counted
  - Reason: answer 16 A
  - Observations: checked in Chromium: the example (I = 33, B = 6, A = 35), a triangle drawn by clicks (I = 14, B = 14, A = 20), a crossing polygon and undo; grid size, buttons and colours were my choices

- **2026-12-10 · Modules 1 · Decided** · #9
  - Decision: Pick's theorem gets an interactive page: draw a lattice polygon by clicking points, see `I`, `B`, the area and the formula
  - Reason: answer 16 A

- **2026-12-10 · Modules 1 · Added** · #7
  - Changes: Pick's theorem stated in Lean: lattice points, simple closed lattice polygonal curves, lattice polygons (a compact region, the closure of its interior, whose frontier is the curve), `A`, `I`, `B`, and `PickTheorem` as a `Prop`
  - Reason: answer 12 A, its first step
  - Observations: the region is asked for, not built, so the statement doesn't need the Jordan curve theorem; the mapping to the written definitions is in `theory/pick-2d.md`

- **2026-12-10 · Modules 1 · Decided** · #5
  - Decision: in the 2D stage, Lean goes step by step: definitions and statement, then primitive triangles, additivity, rectangles and triangles; the full theorem for simple polygons is a later stage
  - Reason: answer 12 A, Marc: «La demostració de pick en 2D és extremadament senzilla, A és suficient»

- **2026-12-10 · Modules 1 · Started** · #4
  - Changes: `projects/pick/` with the statement and a complete proof by triangulation into primitive triangles (`theory/pick-2d.md`), and Python code that counts `A`, `I` and `B` independently and checks the formula on random lattice polygons; the Lean formalization waits for Lean to be installed and for answer 12
  - Reason: answer 10 A
  - Observations: 3000 of 3000 random polygons (3 to 12 vertices, 20×20 box) satisfy `2A = 2I + B - 2`; a crossing polygon fails it, as expected

- **2026-12-10 · Modules 1 · Decided** · #1
  - Decision: the first project is Pick's theorem, in `projects/pick/`: stage 1 is the theorem in 2D, stage 2 a generalization chosen after a survey
  - Reason: answers 10 A, 11 A

## Interfaces

- **2026-12-10 · Interfaces 1–4 · Decided** · #1
  - Decision: written proofs in Markdown with LaTeX, every theorem also in Lean 4 with Mathlib, computations in Python, visualizations optional and of either kind
  - Reason: answers 5 A, 6 A, 7 B, 8; Marc: «la regla de només typescript és per anular javascript, no altres llenguatges»

## Adoption

- **2026-12-10 · Adoption 1 · Decided** · #1
  - Decision: one folder per project, `projects/<name>/` with `README.md`, `theory/`, `lean/`, `src/`, `tests/` and an optional `viz/`; shared code in `shared/`
  - Reason: answer 4 A; `lean/` and `viz/` follow from answers 5 A and 8

## Integrations

- **2026-12-10 · Integrations 1 · Added** · #6
  - Changes: the Lean package (`lakefile.toml`, `lean-toolchain` v4.36.0, Mathlib v4.36.0, library `Pick` in `projects/pick/lean/`); `npm run typecheck` builds it, and lint rejects Lean comments and docstrings
  - Reason: answers 6 A and 12 A; Marc approved installing elan and Mathlib
  - Observations: on this computer elan and Lean take 3.3 GB and Mathlib 7.1 GB

- **2026-12-10 · Integrations 1, 2 · Decided** · #1
  - Decision: Lean 4 and Mathlib for the formal proofs; Python with the standard library first
  - Reason: answers 6 A, 7 B

## Platforms

- **2026-12-10 · Platforms 3 · Added** · #10
  - Changes: `npm run build:site` builds the website: a home page from each project's README, the theory pages rendered with KaTeX (links to theory pages stay on the site, every other link goes to GitHub on `main`), the interactive pages bundled by Vite, the version in small text; `.github/workflows/pages.yml` publishes it on every push to `main` and by hand from `main`; each written result links to its Lean file
  - Reason: answers 13 A, 14 A, 15 A
  - Observations: checked in Chromium: the home page and the theory page, all 38 formulas typeset; the site goes live with the first release to `main`

- **2026-12-10 · Platforms 3 · Decided** · #9
  - Decision: a GitHub Pages site with a home page, the theory pages typeset with KaTeX, links from results to their Lean files, and the interactive pages; published on every release to `main`
  - Reason: answers 13 A, 14 A, 15 A

- **2026-12-10 · Platforms 1 · Changed** · #8
  - Changes: the repository is public; a GitHub Pages site is explored in CONCEPT_Website
  - Reason: Marc: «el repo ja és públic, així que ja podem fer les pages»

- **2026-12-10 · Platforms 1, 2 · Decided** · #1
  - Decision: the work is read on GitHub, in the private repository; GitHub Pages maybe later
  - Reason: answer 9 A, Marc: «potser podem usar Github pages també, però no se com funciona encara!»
