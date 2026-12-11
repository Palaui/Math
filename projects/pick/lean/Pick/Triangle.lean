module

public import Pick.Basic
public import Mathlib.MeasureTheory.Measure.Lebesgue.EqHaar
public import Mathlib.Analysis.SpecialFunctions.Integrals.Basic
public import Mathlib.Algebra.Order.Floor.Ring

@[expose] public section

open MeasureTheory

namespace Pick

def cross (u v : ℤ × ℤ) : ℤ := u.1 * v.2 - u.2 * v.1

def triangle (p q r : ℤ × ℤ) : Set (ℝ × ℝ) :=
  {x | ∃ a b : ℝ, 0 ≤ a ∧ 0 ≤ b ∧ a + b ≤ 1 ∧
    x = toPlane p + a • toPlane (q - p) + b • toPlane (r - p)}

def IsPrimitive (p q r : ℤ × ℤ) : Prop :=
  ∀ z, toPlane z ∈ triangle p q r → z = p ∨ z = q ∨ z = r

theorem toPlane_add (u v : ℤ × ℤ) : toPlane (u + v) = toPlane u + toPlane v := by
  simp [toPlane]

theorem toPlane_sub (u v : ℤ × ℤ) : toPlane (u - v) = toPlane u - toPlane v := by
  simp [toPlane]

theorem toPlane_zsmul (k : ℤ) (u : ℤ × ℤ) : toPlane (k • u) = (k : ℝ) • toPlane u := by
  simp [toPlane]

theorem toPlane_injective : Function.Injective toPlane := by
  intro u v h
  simp only [toPlane, Prod.mk.injEq, Int.cast_inj] at h
  exact Prod.ext h.1 h.2

theorem coordinates_unique {u v : ℤ × ℤ} (hd : cross u v ≠ 0) {a b a' b' : ℝ}
    (h : a • toPlane u + b • toPlane v = a' • toPlane u + b' • toPlane v) :
    a = a' ∧ b = b' := by
  have hd' : ((cross u v : ℤ) : ℝ) ≠ 0 := by exact_mod_cast hd
  simp only [toPlane, Prod.ext_iff, Prod.fst_add, Prod.snd_add, Prod.smul_fst, Prod.smul_snd,
    smul_eq_mul] at h
  obtain ⟨h1, h2⟩ := h
  simp only [cross, Int.cast_sub, Int.cast_mul] at hd'
  constructor
  · apply mul_right_cancel₀ hd'
    linear_combination (v.2 : ℝ) * h1 - (v.1 : ℝ) * h2
  · apply mul_right_cancel₀ hd'
    linear_combination (u.1 : ℝ) * h2 - (u.2 : ℝ) * h1

theorem exists_point_off_sublattice {u v : ℤ × ℤ} (hd : 2 ≤ |cross u v|) :
    ∃ z : ℤ × ℤ, ¬ (cross u v ∣ cross z v ∧ cross u v ∣ cross u z) := by
  by_contra hall
  push Not at hall
  obtain ⟨h1, h2⟩ := hall (1, 0)
  obtain ⟨h3, h4⟩ := hall (0, 1)
  simp only [cross, one_mul, zero_mul, sub_zero, mul_zero, mul_one, zero_sub, dvd_neg] at h1 h2 h3 h4
  have hsq : cross u v * cross u v ∣ cross u v := by
    have : cross u v = u.1 * v.2 - u.2 * v.1 := rfl
    conv_rhs => rw [this]
    exact dvd_sub (mul_dvd_mul h4 h1) (mul_dvd_mul h2 h3)
  have hne : cross u v ≠ 0 := by
    intro h0
    rw [h0] at hd
    norm_num at hd
  obtain ⟨k, hk⟩ := hsq
  have hunit : cross u v * k = 1 := by
    apply mul_left_cancel₀ hne
    linear_combination -hk
  have := Int.eq_one_or_neg_one_of_mul_eq_one hunit
  rcases this with h | h <;> rw [h] at hd <;> norm_num at hd

