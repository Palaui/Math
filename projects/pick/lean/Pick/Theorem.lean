module

public import Pick.Glue

@[expose] public section

open MeasureTheory

namespace Pick

inductive GluedTriangles : Set (ℝ × ℝ) → Prop
  | triangle {a b c : ℤ × ℤ} (hd : cross (b - a) (c - a) ≠ 0) : GluedTriangles (triangle a b c)
  | glue {U : Set (ℝ × ℝ)} {a b c c' : ℤ × ℤ} (hU : GluedTriangles U)
      (hd : cross (b - a) (c - a) ≠ 0) (hd' : cross (b - a) (c' - a) ≠ 0)
      (hside : cross (b - a) (c - a) * cross (b - a) (c' - a) < 0)
      (hT' : triangle a b c' ⊆ U)
      (hUT : U ∩ triangle a b c = segment ℝ (toPlane a) (toPlane b)) :
      GluedTriangles (U ∪ triangle a b c)

theorem GluedTriangles.isCompact {R : Set (ℝ × ℝ)} (h : GluedTriangles R) : IsCompact R := by
  induction h with
  | triangle _ => exact isCompact_triangle _ _ _
  | glue _ _ _ _ _ _ ih => exact ih.union (isCompact_triangle _ _ _)

theorem GluedTriangles.pickHolds {R : Set (ℝ × ℝ)} (h : GluedTriangles R) : PickHolds R := by
  induction h with
  | triangle hd => exact pickHolds_triangle hd
  | glue hU hd hd' hside hT' hUT ih =>
    exact pickHolds_union hU.isCompact.isClosed (latticePoints_inter_finite hU.isCompact)
      hU.isCompact.measure_lt_top.ne hd hd' hside hT' hUT ih

theorem pick_of_gluedTriangles (P : LatticePolygon) (h : GluedTriangles P.region) :
    P.area = (P.interiorCount : ℝ) + (P.boundaryCount : ℝ) / 2 - 1 :=
  h.pickHolds

end Pick
