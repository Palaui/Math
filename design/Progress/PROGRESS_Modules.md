# Progress: Modules

Tracks [SDD_Modules](../SDD/SDD_Modules.md). Entry format: [DESIGN_GUIDELINES.md](../DESIGN_GUIDELINES.md#progress). Older seasons are in the [archive](archive/README.md). Newest entries at the top.

- **2026-12-10 · Modules 1 · Decided** · #27
  - Decision: Pick's interactive page gets one button that draws a random simple polygon with the asked number of vertices, replacing the nearly regular polygon and the *Undo*, *Clear* and *Example* buttons; dragging stays. Stage 2 continues with the survey of the known generalizations
  - Reason: answer 24 A; Marc: «canviar el sistema interactiu per a que tingui un sol botó i faci una figura vàlida aleatòria amb els vertexs demanats per l'usuari»

- **2026-12-10 · Modules 1 · Added** · #25
  - Changes: stage 2 starts with unit cubes: `theory/cubes.md` (the volume of a cube set in any dimension is a sum of local weights minus its Euler characteristic; Marc's formula $V = I + F/2 + E/4 - 1$ holds for boxes and thin slabs, fails at concave edges, concave corners and holes), `src/pick/cubes.py` with tests and `npm run pick:cubes`; CONCEPT_PickGeneralization opens with questions 24 and 25
  - Reason: Marc: «pots començar a comprovar si us plau?»
  - Observations: the identity holds on every random cube set tried in dimensions 2, 3 and 4; the three-count formula on about 3 in 10 random polycubes
