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

## Answered

- **24 A**: the survey of the known generalizations comes next, with the cube results placed in it.
- **25 A**: season 3 is *Beyond the plane*: the generalizations of Pick's theorem, with the website's polish alongside.
- Marc also asked for proofs that are easier to read: «crec que podem fer les demostracions més fàcils de llegir, separar la part computacional de la part estrictament de demostració i coses així» ([Interfaces 1](../SDD/SDD_Interfaces.md#1-written-proofs)).
