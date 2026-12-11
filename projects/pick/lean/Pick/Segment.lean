module

public import Pick.Triangle

@[expose] public section

open MeasureTheory

namespace Pick

def primitiveStep (u : ℤ × ℤ) : ℤ × ℤ :=
  (u.1 / (Int.gcd u.1 u.2 : ℤ), u.2 / (Int.gcd u.1 u.2 : ℤ))

theorem gcd_smul_primitiveStep (u : ℤ × ℤ) :
    (Int.gcd u.1 u.2 : ℤ) • primitiveStep u = u := by
  ext
  · exact Int.mul_ediv_cancel' (Int.gcd_dvd_left _ _)
  · exact Int.mul_ediv_cancel' (Int.gcd_dvd_right _ _)

theorem latticePoints_inter_segment (p u : ℤ × ℤ) (hu : u ≠ 0) :
    latticePoints ∩ segment ℝ (toPlane p) (toPlane (p + u)) =
      (fun k : ℕ => toPlane (p + (k : ℤ) • primitiveStep u)) ''
        (Finset.range (Int.gcd u.1 u.2 + 1) : Set ℕ) := by
  set g := Int.gcd u.1 u.2 with hg
  set w := primitiveStep u
  have hgpos : 0 < g := by
    rw [hg, Int.gcd_pos_iff]
    by_contra h
    push Not at h
    exact hu (Prod.ext h.1 h.2)
  have hgw : (g : ℤ) • w = u := gcd_smul_primitiveStep u
  have hgR : (0 : ℝ) < g := by exact_mod_cast hgpos
  have hU : toPlane u = (g : ℝ) • toPlane w := by
    rw [← hgw, toPlane_zsmul]
    norm_cast
  rw [segment_eq_image', toPlane_add, add_sub_cancel_left]
  ext x
  simp only [Set.mem_inter_iff, Set.mem_image, Finset.coe_range, Set.mem_Iio, Set.mem_Icc,
    latticePoints, Set.mem_range]
  constructor
  · rintro ⟨⟨z, rfl⟩, t, ⟨ht0, ht1⟩, hzt⟩
    have hbez := Int.gcd_eq_gcd_ab u.1 u.2
    set m : ℤ := (z.1 - p.1) * Int.gcdA u.1 u.2 + (z.2 - p.2) * Int.gcdB u.1 u.2
    have h1 : (z.1 : ℝ) - p.1 = t * u.1 := by
      have := congrArg Prod.fst hzt
      simp [toPlane] at this
      linarith
    have h2 : (z.2 : ℝ) - p.2 = t * u.2 := by
      have := congrArg Prod.snd hzt
      simp [toPlane] at this
      linarith
    have hm : (m : ℝ) = t * g := by
      have hbez' : (g : ℝ) = u.1 * Int.gcdA u.1 u.2 + u.2 * Int.gcdB u.1 u.2 := by
        exact_mod_cast hbez
      simp only [m, Int.cast_add, Int.cast_mul, Int.cast_sub]
      rw [h1, h2, hbez']
      ring
    have hm0 : 0 ≤ m := by
      have : (0 : ℝ) ≤ m := by rw [hm]; positivity
      exact_mod_cast this
    have hmg : m ≤ g := by
      have : (m : ℝ) ≤ g := by rw [hm]; nlinarith
      exact_mod_cast this
    refine ⟨m.toNat, by omega, ?_⟩
    have hw1 : (u.1 : ℝ) = g * w.1 := by
      have := congrArg Prod.fst hgw
      simp at this
      exact_mod_cast this.symm
    have hw2 : (u.2 : ℝ) = g * w.2 := by
      have := congrArg Prod.snd hgw
      simp at this
      exact_mod_cast this.symm
    have hcast : ((m.toNat : ℤ) : ℝ) = m := by
      rw [Int.toNat_of_nonneg hm0]
    simp only [toPlane, Prod.fst_add, Prod.snd_add, Prod.smul_fst, Prod.smul_snd, smul_eq_mul,
      Int.cast_add, Int.cast_mul, hcast, Prod.mk.injEq]
    constructor
    · rw [hm]
      have : (z.1 : ℝ) = p.1 + t * (g * w.1) := by rw [← hw1]; linarith
      rw [this]
      ring
    · rw [hm]
      have : (z.2 : ℝ) = p.2 + t * (g * w.2) := by rw [← hw2]; linarith
      rw [this]
      ring
  · rintro ⟨k, hk, rfl⟩
    refine ⟨⟨_, rfl⟩, (k : ℝ) / g, ⟨by positivity, ?_⟩, ?_⟩
    · rw [div_le_one hgR]
      exact_mod_cast Nat.lt_succ_iff.mp hk
    · rw [hU, smul_smul, div_mul_cancel₀ _ hgR.ne', toPlane_add, toPlane_zsmul]
      norm_cast

theorem primitiveStep_ne_zero {u : ℤ × ℤ} (hu : u ≠ 0) : primitiveStep u ≠ 0 := by
  intro h
  apply hu
  rw [← gcd_smul_primitiveStep u, h, smul_zero]

theorem ncard_latticePoints_inter_segment (p u : ℤ × ℤ) (hu : u ≠ 0) :
    (latticePoints ∩ segment ℝ (toPlane p) (toPlane (p + u))).ncard = Int.gcd u.1 u.2 + 1 := by
  rw [latticePoints_inter_segment p u hu, Set.ncard_image_of_injective, Set.ncard_coe_finset,
    Finset.card_range]
  intro k l hkl
  have hw := primitiveStep_ne_zero hu
  have h : (k : ℤ) • primitiveStep u = (l : ℤ) • primitiveStep u := by
    simpa using toPlane_injective hkl
  exact_mod_cast smul_left_injective ℤ hw h

end Pick
