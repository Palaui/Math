# SDD Modules

Reference name: `Modules`. Progress: [PROGRESS_Modules](../Progress/PROGRESS_Modules.md).

The mathematical projects the repository holds (Pick's theorem first), and what each one contains: statements, proofs, computations, generalizations.

## 1. Pick's theorem
- Folder: `projects/pick/` ([Adoption 1](SDD_Adoption.md#1-project-layout)).
- **Stage 1, the theorem in 2D** (answer 10 A): for a simple polygon with lattice vertices, $A = I + \frac{B}{2} - 1$. It holds the definitions and the statement, one complete proof by triangulation into primitive triangles, its Lean formalization, and Python code that checks the formula on many random lattice polygons.
  - Lean, step by step (answer 12 A, Marc: «La demostració de pick en 2D és extremadament senzilla, A és suficient»): the definitions and the statement of Theorem 5 first; then, in order, a primitive lattice triangle has area 1/2, the formula is additive when two lattice polygons are glued along an edge, and the theorem holds for lattice rectangles and triangles.
  - The Lean proof of the full theorem for any simple polygon, which needs polygon triangulation and Jordan-curve facts Mathlib lacks, is a later stage of its own.
  - Lean: the definitions and the statement are written (`Pick.PickTheorem` in `projects/pick/lean/Pick/Basic.lean`); the pieces of the proof are next.
  - Written proof: [theory/pick-2d.md](../../projects/pick/theory/pick-2d.md). Computational check: `npm run pick:check`.
  - An interactive page (answer 16 A): a polygon on a 14 × 10 lattice with $I$, $B$, the area and the formula, the points coloured: interior points green, boundary points blue, vertices dark blue ([Platforms 3](SDD_Platforms.md#3-website)). It follows the site's theme (answer 22 A). One button, *New polygon*, draws a random simple lattice polygon with the number of vertices the reader asks for, from 3 to 12; each vertex is a true corner, never on a straight line between its neighbours (Marc: «canviar el sistema interactiu per a que tingui un sol botó i faci una figura vàlida aleatòria amb els vertexs demanats per l'usuari», replacing the nearly regular polygon of answer 23 A and the *Undo*, *Clear* and *Example* buttons). Its vertices can be dragged to other free lattice points, with a mouse or a finger (answer 22 A); a polygon dragged into crossing or touching itself is reported instead of counted.
- **Stage 2, a generalization** (answer 11 A): starts as a Concept surveying the known generalizations; the direction is chosen from it ([CONCEPT_PickGeneralization](../Concepts/CONCEPT_PickGeneralization.md)).
  - Next, the survey: Reeve's formula, Ehrhart polynomials and Macdonald's reciprocity, with the cube results placed among them (answer 24 A).
  - First, unit cubes (Marc: «per a cubs … podem fer quelcom semblant a Pick comptant punts en edges/vertexs, punts en cares i punts interiors -1»): [theory/cubes.md](../../projects/pick/theory/cubes.md) proves that, in any dimension, the volume of a union of unit lattice cubes is a sum of local weights of its lattice points minus its Euler characteristic, and shows when Marc's three-count formula holds and where it fails. Computational check: `npm run pick:cubes`.
