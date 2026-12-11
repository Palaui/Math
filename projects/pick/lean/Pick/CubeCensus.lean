module

public import Mathlib.Data.Fintype.Card

@[expose] public section

namespace Pick.CubeCensus

def side (cube : Fin 8) (axis : Fin 3) : ℕ := cube.val / 2 ^ axis.val % 2

def digit (cell : Fin 27) (axis : Fin 3) : ℕ := cell.val / 3 ^ axis.val % 3

def axes : List (Fin 3) := List.finRange 3

def allCubes : List (Fin 8) := List.finRange 8

def allCells : List (Fin 27) := List.finRange 27

def contains (cube : Fin 8) (cell : Fin 27) : Bool :=
  axes.all fun axis => digit cell axis == 0 || digit cell axis == side cube axis + 1

def present (arrangement : Fin 256) (cube : Fin 8) : Bool := arrangement.val.testBit cube.val

def cubesIn (arrangement : Fin 256) : List (Fin 8) := allCubes.filter (present arrangement)

def cubesOut (arrangement : Fin 256) : List (Fin 8) := allCubes.filter fun cube => !present arrangement cube

def cellIn (arrangement : Fin 256) (cell : Fin 27) : Bool :=
  (cubesIn arrangement).any fun cube => contains cube cell

def cellDimension (cell : Fin 27) : ℕ := (axes.filter fun axis => digit cell axis != 0).length

def cellsIn (arrangement : Fin 256) : List (Fin 27) := allCells.filter (cellIn arrangement)

def eightTimesWeight (arrangement : Fin 256) : ℤ :=
  ((cubesIn arrangement).length : ℤ) +
    ((cellsIn arrangement).map fun cell =>
      (-1 : ℤ) ^ cellDimension cell * 2 ^ (3 - cellDimension cell)).sum

def alternatingSum (arrangement : Fin 256) : ℤ :=
  ((cellsIn arrangement).map fun cell => (-1 : ℤ) ^ cellDimension cell).sum

def adjacent (first second : Fin 8) : Bool :=
  (axes.filter fun axis => side first axis != side second axis).length == 1

def grow (cubes reached : List (Fin 8)) : List (Fin 8) :=
  cubes.filter fun cube => reached.contains cube || reached.any (adjacent cube)

def faceConnected (cubes : List (Fin 8)) : Bool :=
  match cubes with
  | [] => true
  | first :: _ =>
    ((List.range 8).foldl (fun reached _ => grow cubes reached) [first]).length == cubes.length

def edges : List (Fin 27) := allCells.filter fun cell => cellDimension cell == 1

def pinched (arrangement : Fin 256) : Bool :=
  edges.any fun edge =>
    match (cubesIn arrangement).filter (fun cube => contains cube edge) with
    | [first, second] => !adjacent first second
    | _ => false

def isBoundary (arrangement : Fin 256) : Bool :=
  0 < (cubesIn arrangement).length && (cubesIn arrangement).length < 8

def isManifold (arrangement : Fin 256) : Bool :=
  faceConnected (cubesIn arrangement) && faceConnected (cubesOut arrangement) &&
    !pinched arrangement

def boundaryArrangements : Finset (Fin 256) := Finset.univ.filter fun a => isBoundary a

theorem card_boundaryArrangements : boundaryArrangements.card = 254 := by decide +kernel

theorem eightTimesWeight_values :
    boundaryArrangements.image eightTimesWeight = {-4, 0, 2, 4, 6, 8} := by decide +kernel

theorem card_manifold_boundaryArrangements :
    (boundaryArrangements.filter fun a => isManifold a).card = 126 := by decide +kernel

theorem alternatingSum_eq_zero_of_manifold :
    ∀ a : Fin 256, isBoundary a = true → isManifold a = true → alternatingSum a = 0 := by decide +kernel

theorem card_nonManifold_flat :
    (boundaryArrangements.filter fun a => !isManifold a && alternatingSum a == 0).card = 36 := by
  decide +kernel

theorem eightTimesWeight_one_cube : eightTimesWeight 1 = 2 := by decide +kernel

theorem eightTimesWeight_seven_cubes : eightTimesWeight 127 = 8 := by decide +kernel

end Pick.CubeCensus
