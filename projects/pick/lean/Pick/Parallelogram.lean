module

public import Pick.Triangle
public import Mathlib.LinearAlgebra.FreeModule.Finite.CardQuotient

@[expose] public section

namespace Pick

theorem cross_sub_left (a b v : ℤ × ℤ) : cross (a - b) v = cross a v - cross b v := by
  simp only [cross, Prod.fst_sub, Prod.snd_sub]
  ring

theorem cross_sub_right (u a b : ℤ × ℤ) : cross u (a - b) = cross u a - cross u b := by
  simp only [cross, Prod.fst_sub, Prod.snd_sub]
  ring

theorem cross_add_left (a b v : ℤ × ℤ) : cross (a + b) v = cross a v + cross b v := by
  simp only [cross, Prod.fst_add, Prod.snd_add]
  ring

theorem cross_add_right (u a b : ℤ × ℤ) : cross u (a + b) = cross u a + cross u b := by
  simp only [cross, Prod.fst_add, Prod.snd_add]
  ring

theorem cross_smul_left (k : ℤ) (a v : ℤ × ℤ) : cross (k • a) v = k * cross a v := by
  simp only [cross, Prod.smul_fst, Prod.smul_snd, smul_eq_mul]
  ring

theorem cross_smul_right (k : ℤ) (u a : ℤ × ℤ) : cross u (k • a) = k * cross u a := by
  simp only [cross, Prod.smul_fst, Prod.smul_snd, smul_eq_mul]
  ring

theorem cross_self (u : ℤ × ℤ) : cross u u = 0 := by
  simp only [cross]
  ring

theorem cross_swap (u v : ℤ × ℤ) : cross v u = -cross u v := by
  simp only [cross]
  ring

theorem cross_mul_eq (u v w : ℤ × ℤ) :
    cross u v • w = cross w v • u + cross u w • v := by
  ext <;> simp only [cross, Prod.smul_fst, Prod.smul_snd, Prod.fst_add, Prod.snd_add, smul_eq_mul] <;>
    ring

