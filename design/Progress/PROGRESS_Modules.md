# Progress: Modules

Tracks [SDD_Modules](../SDD/SDD_Modules.md). Entry format: [DESIGN_GUIDELINES.md](../DESIGN_GUIDELINES.md#progress). Older seasons are in the [archive](archive/README.md). Newest entries at the top.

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
