module

public import Pick.Parallelogram
public import Pick.Segment

@[expose] public section

open MeasureTheory

namespace Pick

noncomputable def interiorCountOf (R : Set (ℝ × ℝ)) : ℕ := (latticePoints ∩ interior R).ncard

noncomputable def boundaryCountOf (R : Set (ℝ × ℝ)) : ℕ := (latticePoints ∩ frontier R).ncard

noncomputable def coordA (p q r : ℤ × ℤ) (x : ℝ × ℝ) : ℝ :=
  ((x.1 - p.1) * (r.2 - p.2) - (x.2 - p.2) * (r.1 - p.1)) / (cross (q - p) (r - p) : ℝ)

noncomputable def coordB (p q r : ℤ × ℤ) (x : ℝ × ℝ) : ℝ :=
  ((q.1 - p.1) * (x.2 - p.2) - (q.2 - p.2) * (x.1 - p.1)) / (cross (q - p) (r - p) : ℝ)

theorem cross_cast (u v : ℤ × ℤ) : (cross u v : ℝ) = (u.1 : ℝ) * v.2 - (u.2 : ℝ) * v.1 := by
  simp [cross]

theorem continuous_coordA (p q r : ℤ × ℤ) : Continuous (coordA p q r) := by
  unfold coordA
  fun_prop

theorem continuous_coordB (p q r : ℤ × ℤ) : Continuous (coordB p q r) := by
  unfold coordB
  fun_prop

theorem cross_cast_sub (p q r : ℤ × ℤ) :
    (cross (q - p) (r - p) : ℝ) =
      ((q.1 : ℝ) - p.1) * ((r.2 : ℝ) - p.2) - ((q.2 : ℝ) - p.2) * ((r.1 : ℝ) - p.1) := by
  simp [cross]

theorem div_combination {N1 N2 a b c D : ℝ} (hD : D ≠ 0) (h : N1 * a + N2 * b = c * D) :
    N1 / D * a + N2 / D * b = c := by
  rw [div_mul_eq_mul_div, div_mul_eq_mul_div, ← add_div, h, mul_div_assoc, div_self hD, mul_one]

theorem coord_eq {p q r : ℤ × ℤ} (hd : cross (q - p) (r - p) ≠ 0) (x : ℝ × ℝ) :
    x = toPlane p + coordA p q r x • toPlane (q - p) + coordB p q r x • toPlane (r - p) := by
  have hD : (cross (q - p) (r - p) : ℝ) ≠ 0 := by exact_mod_cast hd
  have hc := cross_cast_sub p q r
  simp only [coordA, coordB, toPlane, Prod.fst_sub, Prod.snd_sub, Int.cast_sub,
    Prod.ext_iff, Prod.fst_add, Prod.snd_add, Prod.smul_fst, Prod.smul_snd, smul_eq_mul]
  constructor
  · rw [add_assoc, div_combination hD (c := x.1 - p.1) (by rw [hc]; ring)]
    ring
  · rw [add_assoc, div_combination hD (c := x.2 - p.2) (by rw [hc]; ring)]
    ring

theorem coord_of_eq {p q r : ℤ × ℤ} (hd : cross (q - p) (r - p) ≠ 0) (a b : ℝ) :
    coordA p q r (toPlane p + a • toPlane (q - p) + b • toPlane (r - p)) = a ∧
      coordB p q r (toPlane p + a • toPlane (q - p) + b • toPlane (r - p)) = b := by
  have hD : (cross (q - p) (r - p) : ℝ) ≠ 0 := by exact_mod_cast hd
  have hc := cross_cast_sub p q r
  simp only [coordA, coordB, toPlane, Prod.fst_sub, Prod.snd_sub, Int.cast_sub,
    Prod.fst_add, Prod.snd_add, Prod.smul_fst, Prod.smul_snd, smul_eq_mul]
  constructor
  · rw [div_eq_iff hD, hc]
    ring
  · rw [div_eq_iff hD, hc]
    ring

