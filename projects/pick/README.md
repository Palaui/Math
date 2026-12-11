# Pick's theorem

For a simple polygon whose vertices are lattice points, the area is $A = I + \frac{B}{2} - 1$, where $I$ and $B$ count the lattice points inside it and on its boundary. This project proves the theorem, surveys what is known beyond the plane, and extends it to solids made of unit lattice cubes in every dimension.

## Contents

1. [Pick's theorem in the plane](theory/pick-2d.md): definitions, the statement and a complete proof: Pick's formula for one triangle, then for triangles glued along their edges.
2. [Known generalizations](theory/generalizations.md): holes, other lattices, Ehrhart polynomials and reciprocity, Reeve's tetrahedra and Reeve's formula, Macdonald's solid angle sums, with sources.
3. [Unit cubes](theory/cubes.md): the volume of a cube set as a sum of local weights over its lattice points, in every dimension.
4. [The Ehrhart polynomial of a cube set](theory/cube-ehrhart.md): every coefficient as a sum of local weights over the cells of the boundary, and reciprocity for locally flat cube sets.
5. [Reeve's and Macdonald's formulas for cube sets](theory/cube-reeve.md): the volume from the first dilates in every dimension, with the corrections written as local sums.

## Main results

- **Unit cubes.** For a union $P$ of unit lattice cubes in $\mathbb{R}^n$, $V(P) = \sum_p w(p) - \chi(P)$, where the weight $w(p)$ of a lattice point depends only on which of the $2^n$ cubes around it belong to $P$. In the plane this is Pick's theorem with holes; in space the boundary weights take six values.
- **Ehrhart polynomial.** $L_P(t) = \sum_d f_d\,(t-1)^d$, where $f_d$ counts the $d$-dimensional cells of $P$. In space, $L_P(t) = V t^3 + \frac{S}{2} t^2 + b\,t + \chi$, with $b$ a signed count of the convex, concave and pinched edges.
- **Reciprocity.** $L_P(-t) = (-1)^n L_{P^\circ}(t) + D_P(t)$, with a defect $D_P$ that is a sum of local terms on the boundary and vanishes for manifold polycubes.
- **Volume from dilates.** The volume is determined by $2I_t + B_t$ for $t = 1, \dots, \lceil n/2 \rceil$, the defect and $\chi$. In space this proves Reeve's formula for every polycube, $12V = (2I_2 + B_2) - 2(2I_1 + B_1) + 2\chi(P) - \chi(\partial P)$; in dimension 4 it gives $24V = (2I_2 + B_2) - 4(2I_1 + B_1) + 6\chi$ for locally flat cube sets.

## Formalization and code

- **Lean.** The definitions and the statement of Pick's theorem in the plane are formalized in [`lean/Pick/Basic.lean`](lean/Pick/Basic.lean); the proofs are not formalized yet.
- **Interactive page.** A random lattice polygon with a chosen number of vertices, whose vertices can be dragged, with $I$, $B$ and $A$ counted live.
- **Computation.** Python code that computes the counts and weights used on these pages, described in [`src/README.md`](src/README.md). Computations illustrate the results; they do not prove them.
