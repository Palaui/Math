# Progress: Modules

Tracks [SDD_Modules](../SDD/SDD_Modules.md). Entry format: [DESIGN_GUIDELINES.md](../DESIGN_GUIDELINES.md#progress). Older seasons are in the [archive](archive/README.md). Newest entries at the top.

- **2026-12-11 · Modules 2 · Changed** · #54
  - Changes: every definition and result of *Unit cubes*, *The Ehrhart polynomial of a cube set*, *Reeve's and Macdonald's formulas for cube sets* and *Known generalizations* gets its plain-words view. Proposition 7 of *Unit cubes* and Proposition 11 of *The Ehrhart polynomial* also get their Lean view from `Pick/CubeCensus.lean`, and every other result shows a disabled Lean tab. The remark after Theorem 10 of *Known generalizations* pointed to the angle-count lemma of the old plane proof; it now points to Proposition 1, which carries that count
  - Reason: answer 35 A, three views on every theory page

- **2026-12-11 · Modules 1 · Changed** · #52
  - Changes: *Pick's theorem in the plane* is rewritten along the Lean route, and every definition and result has the three views:
    - Definitions 1 to 4 (the fourth is now the lattice triangle and its determinant $d$), Theorem 5;
    - Lemma 6 (area $\lvert d \rvert/2$), Lemmas 7 to 9 (index of $\mathbb{Z}u + \mathbb{Z}v$, half-open parallelogram, triangle and its open part), Proposition 10 (Pick for a triangle), Corollary 11 (primitive triangles);
    - Lemma 12 (gluing), Definition 13 (glued triangles), Theorem 14 (Pick for glued triangles), all with their Lean;
    - Lemma 15 (every polygon is built from glued triangles: two ears and the tree of triangles), proved on the page only, with a disabled Lean tab.

    The separate *In Lean* table is gone. The holes proposition of *Known generalizations* now carries its own refinement argument, since the angle-count lemmas it cited are gone
  - Reason: answer 35 A; Marc: «si alguna part seria massa complexa per fer ara en lean, no la fem»

- **2026-12-11 · Modules 1 · Added** · #49
  - Changes: the two finite case analyses of the cube pages are proved in Lean (`projects/pick/lean/Pick/CubeCensus.lean`): the arrangements of the eight cubes around a point are 8-bit numbers and the $27$ cells around it base-3 numbers; `decide +kernel` checks that the $254$ boundary arrangements have weights $-\tfrac12, 0, \tfrac14, \tfrac12, \tfrac34, 1$ (Proposition 7 of *Unit cubes*), that the $126$ manifold ones have $\sigma = 0$ (Proposition 11 of the Ehrhart page), and that $36$ non-manifold ones also have $\sigma = 0$ (its open problem). The pages now cite the Lean results instead of the Python functions. Only the standard axioms
  - Reason: answer 34 A

- **2026-12-11 · Modules 1 · Added** · #47
  - Changes: Lean proves Pick's theorem for every lattice polygon given as triangles glued one at a time, each meeting the earlier ones in exactly one edge with a triangle on the other side (`Pick.GluedTriangles`, `Pick.pick_of_gluedTriangles` in `projects/pick/lean/Pick/Theorem.lean`). The gluing step (`Pick.pickHolds_union` in `projects/pick/lean/Pick/Glue.lean`) shows that the open shared edge lies in the interior of the union, its two ends do not, the interior of one part misses the other, and a segment has measure zero. No `sorry`, only the standard axioms. The 2D page's *In Lean* section says what is proved and what is not: the existence of such a triangulation for every simple polygon
  - Reason: answer 33 A, steps 3 and 5 of its route; Marc: «No t'aturis, continua»

- **2026-12-11 · Modules 1 · Added** · #46
  - Changes: Lean proves Pick's theorem for every non-degenerate lattice triangle (`Pick.pick_triangle` in `projects/pick/lean/Pick/TrianglePick.lean`). The counting is done in `projects/pick/lean/Pick/Parallelogram.lean`: the half-open parallelogram spanned by two edges holds exactly $\lvert\det\rvert$ lattice points, one per class modulo the sublattice (Mathlib's index formula), and reflecting its far half onto the triangle gives $2I + B - 2 = \lvert\det\rvert$. The interior and frontier of the real triangle are identified with strict and non-strict inequalities on its coordinates. This replaces the rectangle route of step 4 in the SDD. No `sorry`, only the standard axioms
  - Reason: answer 33 A, step 4 of its route; Marc: «No t'aturis, continua»

