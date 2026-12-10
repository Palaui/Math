# Pick's theorem: code

| Module | What it does |
|---|---|
| `pick/lattice.py` | Lattice points, orientation, lattice points on a segment, segment intersection |
| `pick/polygon.py` | Doubled area (shoelace), boundary and interior lattice points, simplicity |
| `pick/random_polygons.py` | Random lattice polygons: random points untangled into a simple polygon |
| `pick/check.py` | Checks $2A = 2I + B - 2$ on many random polygons |
| `pick/cubes.py` | Unions of unit cubes in any dimension: weights of lattice points, Euler characteristic, counts of interior, face and edge points |
| `pick/check_cubes.py` | Checks the cube formulas on random cube sets in dimensions 2, 3 and 4 |
| `pick/ehrhart.py` | Ehrhart counts of dilated polygons and polycubes, cells and their local weights, Reeve's formula, Reeve's tetrahedra, manifold polycubes |
| `pick/check_ehrhart.py` | Checks the cell formula and the local weights of the Ehrhart polynomial in dimensions 2, 3 and 4 |
| `pick/check_reeve.py` | Checks reciprocity with its defect and the volume from the first dilates in dimensions 2 to 5 |
| `pick/check_survey.py` | Checks the survey's formulas on random polygons, random polycubes and Reeve's tetrahedra |

Everything is exact arithmetic, with integers and fractions; the tests are in `tests/`.

The interactive page (`viz/`) is TypeScript: `viz/core/` holds the pure logic (the same counts as the Python code, the state and its actions, the texts shown), `viz/view/` draws the lattice in SVG. Its tests are in `tests/viz/`.

## Commands

| Command | What it runs |
|---|---|
| `npm run pick:check` | $2A = 2I + B - 2$ on random lattice polygons |
| `npm run pick:survey` | The formulas of the survey page on random polygons, random polycubes and Reeve's tetrahedra |
| `npm run pick:cubes` | The weighted volume formula on random cube sets in dimensions 2 to 4, and the census of weights |
| `npm run pick:ehrhart` | The cell count and the local coefficients of the Ehrhart polynomial in dimensions 2 to 4 |
| `npm run pick:reeve` | Reciprocity with its defect and the volume from the first dilates in dimensions 2 to 5 |

These runs test the code and the formulas against each other on many examples. They are not proofs: the proofs are in `theory/`, and the formal ones in `lean/`.
