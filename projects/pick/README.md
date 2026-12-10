# Pick's theorem

For a simple polygon whose vertices are lattice points, $A = I + \frac{B}{2} - 1$. This project proves the theorem in the plane and later works towards a generalization ([Modules 1](../../design/SDD/SDD_Modules.md#1-picks-theorem)).

## Where it stands

| Stage | What | Status |
|---|---|---|
| 1. The theorem in 2D | [Statement and proof](theory/pick-2d.md) | Written |
| | Computational check (`src/pick/`) | Done: `npm run pick:check` |
| | Lean formalization (`lean/`) | Definitions and statement written; the proof comes in steps |
| | Interactive page (`viz/`) | Done: `npm run dev`, then /Math/projects/pick/viz/ |
| 2. A generalization | [Unit cubes](theory/cubes.md): Marc's formula, and a weighted formula in every dimension | Written; checked by `npm run pick:cubes` |
| | [A survey of the known ones](theory/generalizations.md): holes, other lattices, Ehrhart polynomials, Reeve's tetrahedra and formula, solid angles; where the cube results sit | Written; checked by `npm run pick:survey` |
| | [The Ehrhart polynomial of a cube set](theory/cube-ehrhart.md): every coefficient from local weights, reciprocity for manifolds (answer 29 A) | Written; checked by `npm run pick:ehrhart` |
| | [Reeve's and Macdonald's formulas for cube sets](theory/cube-reeve.md): the volume from the first dilates in every dimension, with local corrections (answer 30 A) | Written; checked by `npm run pick:reeve` |
| | What next | Asked (question 31) |

## Read first

1. [theory/pick-2d.md](theory/pick-2d.md): definitions, the statement (Theorem 5) and its proof by triangulation into primitive triangles.
2. [theory/cubes.md](theory/cubes.md): unit cubes in any dimension; when Marc's three-count formula holds, and the weighted formula that always does.
3. [theory/generalizations.md](theory/generalizations.md): the known generalizations, and the cube formula as Macdonald's solid angle sum.
4. [theory/cube-ehrhart.md](theory/cube-ehrhart.md): the whole Ehrhart polynomial of a cube set from local weights on its cells.
5. [theory/cube-reeve.md](theory/cube-reeve.md): Reeve's and Macdonald's formulas for cube sets, proved, with their Euler terms as local sums.

## Code

| Module | What it does |
|---|---|
| `src/pick/lattice.py` | Lattice points, orientation, lattice points on a segment, segment intersection |
| `src/pick/polygon.py` | Doubled area (shoelace), boundary and interior lattice points, simplicity |
| `src/pick/random_polygons.py` | Random lattice polygons: random points untangled into a simple polygon |
| `src/pick/check.py` | Checks $2A = 2I + B - 2$ on many random polygons |
| `src/pick/cubes.py` | Unions of unit cubes in any dimension: weights of lattice points, Euler characteristic, the three-count formula |
| `src/pick/check_cubes.py` | Checks the cube formulas on random cube sets in dimensions 2, 3 and 4 |
| `src/pick/ehrhart.py` | Ehrhart counts of dilated polygons and polycubes, cells and their local weights, Reeve's formula, Reeve's tetrahedra, manifold polycubes |
| `src/pick/check_ehrhart.py` | Checks the cell formula and the local weights of the Ehrhart polynomial in dimensions 2, 3 and 4 |
| `src/pick/check_reeve.py` | Checks reciprocity with its defect and the volume from the first dilates in dimensions 2 to 5 |
| `src/pick/check_survey.py` | Checks the survey's formulas on random polygons, random polycubes and Reeve's tetrahedra |

Everything is exact integer arithmetic; the tests are in `tests/`.

The interactive page (`viz/`) is TypeScript: `viz/core/` holds the pure logic (the same counts as the Python code, the state and its actions, the texts shown), `viz/view/` draws the lattice in SVG. Its tests are in `tests/viz/`.
