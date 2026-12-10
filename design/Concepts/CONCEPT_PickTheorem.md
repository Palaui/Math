# Concept: Pick's theorem, and how projects are organized

Status: `Exploring` · Started: 2026-12-10

## Idea
The repository holds several mathematical projects. The first is Pick's theorem: start with the known theorem in two dimensions, and use it to decide how every project is organized (folders, proofs, code, figures). Later, work towards a generalization of the theorem. Marc: «el primer projecte serà sobre el teorema de Pick, on començarem amb el teorema en 2D ja existent, decidint com s'organitzen els projectes, com fem la estructura de carpetes, demostracions... I més endavant començarem a treballar en una generalització d'aquest teorema».

## The theorem
For a simple polygon whose vertices are lattice points (integer coordinates), with `I` lattice points strictly inside and `B` lattice points on its boundary:

`A = I + B/2 − 1`

Well-known proofs: triangulation into primitive triangles (area 1/2), additivity under gluing polygons along an edge, Euler's formula for planar graphs, and lattice-point counting arguments. Known generalizations: polygons with holes and non-simple polygons (an Euler characteristic term), other lattices, Reeve's theorem and Ehrhart polynomials in higher dimensions (where the plain formula fails: Reeve tetrahedra).

## Why it fits us
A small, complete theorem with several short proofs and easy computational checks: a good first project to settle how projects are written before the open-ended work on a generalization.

## Risks
- Choosing a structure that suits Pick's theorem but not later projects of a different kind.
- Formal verification can cost much more time than the mathematics it checks.

## Open questions

**12. With every theorem formalized in Lean (answer 6 A), how far does the Lean work go in the 2D stage?** The full theorem for any simple polygon needs a triangulation of the polygon and Jordan-curve facts that Mathlib doesn't have yet: formalizing those alone is a large project.
- A ⭐ Step by step: the definitions and the statement of Pick's theorem first, then its pieces in order (a primitive lattice triangle has area 1/2; the formula is additive when two lattice polygons are glued along an edge; the theorem for lattice rectangles and triangles), and the full theorem for simple polygons as its own later stage.
- B The full theorem in this stage, however long it takes, before moving on to the generalization.
- C The statement only, with the proof left as `sorry`, filled in later.

## Answered
- **1, the repository is `Palaui/Math`** (Marc: «aquest és el bo»): the project lives in Marc's personal account `Palaui`; the earlier `MarcQweebi/Math` was a mistake and is not used.
- **2 A, a personal research notebook**: rigorous enough to trust and to share, written for Marc first.
- **3 A, English**: statements, proofs and notes are in English, like the rest of the repository.
- **4 A, one folder per project**: `projects/<name>/` with `README.md`, `theory/`, `src/` and `tests/`; code shared by several projects in `shared/`.
- **5 A, Markdown with LaTeX, plus Lean** (Marc: «A a més de codi lean»): written proofs in Markdown with LaTeX math, and Lean code beside them.
- **6 A, Lean 4 with Mathlib from the start**: every theorem formalized.
- **7 B, Python for computation** (Marc: «la regla de només typescript és per anular javascript, no altres llenguatges, si això no és evident ho hem de marcar a AI Workflow»): the workflow's rule bans JavaScript, not other languages; clarified in AI-Workflow too.
- **8, visualizations are optional, of either kind** (Marc: «poden tenir però no és obligatori, podem fer A en algunes, B en altres...»): an interactive page for some projects, static figures for others, none for the rest.
- **9 A, read on GitHub** (Marc: «potser podem usar Github pages també, però no se com funciona encara!»): the private repository; GitHub Pages maybe later.
- **10 A, the 2D stage**: the statement with its definitions, one complete proof by triangulation into primitive triangles, and code that checks the formula on many random lattice polygons.
- **11 A, survey first**: the known generalizations go into a Concept before a direction is chosen.
