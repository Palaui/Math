# Concept: Generalizing Pick's theorem

Status: `Exploring` · Started: 2026-12-10

## Idea
Stage 2 of Pick's theorem: what replaces $A = I + \frac{B}{2} - 1$ beyond lattice polygons. It starts from a formula Marc found years ago for solids made of unit cubes. Marc: «per a cubs (Figures formades amb cubs de 1x1x1 de la grid, podem fer quelcom semblant a Pick comptant punts en edges/vertexs, punts en cares i punts interiors -1, crec que era 1/4, 1/2 1 respectivament, també podem mirar si això ho podem generalitzar més en 3D o en dimensions més grans».

## Inspirations
- Marc's three-count formula for polycubes: $V = I + \frac{F}{2} + \frac{E}{4} - 1$.
- Reeve's tetrahedra (1957): no formula in the numbers of interior and boundary points alone gives the volume of a lattice polyhedron; Reeve's own formula uses a second, finer lattice.
- Ehrhart theory: the number of lattice points in the dilates $tP$ of a lattice polytope is a polynomial in $t$, whose coefficients carry the volume.

## What we found
Written up with proofs in [theory/cubes.md](../../projects/pick/theory/cubes.md), checked by `npm run pick:cubes`:
- Marc's formula holds for every box and every one-cube-thick slab over a polyomino without holes, but not in general: an L two cubes high gives $\frac{11}{2}$ instead of $6$, a cube without a corner $\frac{25}{4}$ instead of $7$, a ring $7$ instead of $8$.
- In every dimension, $V = \sum_p w(p) - \chi(P)$, where each lattice point's weight depends only on the cubes around it and $\chi$ is the Euler characteristic (Theorem 4). In the plane every boundary weight is $\frac12$, which is Pick's theorem; in space the weights take six values ($-\frac12, 0, \frac14, \frac12, \frac34, 1$), so three counts can't give the volume.

### The survey (answer 24 A)
Written up in [theory/generalizations.md](../../projects/pick/theory/generalizations.md), checked by `npm run pick:survey`:
- In the plane, Pick's theorem holds with $-\chi$ for polygons with holes, scales by the determinant on other lattices, and is the same fact as the Ehrhart polynomial $L_P(t) = A t^2 + \frac{B}{2} t + 1$ with its reciprocity.
- In space, Reeve's tetrahedra have four lattice points and any volume. Reeve's formula recovers the volume by counting again in $2P$; for a convex lattice polytope it follows from Ehrhart's theorem and reciprocity as $6V = L_P(2) - 2I - 3B + 3$.
- Macdonald's solid angle sum gives the volume of every lattice polytope from weights at lattice points, but the weights are solid angles, which vary continuously. For unit cubes they are $\frac{k}{2^n}$, and the cube formula is exactly that sum with the Euler characteristic shared out among the points.
- On polycubes (checked, not proved): the Ehrhart polynomial is $V t^3 + \frac{S}{2} t^2 + b t + \chi$; Reeve's formula always holds; reciprocity holds exactly for manifolds. The coefficient $b$ has no local description yet.

### The Ehrhart polynomial of a cube set (answer 29 A)
Written up with proofs in [theory/cube-ehrhart.md](../../projects/pick/theory/cube-ehrhart.md), checked by `npm run pick:ehrhart`:
- The lattice points of $tP$ sort by the open cell of $P$ they fall in, so $L_P(t) = \sum_d f_d (t-1)^d$ in every dimension: Ehrhart's polynomial for cube sets, with constant term $\chi$, proved directly.
- Every coefficient is a sum of weights over the boundary cells of one dimension, each depending only on the cubes around the cell; the two ends are Theorem 4 of the cubes page.
- In space $L_P(t) = V t^3 + \frac{S}{2} t^2 + b t + \chi$ with $b = \frac{E_{\text{convex}} - E_{\text{concave}}}{4} - \frac{E_{\text{pinched}}}{2}$.
- Reciprocity holds whenever a local alternating sum vanishes on the boundary; in space that includes every manifold polycube (the point case by a computer enumeration of 254 arrangements).

### Reeve's and Macdonald's formulas for cube sets (answer 30 A)
Written up with proofs in [theory/cube-reeve.md](../../projects/pick/theory/cube-reeve.md), checked by `npm run pick:reeve`:
- Reciprocity always holds up to a defect $D_P(t)$, a sum of local alternating sums over the boundary cells.
- The volume of a cube set in $\mathbb{R}^n$ comes from $2I_t + B_t$ for $t = 1, \dots, \lceil n/2 \rceil$, plus the defects, plus $\chi$ in even dimension.
- In the plane: $A = I + \frac{B}{2} - \frac{c}{2} - \chi$, with $c$ corner contacts. In space: Reeve's formula, with $2\chi(P) - \chi(\partial P)$ equal to the sum of local alternating sums on the boundary, $0$ for manifolds. In dimension 4: $24V = (2I_2 + B_2) - 4(2I_1 + B_1) + 6\chi$ when locally flat.

## Risks
- Theorem 4 is close to a restatement of two counting identities; its interest is in what the weights look like, dimension by dimension.
- A web search found nothing specific on polycubes; a proper look at the literature may find these results already known.

## Open questions

**31. How do we extend beyond cube sets?** (Marc: «després intentarem ampliar»)
- A ⭐ Unions of lattice simplices from the standard triangulation of the cubes (each cube cut into $n!$ simplices along its diagonal): sloped faces appear, every tile still has volume $\frac{1}{n!}$, and the cell count, the local weights and the volume formulas should carry over with new local weights.
- B All lattice polyhedra in space: weights from the solid angles and the local shape at each lattice point, aiming at a local form of Reeve's formula for any polyhedron, Reeve's tetrahedra included.
- C Other tiles that fill space: unions of lattice parallelepipeds, or of the cells of other lattices (the hexagonal one in the plane, the face-centred cubic in space).
- D Finish the open parts first: reciprocity for manifolds in every dimension, and whether a cube set that is not a manifold can be locally flat.

## Answered

- **24 A**: the survey of the known generalizations comes next, with the cube results placed in it. Done: [theory/generalizations.md](../../projects/pick/theory/generalizations.md).
- **25 A**: season 3 is *Beyond the plane*: the generalizations of Pick's theorem, with the website's polish alongside.
- Marc also asked for proofs that are easier to read: «crec que podem fer les demostracions més fàcils de llegir, separar la part computacional de la part estrictament de demostració i coses així» ([Interfaces 1](../SDD/SDD_Interfaces.md#1-written-proofs)).
- **29 A**: the whole Ehrhart polynomial of a cube set from local weights. Done: [theory/cube-ehrhart.md](../../projects/pick/theory/cube-ehrhart.md).
- **30 A**: first finish what is known, Reeve's and Macdonald's formulas for cube sets, then try to extend (Marc: «primer acabem el que ja se sap, després intentarem ampliar»). Done: [theory/cube-reeve.md](../../projects/pick/theory/cube-reeve.md).