theorem representation (u v z : ℤ × ℤ) (hd : cross u v ≠ 0) :
    toPlane z = ((cross z v : ℝ) / cross u v) • toPlane u + ((cross u z : ℝ) / cross u v) • toPlane v := by
  have hd' : ((cross u v : ℤ) : ℝ) ≠ 0 := by exact_mod_cast hd
  have e1 : (cross z v : ℝ) * u.1 + (cross u z : ℝ) * v.1 = z.1 * cross u v := by
    simp only [cross, Int.cast_sub, Int.cast_mul]
    ring
  have e2 : (cross z v : ℝ) * u.2 + (cross u z : ℝ) * v.2 = z.2 * cross u v := by
    simp only [cross, Int.cast_sub, Int.cast_mul]
    ring
  simp only [toPlane, Prod.ext_iff, Prod.smul_fst, Prod.smul_snd, Prod.fst_add, Prod.snd_add,
    smul_eq_mul]
  constructor
  · rw [div_mul_eq_mul_div, div_mul_eq_mul_div, ← add_div, eq_div_iff hd', e1]
  · rw [div_mul_eq_mul_div, div_mul_eq_mul_div, ← add_div, eq_div_iff hd', e2]

theorem dvd_of_fract_eq_zero {n d : ℤ} (hd : d ≠ 0) (h : Int.fract ((n : ℝ) / d) = 0) : d ∣ n := by
  have hd' : (d : ℝ) ≠ 0 := by exact_mod_cast hd
  refine ⟨⌊(n : ℝ) / d⌋, ?_⟩
  rw [Int.fract, sub_eq_zero] at h
  have : (n : ℝ) = d * ⌊(n : ℝ) / d⌋ := by
    rw [← h]
    field_simp
  exact_mod_cast this

theorem abs_cross_eq_one {p q r : ℤ × ℤ} (hd : cross (q - p) (r - p) ≠ 0)
    (hp : IsPrimitive p q r) : |cross (q - p) (r - p)| = 1 := by
  set u := q - p with hu
  set v := r - p with hv
  by_contra hne
  have h2 : 2 ≤ |cross u v| := by
    have : 0 < |cross u v| := abs_pos.mpr hd
    omega
  obtain ⟨z, hz⟩ := exists_point_off_sublattice h2
  set a : ℝ := (cross z v : ℝ) / cross u v with ha
  set b : ℝ := (cross u z : ℝ) / cross u v with hb
  have hfract : Int.fract a ≠ 0 ∨ Int.fract b ≠ 0 := by
    by_contra hzero
    push Not at hzero
    exact hz ⟨dvd_of_fract_eq_zero hd hzero.1, dvd_of_fract_eq_zero hd hzero.2⟩
  set α := Int.fract a with hα
  set β := Int.fract b with hβ
  have hα0 : 0 ≤ α := Int.fract_nonneg a
  have hα1 : α < 1 := Int.fract_lt_one a
  have hβ0 : 0 ≤ β := Int.fract_nonneg b
  have hβ1 : β < 1 := Int.fract_lt_one b
  set w : ℤ × ℤ := z - ⌊a⌋ • u - ⌊b⌋ • v with hw_def
  have hw : toPlane w = α • toPlane u + β • toPlane v := by
    rw [hw_def, toPlane_sub, toPlane_sub, toPlane_zsmul, toPlane_zsmul, representation u v z hd, hα,
      hβ, Int.fract, Int.fract]
    module
  have hq : q = p + u := by rw [hu]; abel
  have hr : r = p + v := by rw [hv]; abel
  have key : ∀ x y : ℝ, 0 ≤ x → 0 ≤ y → x + y ≤ 1 → ∀ t : ℤ × ℤ,
      toPlane t = x • toPlane u + y • toPlane v →
      (x = 0 ∧ y = 0) ∨ (x = 1 ∧ y = 0) ∨ (x = 0 ∧ y = 1) := by
    intro x y hx hy hxy t ht
    have hmem : toPlane (p + t) ∈ triangle p q r :=
      ⟨x, y, hx, hy, hxy, by rw [toPlane_add, ht, ← hu, ← hv, add_assoc]⟩
    rcases hp _ hmem with h | h | h
    · have h0 : t = 0 := by simpa using h
      rw [h0] at ht
      have := coordinates_unique (a := x) (b := y) (a' := 0) (b' := 0) hd
        (by rw [← ht]; simp [toPlane])
      exact Or.inl this
    · have h0 : t = u := by rw [hq] at h; simpa using h
      rw [h0] at ht
      have := coordinates_unique (a := x) (b := y) (a' := 1) (b' := 0) hd (by rw [← ht]; simp)
      exact Or.inr (Or.inl this)
    · have h0 : t = v := by rw [hr] at h; simpa using h
      rw [h0] at ht
      have := coordinates_unique (a := x) (b := y) (a' := 0) (b' := 1) hd (by rw [← ht]; simp)
      exact Or.inr (Or.inr this)
  rcases le_or_gt (α + β) 1 with hs | hs
  · rcases key α β hα0 hβ0 hs w hw with h | h | h
    · rcases hfract with hf | hf
      · exact hf h.1
      · exact hf h.2
    · linarith [h.1]
    · linarith [h.2]
  · have hw' : toPlane (u + v - w) = (1 - α) • toPlane u + (1 - β) • toPlane v := by
      rw [toPlane_sub, toPlane_add, hw]
      module
    rcases key (1 - α) (1 - β) (by linarith) (by linarith) (by linarith) _ hw' with h | h | h
    · linarith [h.1]
    · linarith [h.2]
    · linarith [h.1]

def unitTriangle : Set (ℝ × ℝ) := {x | 0 ≤ x.1 ∧ 0 ≤ x.2 ∧ x.1 + x.2 ≤ 1}

theorem measurableSet_unitTriangle : MeasurableSet unitTriangle :=
  (measurableSet_le measurable_const measurable_fst).inter
    ((measurableSet_le measurable_const measurable_snd).inter
      (measurableSet_le (measurable_fst.add measurable_snd) measurable_const))

theorem volume_slice_unitTriangle (x : ℝ) :
    volume (Prod.mk x ⁻¹' unitTriangle) =
      (Set.Icc (0 : ℝ) 1).indicator (fun t => ENNReal.ofReal (1 - t)) x := by
  by_cases hx : x ∈ Set.Icc (0 : ℝ) 1
  · rw [Set.indicator_of_mem hx]
    have : Prod.mk x ⁻¹' unitTriangle = Set.Icc 0 (1 - x) := by
      ext y
      simp only [unitTriangle, Set.mem_preimage, Set.mem_ofPred_eq, Set.mem_Icc]
      constructor
      · rintro ⟨_, hy, hxy⟩
        exact ⟨hy, by linarith⟩
      · rintro ⟨hy, hxy⟩
        exact ⟨hx.1, hy, by linarith⟩
    rw [this, Real.volume_Icc, sub_zero]
  · rw [Set.indicator_of_notMem hx]
    have : Prod.mk x ⁻¹' unitTriangle = ∅ := by
      ext y
      simp only [unitTriangle, Set.mem_preimage, Set.mem_ofPred_eq, Set.mem_empty_iff_false,
        iff_false, not_and, not_le]
      intro h0 hy
      simp only [Set.mem_Icc, not_and, not_le] at hx
      linarith [hx h0]
    rw [this, measure_empty]

theorem volume_unitTriangle : volume unitTriangle = ENNReal.ofReal (1 / 2) := by
  rw [Measure.volume_eq_prod, Measure.prod_apply measurableSet_unitTriangle]
  simp_rw [volume_slice_unitTriangle]
  rw [lintegral_indicator measurableSet_Icc, ← ofReal_integral_eq_lintegral_ofReal]
  · rw [integral_Icc_eq_integral_Ioc, ← intervalIntegral.integral_of_le zero_le_one]
    rw [intervalIntegral.integral_sub intervalIntegrable_const intervalIntegral.intervalIntegrable_id,
      integral_id]
    norm_num
  · exact (continuous_const.sub continuous_id).integrableOn_Icc
  · filter_upwards [ae_restrict_mem measurableSet_Icc] with t ht
    simp only [Pi.zero_apply, sub_nonneg]
    exact ht.2

noncomputable def spanMap (U V : ℝ × ℝ) : (ℝ × ℝ) →ₗ[ℝ] (ℝ × ℝ) :=
  (LinearMap.fst ℝ ℝ ℝ).smulRight U + (LinearMap.snd ℝ ℝ ℝ).smulRight V

theorem det_spanMap (U V : ℝ × ℝ) : LinearMap.det (spanMap U V) = U.1 * V.2 - U.2 * V.1 := by
  rw [← LinearMap.det_toMatrix (Module.Basis.finTwoProd ℝ), Matrix.det_fin_two]
  simp [LinearMap.toMatrix_apply, spanMap]
  ring

theorem triangle_eq_image (p q r : ℤ × ℤ) :
    triangle p q r =
      (toPlane p + ·) '' (spanMap (toPlane (q - p)) (toPlane (r - p)) '' unitTriangle) := by
  rw [Set.image_image]
  ext x
  constructor
  · rintro ⟨a, b, ha, hb, hab, rfl⟩
    exact ⟨(a, b), ⟨ha, hb, hab⟩, by simp [spanMap, add_assoc]⟩
  · rintro ⟨y, ⟨ha, hb, hab⟩, rfl⟩
    exact ⟨y.1, y.2, ha, hb, hab, by simp [spanMap, add_assoc]⟩

theorem volume_triangle (p q r : ℤ × ℤ) :
    volume (triangle p q r) = ENNReal.ofReal (|(cross (q - p) (r - p) : ℝ)| / 2) := by
  have : (volume : Measure (ℝ × ℝ)).IsAddHaarMeasure := by
    rw [Measure.volume_eq_prod]
    infer_instance
  rw [triangle_eq_image, Set.image_add_left, measure_preimage_add,
    Measure.addHaar_image_linearMap, det_spanMap, volume_unitTriangle,
    ← ENNReal.ofReal_mul (abs_nonneg _)]
  congr 1
  simp [cross, toPlane]
  ring

theorem area_primitive_triangle {p q r : ℤ × ℤ} (hd : cross (q - p) (r - p) ≠ 0)
    (hp : IsPrimitive p q r) : (volume (triangle p q r)).toReal = 1 / 2 := by
  have h := abs_cross_eq_one hd hp
  have h' : |(cross (q - p) (r - p) : ℝ)| = 1 := by exact_mod_cast h
  rw [volume_triangle, h', ENNReal.toReal_ofReal (by norm_num)]

end Pick