theorem mem_triangle_iff {p q r : ℤ × ℤ} (hd : cross (q - p) (r - p) ≠ 0) (x : ℝ × ℝ) :
    x ∈ triangle p q r ↔
      0 ≤ coordA p q r x ∧ 0 ≤ coordB p q r x ∧ coordA p q r x + coordB p q r x ≤ 1 := by
  constructor
  · rintro ⟨a, b, ha, hb, hab, rfl⟩
    rw [(coord_of_eq hd a b).1, (coord_of_eq hd a b).2]
    exact ⟨ha, hb, hab⟩
  · rintro ⟨ha, hb, hab⟩
    exact ⟨_, _, ha, hb, hab, coord_eq hd x⟩

theorem isClosed_triangle {p q r : ℤ × ℤ} (hd : cross (q - p) (r - p) ≠ 0) :
    IsClosed (triangle p q r) := by
  have : triangle p q r = {x | 0 ≤ coordA p q r x ∧ 0 ≤ coordB p q r x ∧
      coordA p q r x + coordB p q r x ≤ 1} := Set.ext (mem_triangle_iff hd)
  rw [this]
  have hA := continuous_coordA p q r
  have hB := continuous_coordB p q r
  exact (isClosed_le continuous_const hA).inter ((isClosed_le continuous_const hB).inter
    (isClosed_le (hA.add hB) continuous_const))

theorem exists_pos_add_smul_mem {S : Set (ℝ × ℝ)} {x : ℝ × ℝ} (hx : x ∈ interior S)
    (D : ℝ × ℝ) : ∃ t : ℝ, 0 < t ∧ x + t • D ∈ S := by
  have hS : S ∈ nhds x := mem_interior_iff_mem_nhds.mp hx
  have hc : Filter.Tendsto (fun t : ℝ => x + t • D) (nhds 0) (nhds x) := by
    have : Continuous (fun t : ℝ => x + t • D) := by fun_prop
    simpa using this.tendsto 0
  have hev : ∀ᶠ t in nhdsWithin (0 : ℝ) (Set.Ioi 0), x + t • D ∈ S :=
    (hc.eventually hS).filter_mono nhdsWithin_le_nhds
  obtain ⟨t, ht, hpos⟩ := (hev.and self_mem_nhdsWithin).exists
  exact ⟨t, hpos, ht⟩