- **2026-12-11 · Modules 1 · Added** · #45
  - Changes: Lean proves that a segment from $p$ to $p + u$, $u \ne 0$, holds $\gcd(u_1, u_2) + 1$ lattice points, namely $p + k\,u/\gcd(u_1, u_2)$ for $k = 0, \dots, \gcd(u_1, u_2)$ (`Pick.ncard_latticePoints_inter_segment` in `projects/pick/lean/Pick/Segment.lean`). No `sorry`, only the standard axioms. The 2D page's *In Lean* table lists it
  - Reason: answer 33 A, step 2 of its route

- **2026-12-11 · Modules 1 · Changed** · #44
  - Changes: the SDD sets how far the Lean proof of Pick's theorem goes and its route: every lattice polygon given with a triangulation, through the segment count, additivity under gluing, rectangles and triangles, and induction over the triangles; the existence of a triangulation and the Jordan curve theorem are explicit hypotheses. The cube case analyses follow in Lean with `decide`
  - Reason: answers 33 A and 34 A

- **2026-12-11 · Modules 1 · Added** · #43
  - Changes: Lean proves Lemma 7, a primitive lattice triangle has area 1/2 (`Pick.area_primitive_triangle` in `projects/pick/lean/Pick/Triangle.lean`): the determinant of a primitive triangle is $\pm 1$, by the same argument as the page, and the Lebesgue measure of a lattice triangle is half the absolute value of its determinant. No `sorry`; `#print axioms` lists only `propext`, `Classical.choice` and `Quot.sound`. The *In Lean* section of the 2D page names the new results
  - Reason: answer 12 A, its second step; Marc: «Fem-ho si us plau»

- **2026-12-10 · Modules 1 · Changed** · #41
  - Changes: the published pages keep only the essentials and no longer report computer checks:
    - every *Verification* section, `npm run` command and count of random examples is gone;
    - the finite case analyses (Propositions 7 of *Unit cubes* and 11 of the Ehrhart page) are named as such;
    - removed: the three-count formula for boxes and slabs (Corollary 8 of *Unit cubes*; Proposition 9 is now Proposition 8), the restatement Proposition 12 and Conjecture 13 of the survey (replaced by one paragraph pointing to the cube pages, the converse kept as an open problem), the examples table of the Ehrhart page (only the pinched pair stays), the one-dilate formula of the Reeve page (dimension 4 is now Corollary 7), and the tetrahedron remark;
    - the project page ends in *Formalization and code*; the code table and the commands move to `projects/pick/src/README.md`, which is not published;
    - question 31 answered (31 A, after this correction)
  - Reason: Marc: «el fet de que haguem fet check amb x casos, no demostra res… crec que és millor donar la informació essencial, a vegades, menys informació és més fàcil de llegir»

- **2026-12-10 · Modules 1 · Changed** · #40
  - Changes: links between theory pages read as the page's title instead of a file name (*Unit cubes*, not `cubes.md`), and references to one result link straight to its box (`cubes.html#theorem-4`); 140 internal links and anchors checked. Links to code keep their file names
  - Reason: Marc: «preferiria que quedés més com una web, entenc que hi ha casos que necessitem fer links com a tal, però no sempre»

- **2026-12-10 · Modules 1 · Changed** · #38
  - Changes: the published pages are reviewed and reorganized. The project page now opens with what the project is, its contents in reading order, its main results and how they are verified; the status table is gone. The reading order is the theorem, the known generalizations, then the cube pages. Names, answer numbers, links to design documents and *Open questions* pointing at the Concept are removed from every page. In `cubes.md` the three-count formula is no longer posed as a question: Proposition 9 now proves that no formula $V = aI + bF + cE + d$ holds for every polycube (four boxes fix the coefficients, the L breaks them), with a test. In `generalizations.md`, Proposition 12 now states only what is proved, with its proofs, and the remaining half becomes Conjecture 13. The rule is written in this SDD
  - Reason: Marc: «Tot i que aquesta és una web personal, les dades han de ser professionals i acurades… Fem un repàs de la info que tenim i posem-la bé bé a lloc i organitzada»

