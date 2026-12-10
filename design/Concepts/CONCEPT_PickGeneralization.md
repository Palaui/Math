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

## Risks
- Theorem 4 is close to a restatement of two counting identities; its interest is in what the weights look like, dimension by dimension.
- A web search found nothing specific on polycubes; a proper look at the literature may find these results already known.

## Open questions

**24. What comes next in the generalization?**
- A ⭐ The survey of the known generalizations (Reeve's formula, Ehrhart polynomials, Macdonald's reciprocity), placing the cube results in it; the direction is then chosen from it (answer 11 A).
- B Go deeper into cubes first: the weights in dimension 4 and beyond, and exactly which polycubes satisfy the three-count formula.
- C Prove Theorem 4 in Lean before going further.

**25. What theme does the season starting now have?** (P 0.3.0 closed season 2, *A clearer website*, so this one is season 3 in the numbering.)
- A ⭐ *Beyond the plane*: the generalizations of Pick's theorem, with the website's polish alongside.
- B *Generalizations*.
- C Call it season 2 in the texts and leave the numbering as it is.

**29. Which direction after the survey?**
- A ⭐ The whole Ehrhart polynomial of a cube set from local weights: describe the coefficient $b$ (and in dimension $n$ every coefficient) as a sum over lattice points of weights that depend only on the cubes around them, as Theorem 4 does for the volume. First by computation, then with proofs.
- B Reeve's formula: prove it for cube sets from the weights, then look for a proof for every lattice polyhedron through solid angles.
- C Back to Lean first: the steps of the proof of Pick's theorem in the plane (answer 12 A), before generalizing further.
- D Stay in the plane: polygons that cross themselves (winding numbers) and other weighted versions of Pick's theorem.

## Answered

- **24 A**: the survey of the known generalizations comes next, with the cube results placed in it. Done: [theory/generalizations.md](../../projects/pick/theory/generalizations.md).
- **25 A**: season 3 is *Beyond the plane*: the generalizations of Pick's theorem, with the website's polish alongside.
- Marc also asked for proofs that are easier to read: «crec que podem fer les demostracions més fàcils de llegir, separar la part computacional de la part estrictament de demostració i coses així» ([Interfaces 1](../SDD/SDD_Interfaces.md#1-written-proofs)).