theorem coord_add_smul {p q r : ℤ × ℤ} (hd : cross (q - p) (r - p) ≠ 0) (x : ℝ × ℝ) (s t : ℝ) :
    coordA p q r (x + (s • toPlane (q - p) + t • toPlane (r - p))) = coordA p q r x + s ∧
      coordB p q r (x + (s • toPlane (q - p) + t • toPlane (r - p))) = coordB p q r x + t := by
  have hD : (cross (q - p) (r - p) : ℝ) ≠ 0 := by exact_mod_cast hd
  have hc := cross_cast_sub p q r
  simp only [coordA, coordB, toPlane, Prod.fst_sub, Prod.snd_sub, Int.cast_sub,
    Prod.fst_add, Prod.snd_add, Prod.smul_fst, Prod.smul_snd, smul_eq_mul]
  constructor
  · rw [div_add' _ _ _ hD, div_left_inj₀ hD, hc]
    ring
  · rw [div_add' _ _ _ hD, div_left_inj₀ hD, hc]
    ring

theorem mem_interior_triangle_iff {p q r : ℤ × ℤ} (hd : cross (q - p) (r - p) ≠ 0) (x : ℝ × ℝ) :
    x ∈ interior (triangle p q r) ↔
      0 < coordA p q r x ∧ 0 < coordB p q r x ∧ coordA p q r x + coordB p q r x < 1 := by
  constructor
  · intro hx
    have step : ∀ s t : ℝ, ∃ c : ℝ, 0 < c ∧
        0 ≤ coordA p q r x + c * s ∧ 0 ≤ coordB p q r x + c * t ∧
          coordA p q r x + c * s + (coordB p q r x + c * t) ≤ 1 := by
      intro s t
      obtain ⟨c, hc, hmem⟩ := exists_pos_add_smul_mem hx (s • toPlane (q - p) + t • toPlane (r - p))
      rw [smul_add, smul_smul, smul_smul, mem_triangle_iff hd, (coord_add_smul hd x _ _).1,
        (coord_add_smul hd x _ _).2] at hmem
      exact ⟨c, hc, hmem⟩
    obtain ⟨c1, hc1, h1, -, -⟩ := step (-1) 0
    obtain ⟨c2, hc2, -, h2, -⟩ := step 0 (-1)
    obtain ⟨c3, hc3, -, -, h3⟩ := step 1 0
    refine ⟨by linarith, by linarith, by linarith⟩
  · intro hx
    have hA := continuous_coordA p q r
    have hB := continuous_coordB p q r
    have hopen : IsOpen {y | 0 < coordA p q r y ∧ 0 < coordB p q r y ∧
        coordA p q r y + coordB p q r y < 1} :=
      (isOpen_lt continuous_const hA).inter ((isOpen_lt continuous_const hB).inter
        (isOpen_lt (hA.add hB) continuous_const))
    refine interior_maximal ?_ hopen hx
    rintro y ⟨h1, h2, h3⟩
    exact (mem_triangle_iff hd y).mpr ⟨h1.le, h2.le, h3.le⟩

theorem coordA_toPlane (p q r z : ℤ × ℤ) :
    coordA p q r (toPlane z) = (cross (z - p) (r - p) : ℝ) / cross (q - p) (r - p) := by
  simp [coordA, toPlane, cross]

theorem coordB_toPlane (p q r z : ℤ × ℤ) :
    coordB p q r (toPlane z) = (cross (q - p) (z - p) : ℝ) / cross (q - p) (r - p) := by
  simp [coordB, toPlane, cross]

theorem toPlane_mem_triangle_iff {p q r : ℤ × ℤ} (hd : 0 < cross (q - p) (r - p)) (z : ℤ × ℤ) :
    toPlane z ∈ triangle p q r ↔ z - p ∈ closedCell (q - p) (r - p) := by
  have hD : (0 : ℝ) < cross (q - p) (r - p) := by exact_mod_cast hd
  rw [mem_triangle_iff hd.ne', coordA_toPlane, coordB_toPlane, ← add_div, div_le_one hD,
    div_nonneg_iff, div_nonneg_iff]
  simp only [closedCell, Set.mem_ofPred_eq]
  constructor
  · rintro ⟨h1, h2, h3⟩
    refine ⟨?_, ?_, by exact_mod_cast h3⟩
    · rcases h1 with h | h
      · exact_mod_cast h.1
      · linarith [h.2]
    · rcases h2 with h | h
      · exact_mod_cast h.1
      · linarith [h.2]
  · rintro ⟨h1, h2, h3⟩
    exact ⟨Or.inl ⟨by exact_mod_cast h1, hD.le⟩, Or.inl ⟨by exact_mod_cast h2, hD.le⟩,
      by exact_mod_cast h3⟩

theorem toPlane_mem_interior_triangle_iff {p q r : ℤ × ℤ} (hd : 0 < cross (q - p) (r - p))
    (z : ℤ × ℤ) : toPlane z ∈ interior (triangle p q r) ↔ z - p ∈ openCell (q - p) (r - p) := by
  have hD : (0 : ℝ) < cross (q - p) (r - p) := by exact_mod_cast hd
  rw [mem_interior_triangle_iff hd.ne', coordA_toPlane, coordB_toPlane, ← add_div, div_lt_one hD,
    div_pos_iff_of_pos_right hD, div_pos_iff_of_pos_right hD]
  simp only [openCell, Set.mem_ofPred_eq]
  constructor
  · rintro ⟨h1, h2, h3⟩
    exact ⟨by exact_mod_cast h1, by exact_mod_cast h2, by exact_mod_cast h3⟩
  · rintro ⟨h1, h2, h3⟩
    exact ⟨by exact_mod_cast h1, by exact_mod_cast h2, by exact_mod_cast h3⟩

theorem ncard_latticePoints_inter {X : Set (ℝ × ℝ)} {S : Set (ℤ × ℤ)} (p : ℤ × ℤ)
    (h : ∀ z, toPlane z ∈ X ↔ z - p ∈ S) : (latticePoints ∩ X).ncard = S.ncard := by
  have heq : latticePoints ∩ X = (fun w => toPlane (w + p)) '' S := by
    ext x
    constructor
    · rintro ⟨⟨z, rfl⟩, hx⟩
      exact ⟨z - p, (h z).mp hx, by simp⟩
    · rintro ⟨w, hw, rfl⟩
      exact ⟨⟨_, rfl⟩, (h _).mpr (by simpa using hw)⟩
  rw [heq, Set.ncard_image_of_injective]
  intro a b hab
  simpa using toPlane_injective hab

theorem pick_triangle_of_pos {p q r : ℤ × ℤ} (hd : 0 < cross (q - p) (r - p)) :
    (volume (triangle p q r)).toReal =
      interiorCountOf (triangle p q r) + (boundaryCountOf (triangle p q r) : ℝ) / 2 - 1 := by
  have hI : interiorCountOf (triangle p q r) = (openCell (q - p) (r - p)).ncard :=
    ncard_latticePoints_inter p (toPlane_mem_interior_triangle_iff hd)
  have hB : boundaryCountOf (triangle p q r) =
      (closedCell (q - p) (r - p) \ openCell (q - p) (r - p)).ncard := by
    apply ncard_latticePoints_inter p
    intro z
    rw [frontier, (isClosed_triangle hd.ne').closure_eq, Set.mem_sdiff, Set.mem_sdiff,
      toPlane_mem_triangle_iff hd, toPlane_mem_interior_triangle_iff hd]
  have hfin := closedCell_finite hd.ne'
  have hsub := openCell_subset_closedCell (q - p) (r - p)
  have hle : (openCell (q - p) (r - p)).ncard ≤ (closedCell (q - p) (r - p)).ncard :=
    Set.ncard_le_ncard hsub hfin
  rw [Set.ncard_sdiff hsub (hfin.subset hsub)] at hB
  have hcells := ncard_cells hd
  have habs : ((cross (q - p) (r - p)).natAbs : ℝ) = cross (q - p) (r - p) := by
    rw [Nat.cast_natAbs, Int.cast_abs, abs_of_pos (by exact_mod_cast hd)]
  have hcells' : ((closedCell (q - p) (r - p)).ncard : ℝ) + (openCell (q - p) (r - p)).ncard =
      cross (q - p) (r - p) + 2 := by
    rw [← habs]
    exact_mod_cast hcells
  rw [volume_triangle, abs_of_pos (by exact_mod_cast hd), ENNReal.toReal_ofReal (by positivity),
    hI, hB, Nat.cast_sub hle]
  linarith

theorem triangle_swap (p q r : ℤ × ℤ) : triangle p q r = triangle p r q := by
  ext x
  constructor <;>
  · rintro ⟨a, b, ha, hb, hab, rfl⟩
    exact ⟨b, a, hb, ha, by linarith, by abel⟩

theorem pick_triangle {p q r : ℤ × ℤ} (hd : cross (q - p) (r - p) ≠ 0) :
    (volume (triangle p q r)).toReal =
      interiorCountOf (triangle p q r) + (boundaryCountOf (triangle p q r) : ℝ) / 2 - 1 := by
  rcases lt_or_gt_of_ne hd with h | h
  · rw [triangle_swap]
    apply pick_triangle_of_pos
    rw [cross_swap]
    omega
  · exact pick_triangle_of_pos h

end Pick
