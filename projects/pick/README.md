# Pick's theorem

For a simple polygon whose vertices are lattice points, the area is $A = I + \frac{B}{2} - 1$, where $I$ and $B$ count the lattice points inside it and on its boundary. This project proves the theorem, surveys what is known beyond the plane, and extends it to solids made of unit lattice cubes in every dimension.

## Contents

1. [Pick's theorem in the plane](theory/pick-2d.md): definitions, the statement and a complete proof by triangulation into primitive triangles.
2. [Known generalizations](theory/generalizations.md): holes, other lattices, Ehrhart polynomials and reciprocity, Reeve's tetrahedra and Reeve's formula, Macdonald's solid angle sums, with sources.
3. [Unit cubes](theory/cubes.md): the volume of a cube set as a sum of local weights over its lattice points, in every dimension; why three counts of points are not enough in space.
4. [The Ehrhart polynomial of a cube set](theory/cube-ehrhart.md): every coefficient as a sum of local weights over the cells of the boundary, and reciprocity for locally flat cube sets.
5. [Reeve's and Macdonald's formulas for cube sets](theory/cube-reeve.md): the volume from the first dilates in every dimension, with the corrections written as local sums.

## Main results

- **Unit cubes.** For a union $P$ of unit lattice cubes in $\mathbb{R}^n$, $V(P) = \sum_p w(p) - \chi(P)$, where the weight $w(p)$ of a lattice point depends only on which of the $2^n$ cubes around it belong to $P$. In the plane this is Pick's theorem with holes; in space the boundary weights take six values, and no formula $V = aI + bF + cE + d$ holds for every polycube.
- **Ehrhart polynomial.** $L_P(t) = \sum_d f_d\,(t-1)^d$, where $f_d$ counts the $d$-dimensional cells of $P$. In space, $L_P(t) = V t^3 + \frac{S}{2} t^2 + b\,t + \chi$, with $b$ a signed count of the convex, concave and pinched edges.
- **Reciprocity.** $L_P(-t) = (-1)^n L_{P^\circ}(t) + D_P(t)$, with a defect $D_P$ that is a sum of local terms on the boundary and vanishes for manifold polycubes.
- **Volume from dilates.** The volume is determined by $2I_t + B_t$ for $t = 1, \dots, \lceil n/2 \rceil$, the defect and $\chi$. In space this proves Reeve's formula for every polycube, $12V = (2I_2 + B_2) - 2(2I_1 + B_1) + 2\chi(P) - \chi(\partial P)$; in dimension 4 it gives $24V = (2I_2 + B_2) - 4(2I_1 + B_1) + 6\chi$ for locally flat cube sets.

## Verification

- **Computation.** Every statement is checked on random examples with exact arithmetic: `npm run pick:check` for the plane, `pick:survey`, `pick:cubes`, `pick:ehrhart` and `pick:reeve` for the later pages. The tests are in `tests/`.
- **Lean.** The definitions and the statement of the plane theorem are formalized in [`lean/Pick/Basic.lean`](lean/Pick/Basic.lean); the proof is not formalized yet.
- **Interactive page.** A random lattice polygon with a chosen number of vertices, whose vertices can be dragged, with $I$, $B$ and $A$ counted live.

## Code

| Module | What it does |
|---|---|
| `src/pick/lattice.py` | Lattice points, orientation, lattice points on a segment, segment intersection |
| `src/pick/polygon.py` | Doubled area (shoelace), boundary and interior lattice points, simplicity |
| `src/pick/random_polygons.py` | Random lattice polygons: random points untangled into a simple polygon |
| `src/pick/check.py` | Checks $2A = 2I + B - 2$ on many random polygons |
| `src/pick/cubes.py` | Unions of unit cubes in any dimension: weights of lattice points, Euler characteristic, counts of interior, face and edge points |
| `src/pick/check_cubes.py` | Checks the cube formulas on random cube sets in dimensions 2, 3 and 4 |
| `src/pick/ehrhart.py` | Ehrhart counts of dilated polygons and polycubes, cells and their local weights, Reeve's formula, Reeve's tetrahedra, manifold polycubes |
| `src/pick/check_ehrhart.py` | Checks the cell formula and the local weights of the Ehrhart polynomial in dimensions 2, 3 and 4 |
| `src/pick/check_reeve.py` | Checks reciprocity with its defect and the volume from the first dilates in dimensions 2 to 5 |
| `src/pick/check_survey.py` | Checks the survey's formulas on random polygons, random polycubes and Reeve's tetrahedra |

Everything is exact arithmetic, with integers and fractions; the tests are in `tests/`.

The interactive page (`viz/`) is TypeScript: `viz/core/` holds the pure logic (the same counts as the Python code, the state and its actions, the texts shown), `viz/view/` draws the lattice in SVG. Its tests are in `tests/viz/`.