- **2026-12-10 · Modules 1 · Added** · #36
  - Changes: `theory/cube-reeve.md`: reciprocity with a local defect for every cube set; the volume from $2I_t + B_t$ for $t = 1, \dots, \lceil n/2 \rceil$ in every dimension; Pick with corner contacts in the plane; Reeve's formula proved for polycubes with its Euler term as a local sum; the formula with one dilate in space; the dimension-4 formula. `src/pick/ehrhart.py` extended with tests, `npm run pick:reeve`; question 31 asks how to extend
  - Reason: answer 30 A; Marc: «primer acabem el que ja se sap, després intentarem ampliar»
  - Observations: random cube sets in dimension 5 have no defects at the sizes tried, so the 5D correction is checked only on two cubes meeting at a corner; whether this is Macdonald's own formula restricted to cube sets is not checked, his paper was not read

- **2026-12-10 · Modules 1 · Added** · #35
  - Changes: `theory/cube-ehrhart.md`: the lattice points of $tP$ sorted by the open cells of $P$ give $L_P(t) = \sum_d f_d (t-1)^d$ in every dimension; every coefficient is a sum of local weights over boundary cells; in space the linear coefficient counts convex, concave and pinched edges; reciprocity holds for locally flat cube sets, which in space includes every manifold. `src/pick/ehrhart.py` extended with tests, `npm run pick:ehrhart`; question 30 asks what comes next
  - Reason: answer 29 A
  - Observations: the point case of reciprocity in space rests on a computer enumeration of 254 arrangements; that non-manifold polycubes always fail reciprocity is still only observed

- **2026-12-10 · Modules 1 · Added** · #33
  - Changes: the survey of the known generalizations, `theory/generalizations.md`: polygons with holes and other lattices, Ehrhart polynomials and reciprocity (Pick's theorem in the plane is the same fact), Reeve's tetrahedra and formula, a derivation of $6V = L(2) - 2I - 3B + 3$ for convex polytopes, Macdonald's solid angle sums; the cube formula is the solid angle sum with the Euler characteristic shared out. `src/pick/ehrhart.py` with tests, `npm run pick:survey`; question 29 asks the direction
  - Reason: answer 24 A
  - Observations: on random polycubes the Ehrhart polynomial is $Vt^3 + \frac{S}{2}t^2 + bt + \chi$, Reeve's formula always holds and reciprocity holds exactly for the manifolds; the papers of Ehrhart and Macdonald were not read, their statements come from the later literature

- **2026-12-10 · Modules 1 · Changed** · #28
  - Changes: Pick's interactive page has one button, *New polygon*, which draws a random simple lattice polygon with the asked number of vertices (3 to 12), each vertex a true corner; the vertices are dragged as before; clicking the lattice no longer adds vertices, and *Undo*, *Clear*, *Example* and the nearly regular polygon are gone
  - Reason: Marc: «canviar el sistema interactiu per a que tingui un sol botó i faci una figura vàlida aleatòria amb els vertexs demanats per l'usuari»
  - Observations: random points are joined in the order of their angle around their centre, and drawn again until the polygon is simple with every vertex a corner; the nearly regular polygon stays only as a fallback that never shows in practice

- **2026-12-10 · Modules 1 · Decided** · #27
  - Decision: Pick's interactive page gets one button that draws a random simple polygon with the asked number of vertices, replacing the nearly regular polygon and the *Undo*, *Clear* and *Example* buttons; dragging stays. Stage 2 continues with the survey of the known generalizations
  - Reason: answer 24 A; Marc: «canviar el sistema interactiu per a que tingui un sol botó i faci una figura vàlida aleatòria amb els vertexs demanats per l'usuari»

- **2026-12-10 · Modules 1 · Added** · #25
  - Changes: stage 2 starts with unit cubes: `theory/cubes.md` (the volume of a cube set in any dimension is a sum of local weights minus its Euler characteristic; Marc's formula $V = I + F/2 + E/4 - 1$ holds for boxes and thin slabs, fails at concave edges, concave corners and holes), `src/pick/cubes.py` with tests and `npm run pick:cubes`; CONCEPT_PickGeneralization opens with questions 24 and 25
  - Reason: Marc: «pots començar a comprovar si us plau?»
  - Observations: the identity holds on every random cube set tried in dimensions 2, 3 and 4; the three-count formula on about 3 in 10 random polycubes
