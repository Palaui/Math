module

public import Mathlib.Analysis.Convex.Segment
public import Mathlib.MeasureTheory.Measure.Lebesgue.Basic
public import Mathlib.Data.Set.Card
public import Mathlib.Logic.Equiv.Fin.Rotate

@[expose] public section

open MeasureTheory

namespace Pick

def toPlane (p : ℤ × ℤ) : ℝ × ℝ := ((p.1 : ℝ), (p.2 : ℝ))

def latticePoints : Set (ℝ × ℝ) := Set.range toPlane

def edge {n : ℕ} (vertex : Fin n → ℤ × ℤ) (i : Fin n) : Set (ℝ × ℝ) :=
  segment ℝ (toPlane (vertex i)) (toPlane (vertex (finRotate n i)))

def polygonalCurve {n : ℕ} (vertex : Fin n → ℤ × ℤ) : Set (ℝ × ℝ) :=
  ⋃ i, edge vertex i

def IsSimpleClosed {n : ℕ} (vertex : Fin n → ℤ × ℤ) : Prop :=
  Function.Injective vertex ∧
    ∀ i j, i ≠ j → ∀ x ∈ edge vertex i ∩ edge vertex j,
      (j = finRotate n i ∧ x = toPlane (vertex j)) ∨ (i = finRotate n j ∧ x = toPlane (vertex i))

structure LatticePolygon where
  n : ℕ
  three_le : 3 ≤ n
  vertex : Fin n → ℤ × ℤ
  simple : IsSimpleClosed vertex
  region : Set (ℝ × ℝ)
  isCompact : IsCompact region
  closure_interior : closure (interior region) = region
  frontier_eq : frontier region = polygonalCurve vertex

namespace LatticePolygon

variable (P : LatticePolygon)

noncomputable def area : ℝ := (volume P.region).toReal

noncomputable def interiorCount : ℕ := (latticePoints ∩ interior P.region).ncard

noncomputable def boundaryCount : ℕ := (latticePoints ∩ frontier P.region).ncard

end LatticePolygon

def PickTheorem : Prop :=
  ∀ P : LatticePolygon,
    P.area = (P.interiorCount : ℝ) + (P.boundaryCount : ℝ) / 2 - 1

end Pick
