# Progress: Modules

Tracks [SDD_Modules](../SDD/SDD_Modules.md). Entry format: [DESIGN_GUIDELINES.md](../DESIGN_GUIDELINES.md#progress). Older seasons are in the [archive](archive/README.md). Newest entries at the top.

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
