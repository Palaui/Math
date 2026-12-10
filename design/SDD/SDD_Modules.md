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
  - An interactive page (answer 16 A): click lattice points to draw a polygon and see $I$, $B$, the area and the formula, with the points coloured ([Platforms 3](SDD_Platforms.md#3-website)). A 14 × 10 lattice starts with an example polygon; *Undo*, *Clear* and *Example* buttons; interior points green, boundary points blue, vertices dark blue; a polygon that crosses or touches itself is reported instead of counted. Its vertices can be dragged to other free lattice points, with a mouse or a finger. A number from 3 to 12 and *Draw* give a nearly regular polygon with that many vertices: each vertex is the lattice point nearest an evenly spaced point of a circle centred on the lattice (answer 23 A, Marc: «no cal que sigui aleatori, podem posar els vertex en el punt més proper a un cercle per exemple, fent una mena de poligon regular (QUe per motius obvis no serà 100% regular)»). It follows the site's theme (answer 22 A, Marc: «crec que la interactivitat és molt específica per a cada projecte, hem de millorar-la lleugerament per al teorema de Pick (2D), estaria bé poder escollir número de polígons i arrossegar vertexs i prou»).
- **Stage 2, a generalization** (answer 11 A): starts as a Concept surveying the known generalizations; the direction is chosen from it.
