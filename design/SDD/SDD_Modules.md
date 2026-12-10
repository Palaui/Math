# SDD Modules

Reference name: `Modules`. Progress: [PROGRESS_Modules](../Progress/PROGRESS_Modules.md).

The mathematical projects the repository holds (Pick's theorem first), and what each one contains: statements, proofs, computations, generalizations.

## 1. Pick's theorem
- Folder: `projects/pick/` ([Adoption 1](SDD_Adoption.md#1-project-layout)).
- **Stage 1, the theorem in 2D** (answer 10 A): for a simple polygon with lattice vertices, $A = I + \frac{B}{2} - 1$. It holds the definitions and the statement, one complete proof by triangulation into primitive triangles, its Lean formalization, and Python code that checks the formula on many random lattice polygons.
  - Written proof: [theory/pick-2d.md](../../projects/pick/theory/pick-2d.md). Computational check: `npm run pick:check`.
- **Stage 2, a generalization** (answer 11 A): starts as a Concept surveying the known generalizations; the direction is chosen from it.