theorem eq_of_cross_eq {u v : ℤ × ℤ} (hd : cross u v ≠ 0) {w w' : ℤ × ℤ}
    (h1 : cross w v = cross w' v) (h2 : cross u w = cross u w') : w = w' := by
  have h := cross_mul_eq u v w
  rw [h1, h2, ← cross_mul_eq u v w'] at h
  exact smul_right_injective _ hd h

def sublattice (u v : ℤ × ℤ) : Submodule ℤ (ℤ × ℤ) := Submodule.span ℤ (Set.range ![u, v])

theorem mem_sublattice {u v w : ℤ × ℤ} : w ∈ sublattice u v ↔ ∃ s t : ℤ, s • u + t • v = w := by
  rw [sublattice, Submodule.mem_span_range_iff_exists_fun]
  constructor
  · rintro ⟨c, hc⟩
    exact ⟨c 0, c 1, by simpa [Fin.sum_univ_two] using hc⟩
  · rintro ⟨s, t, h⟩
    exact ⟨![s, t], by simpa [Fin.sum_univ_two] using h⟩

theorem linearIndependent_pair {u v : ℤ × ℤ} (hd : cross u v ≠ 0) :
    LinearIndependent ℤ ![u, v] := by
  rw [LinearIndependent.pair_iff]
  intro s t h
  have h1 := cross_mul_eq u v (s • u + t • v)
  rw [h] at h1
  have hA : cross (s • u + t • v) v = s * cross u v := by
    rw [cross_add_left, cross_smul_left, cross_smul_left, cross_self]
    ring
  have hB : cross u (s • u + t • v) = t * cross u v := by
    rw [cross_add_right, cross_smul_right, cross_smul_right, cross_self]
    ring
  rw [h] at hA hB
  have hA0 : s * cross u v = 0 := by rw [← hA]; simp [cross]
  have hB0 : t * cross u v = 0 := by rw [← hB]; simp [cross]
  exact ⟨(mul_eq_zero.mp hA0).resolve_right hd, (mul_eq_zero.mp hB0).resolve_right hd⟩

theorem card_quotient_sublattice {u v : ℤ × ℤ} (hd : cross u v ≠ 0) :
    Nat.card ((ℤ × ℤ) ⧸ sublattice u v) = (cross u v).natAbs := by
  unfold sublattice
  rw [← Submodule.natAbs_det_basis_change (Module.Basis.finTwoProd ℤ) _
    (Module.Basis.span (linearIndependent_pair hd))]
  congr 1
  rw [Module.Basis.det_apply, Matrix.det_fin_two]
  simp only [Module.Basis.toMatrix_apply, Function.comp_apply, Module.Basis.span_apply,
    Module.Basis.coe_finTwoProd_repr]
  simp only [cross, Matrix.cons_val_zero, Matrix.cons_val_one]
  ring

def halfOpenCell (u v : ℤ × ℤ) : Set (ℤ × ℤ) :=
  {w | 0 ≤ cross w v ∧ cross w v < cross u v ∧ 0 ≤ cross u w ∧ cross u w < cross u v}

theorem eq_zero_of_mul_lt {x y s d : ℤ} (hx : 0 ≤ x) (hxd : x < d) (hy : 0 ≤ y) (hyd : y < d)
    (h : x - y = s * d) : s = 0 := by
  rcases lt_trichotomy s 0 with hs | hs | hs
  · nlinarith
  · exact hs
  · nlinarith

theorem cross_cell_left (u v : ℤ × ℤ) (s t : ℤ) :
    cross (s • u + t • v) v = s * cross u v := by
  rw [cross_add_left, cross_smul_left, cross_smul_left, cross_self]
  ring

theorem cross_cell_right (u v : ℤ × ℤ) (s t : ℤ) :
    cross u (s • u + t • v) = t * cross u v := by
  rw [cross_add_right, cross_smul_right, cross_smul_right, cross_self]
  ring

theorem ncard_halfOpenCell {u v : ℤ × ℤ} (hd : 0 < cross u v) :
    (halfOpenCell u v).ncard = (cross u v).natAbs := by
  rw [← card_quotient_sublattice hd.ne', ← Nat.card_coe_set_eq]
  apply Nat.card_congr
  refine Equiv.ofBijective (fun w => Submodule.Quotient.mk w.1) ⟨?_, ?_⟩
  · rintro ⟨a, ha⟩ ⟨b, hb⟩ hab
    simp only [Submodule.Quotient.eq] at hab
    obtain ⟨s, t, hst⟩ := mem_sublattice.mp hab
    have h1 : cross a v - cross b v = s * cross u v := by
      rw [← cross_sub_left, ← hst, cross_cell_left]
    have h2 : cross u a - cross u b = t * cross u v := by
      rw [← cross_sub_right, ← hst, cross_cell_right]
    have hs := eq_zero_of_mul_lt ha.1 ha.2.1 hb.1 hb.2.1 h1
    have ht := eq_zero_of_mul_lt ha.2.2.1 ha.2.2.2 hb.2.2.1 hb.2.2.2 h2
    rw [hs, zero_mul, sub_eq_zero] at h1
    rw [ht, zero_mul, sub_eq_zero] at h2
    exact Subtype.ext (eq_of_cross_eq hd.ne' h1 h2)
  · intro q
    obtain ⟨w, rfl⟩ := Submodule.Quotient.mk_surjective _ q
    set d := cross u v
    set k := cross w v / d
    set l := cross u w / d
    have hA : cross (w - (k • u + l • v)) v = cross w v % d := by
      rw [cross_sub_left, cross_cell_left, Int.emod_def]
      ring
    have hB : cross u (w - (k • u + l • v)) = cross u w % d := by
      rw [cross_sub_right, cross_cell_right, Int.emod_def]
      ring
    refine ⟨⟨w - (k • u + l • v), ?_⟩, ?_⟩
    · simp only [halfOpenCell, Set.mem_ofPred_eq, hA, hB]
      exact ⟨Int.emod_nonneg _ hd.ne', Int.emod_lt_of_pos _ hd, Int.emod_nonneg _ hd.ne',
        Int.emod_lt_of_pos _ hd⟩
    · simp only [Submodule.Quotient.eq]
      exact mem_sublattice.mpr ⟨-k, -l, by rw [neg_smul, neg_smul]; abel⟩

def closedCell (u v : ℤ × ℤ) : Set (ℤ × ℤ) :=
  {w | 0 ≤ cross w v ∧ 0 ≤ cross u w ∧ cross w v + cross u w ≤ cross u v}

def openCell (u v : ℤ × ℤ) : Set (ℤ × ℤ) :=
  {w | 0 < cross w v ∧ 0 < cross u w ∧ cross w v + cross u w < cross u v}

theorem cellCoordinates_injective {u v : ℤ × ℤ} (hd : cross u v ≠ 0) :
    Function.Injective (fun w => (cross w v, cross u w)) := by
  intro w w' h
  simp only [Prod.mk.injEq] at h
  exact eq_of_cross_eq hd h.1 h.2

theorem closedCell_finite {u v : ℤ × ℤ} (hd : cross u v ≠ 0) : (closedCell u v).Finite := by
  apply ((Set.finite_Icc ((0 : ℤ), (0 : ℤ)) (cross u v, cross u v)).preimage
    (cellCoordinates_injective hd).injOn).subset
  rintro w ⟨h1, h2, h3⟩
  simp only [Set.mem_preimage, Set.mem_Icc, Prod.mk_le_mk]
  exact ⟨⟨h1, h2⟩, by omega, by omega⟩

theorem openCell_subset_closedCell (u v : ℤ × ℤ) : openCell u v ⊆ closedCell u v := by
  rintro w ⟨h1, h2, h3⟩
  exact ⟨h1.le, h2.le, h3.le⟩

theorem cross_reflect_left (u v w : ℤ × ℤ) : cross (u + v - w) v = cross u v - cross w v := by
  rw [cross_sub_left, cross_add_left, cross_self]
  ring

theorem cross_reflect_right (u v w : ℤ × ℤ) : cross u (u + v - w) = cross u v - cross u w := by
  rw [cross_sub_right, cross_add_right, cross_self]
  ring

theorem halfOpenCell_eq {u v : ℤ × ℤ} (hd : 0 < cross u v) :
    halfOpenCell u v = (closedCell u v \ {u, v}) ∪ (fun w => u + v - w) '' openCell u v := by
  have huA : cross u v = cross u v := rfl
  ext w
  simp only [halfOpenCell, closedCell, openCell, Set.mem_union, Set.mem_sdiff, Set.mem_ofPred_eq,
    Set.mem_insert_iff, Set.mem_singleton_iff, Set.mem_image]
  constructor
  · rintro ⟨h1, h2, h3, h4⟩
    by_cases hs : cross w v + cross u w ≤ cross u v
    · refine Or.inl ⟨⟨h1, h3, hs⟩, ?_⟩
      rintro (rfl | rfl)
      · omega
      · omega
    · refine Or.inr ⟨u + v - w, ?_, by abel⟩
      rw [cross_reflect_left, cross_reflect_right]
      omega
  · rintro (⟨⟨h1, h2, h3⟩, hne⟩ | ⟨x, ⟨h1, h2, h3⟩, rfl⟩)
    · refine ⟨h1, ?_, h2, ?_⟩
      · by_contra hA
        apply hne
        left
        apply eq_of_cross_eq hd.ne' <;> (try rw [cross_self]) <;> omega
      · by_contra hB
        apply hne
        right
        apply eq_of_cross_eq hd.ne' <;> (try rw [cross_self]) <;> omega
    · rw [cross_reflect_left, cross_reflect_right]
      omega

theorem ncard_cells {u v : ℤ × ℤ} (hd : 0 < cross u v) :
    (closedCell u v).ncard + (openCell u v).ncard = (cross u v).natAbs + 2 := by
  have hfin := closedCell_finite hd.ne'
  have huv : u ≠ v := by
    rintro rfl
    simp [cross_self] at hd
  have hu : u ∈ closedCell u v := by
    simp only [closedCell, Set.mem_ofPred_eq, cross_self]
    omega
  have hv : v ∈ closedCell u v := by
    simp only [closedCell, Set.mem_ofPred_eq, cross_self]
    omega
  have hpair : ({u, v} : Set (ℤ × ℤ)) ⊆ closedCell u v := Set.insert_subset hu (by simpa using hv)
  have hdisj : Disjoint (closedCell u v \ {u, v}) ((fun w => u + v - w) '' openCell u v) := by
    rw [Set.disjoint_left]
    rintro w ⟨⟨_, _, h3⟩, _⟩ ⟨x, ⟨h1, h2, h3'⟩, rfl⟩
    rw [cross_reflect_left, cross_reflect_right] at h3
    omega
  have hinj : Function.Injective (fun w : ℤ × ℤ => u + v - w) := by
    intro a b h
    simpa using h
  have hcell := ncard_halfOpenCell hd
  rw [halfOpenCell_eq hd, Set.ncard_union_eq hdisj hfin.sdiff ((hfin.subset
    (openCell_subset_closedCell u v)).image _), Set.ncard_sdiff hpair, Set.ncard_pair huv,
    Set.ncard_image_of_injective _ hinj] at hcell
  have h2 : 2 ≤ (closedCell u v).ncard := by
    rw [← Set.ncard_pair huv]
    exact Set.ncard_le_ncard hpair hfin
  omega

end Pick
