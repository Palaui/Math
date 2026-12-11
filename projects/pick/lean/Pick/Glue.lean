module

public import Pick.TrianglePick

@[expose] public section

open MeasureTheory

namespace Pick

theorem exists_small_add_smul_mem {S : Set (ℝ × ℝ)} {x : ℝ × ℝ} (hx : x ∈ interior S)
    (D : ℝ × ℝ) : ∃ t : ℝ, 0 < t ∧ t < 1 ∧ x + t • D ∈ S := by
  have hS : S ∈ nhds x := mem_interior_iff_mem_nhds.mp hx
  have hc : Filter.Tendsto (fun t : ℝ => x + t • D) (nhds 0) (nhds x) := by
    have : Continuous (fun t : ℝ => x + t • D) := by fun_prop
    simpa using this.tendsto 0
  have hev : ∀ᶠ t in nhdsWithin (0 : ℝ) (Set.Ioi 0), x + t • D ∈ S :=
    (hc.eventually hS).filter_mono nhdsWithin_le_nhds
  obtain ⟨t, ht, hpos⟩ := (hev.and (Ioo_mem_nhdsGT zero_lt_one)).exists
  exact ⟨t, hpos.1, hpos.2, ht⟩

theorem coord_of_mem_segment {a b c : ℤ × ℤ} (hd : cross (b - a) (c - a) ≠ 0) {y : ℝ × ℝ}
    (hy : y ∈ segment ℝ (toPlane a) (toPlane b)) :
    coordB a b c y = 0 ∧ 0 ≤ coordA a b c y ∧ coordA a b c y ≤ 1 := by
  rw [segment_eq_image'] at hy
  obtain ⟨θ, ⟨h0, h1⟩, rfl⟩ := hy
  have h := coord_of_eq hd θ 0
  rw [zero_smul, add_zero, toPlane_sub] at h
  simp only
  rw [h.1, h.2]
  exact ⟨rfl, h0, h1⟩

theorem coord_of_mem_openSegment {a b c : ℤ × ℤ} (hd : cross (b - a) (c - a) ≠ 0) {y : ℝ × ℝ}
    (hy : y ∈ openSegment ℝ (toPlane a) (toPlane b)) :
    coordB a b c y = 0 ∧ 0 < coordA a b c y ∧ coordA a b c y < 1 := by
  rw [openSegment_eq_image'] at hy
  obtain ⟨θ, ⟨h0, h1⟩, rfl⟩ := hy
  have h := coord_of_eq hd θ 0
  rw [zero_smul, add_zero, toPlane_sub] at h
  simp only
  rw [h.1, h.2]
  exact ⟨rfl, h0, h1⟩

theorem coordB_mul_cross (a b c : ℤ × ℤ) (hd : cross (b - a) (c - a) ≠ 0) (y : ℝ × ℝ) :
    coordB a b c y * cross (b - a) (c - a) =
      ((b.1 : ℝ) - a.1) * (y.2 - a.2) - ((b.2 : ℝ) - a.2) * (y.1 - a.1) := by
  have hD : (cross (b - a) (c - a) : ℝ) ≠ 0 := by exact_mod_cast hd
  rw [coordB, div_mul_cancel₀ _ hD]

theorem openSegment_subset_interior {a b c c' : ℤ × ℤ} (hd : cross (b - a) (c - a) ≠ 0)
    (hd' : cross (b - a) (c' - a) ≠ 0) (hside : cross (b - a) (c - a) * cross (b - a) (c' - a) < 0) :
    openSegment ℝ (toPlane a) (toPlane b) ⊆ interior (triangle a b c ∪ triangle a b c') := by
  intro x hx
  have h := coord_of_mem_openSegment hd hx
  have h' := coord_of_mem_openSegment hd' hx
  have hA := continuous_coordA a b c
  have hB := continuous_coordB a b c
  have hA' := continuous_coordA a b c'
  have hB' := continuous_coordB a b c'
  have hopen : IsOpen {y | 0 < coordA a b c y ∧ coordA a b c y + coordB a b c y < 1 ∧
      0 < coordA a b c' y ∧ coordA a b c' y + coordB a b c' y < 1} :=
    (isOpen_lt continuous_const hA).inter ((isOpen_lt (hA.add hB) continuous_const).inter
      ((isOpen_lt continuous_const hA').inter (isOpen_lt (hA'.add hB') continuous_const)))
  refine interior_maximal ?_ hopen ⟨h.2.1, by linarith [h.1, h.2.2], h'.2.1,
    by linarith [h'.1, h'.2.2]⟩
  rintro y ⟨h1, h2, h3, h4⟩
  by_cases hy : 0 ≤ coordB a b c y
  · exact Or.inl ((mem_triangle_iff hd y).mpr ⟨h1.le, hy, h2.le⟩)
  · right
    have e := coordB_mul_cross a b c hd y
    have e' := coordB_mul_cross a b c' hd' y
    have hpos : 0 < coordB a b c' y := by
      have hside' : ((cross (b - a) (c - a) : ℤ) : ℝ) * (cross (b - a) (c' - a) : ℤ) < 0 := by
        exact_mod_cast hside
      have key : coordB a b c' y * (cross (b - a) (c' - a) : ℝ) * (cross (b - a) (c' - a) : ℝ) =
          coordB a b c y * ((cross (b - a) (c - a) : ℝ) * (cross (b - a) (c' - a) : ℝ)) := by
        rw [e', ← mul_assoc, e]
      have hsq : 0 < (cross (b - a) (c' - a) : ℝ) * (cross (b - a) (c' - a) : ℝ) := by
        have : (cross (b - a) (c' - a) : ℝ) ≠ 0 := by exact_mod_cast hd'
        exact mul_self_pos.mpr this
      have : 0 < coordB a b c' y * ((cross (b - a) (c' - a) : ℝ) * (cross (b - a) (c' - a) : ℝ)) := by
        rw [← mul_assoc, key]
        push Not at hy
        exact mul_pos_of_neg_of_neg hy hside'
      exact pos_of_mul_pos_left this hsq.le
    exact (mem_triangle_iff hd' y).mpr ⟨h3.le, hpos.le, h4.le⟩

theorem vertex_not_mem_interior {U : Set (ℝ × ℝ)} (hU : IsClosed U) {a b c : ℤ × ℤ}
    (hd : cross (b - a) (c - a) ≠ 0)
    (hUT : U ∩ triangle a b c ⊆ segment ℝ (toPlane a) (toPlane b)) :
    toPlane a ∉ interior (U ∪ triangle a b c) := by
  intro ha
  set g : ℝ × ℝ → ℝ × ℝ := fun st =>
    toPlane a + (-st.2) • toPlane (b - a) + st.1 • toPlane (c - a) with hg
  have hgc : Continuous g := by fun_prop
  have hg0 : g 0 = toPlane a := by simp [hg]
  have hev : ∀ᶠ st in nhds (0 : ℝ × ℝ), g st ∈ U ∪ triangle a b c := by
    have := hgc.tendsto 0
    rw [hg0] at this
    exact this.eventually (mem_interior_iff_mem_nhds.mp ha)
  obtain ⟨ε, hε, hball⟩ := Metric.eventually_nhds_iff.mp hev
  set s := min (ε / 2) (1 / 2) with hs
  have hs0 : 0 < s := by positivity
  have hsε : s < ε := by
    have := min_le_left (ε / 2) (1 / 2)
    linarith
  have hs1 : s ≤ 1 / 2 := min_le_right _ _
  have hmemU : ∀ t ∈ Set.Ioo 0 s, g (s, t) ∈ U := by
    rintro t ⟨ht0, hts⟩
    have hin := hball (y := (s, t)) (by
      rw [dist_zero_right, Prod.norm_def, Real.norm_eq_abs, Real.norm_eq_abs,
        abs_of_pos hs0, abs_of_pos ht0]
      exact max_lt hsε (by linarith))
    rcases hin with h | h
    · exact h
    · exfalso
      rw [mem_triangle_iff hd, hg] at h
      have := (coord_of_eq hd (-t) s).1
      simp only at h
      rw [this] at h
      linarith [h.1]
  have hclosed : IsClosed {t : ℝ | g (s, t) ∈ U} :=
    hU.preimage (hgc.comp (Continuous.prodMk continuous_const continuous_id))
  have h0 : (0 : ℝ) ∈ {t : ℝ | g (s, t) ∈ U} := by
    have hsub : closure (Set.Ioo 0 s) ⊆ {t : ℝ | g (s, t) ∈ U} :=
      closure_minimal hmemU hclosed
    apply hsub
    rw [closure_Ioo hs0.ne]
    exact ⟨le_rfl, hs0.le⟩
  have hw : g (s, 0) ∈ U ∩ triangle a b c := by
    refine ⟨h0, ?_⟩
    rw [mem_triangle_iff hd, hg]
    simp only
    rw [(coord_of_eq hd (-0) s).1, (coord_of_eq hd (-0) s).2]
    refine ⟨by norm_num, hs0.le, by linarith⟩
  have hseg := coord_of_mem_segment hd (hUT hw)
  rw [hg] at hseg
  simp only at hseg
  rw [(coord_of_eq hd (-0) s).2] at hseg
  linarith [hseg.1]

theorem interior_inter_triangle_eq_empty {U : Set (ℝ × ℝ)} {a b c : ℤ × ℤ}
    (hd : cross (b - a) (c - a) ≠ 0)
    (hUT : U ∩ triangle a b c ⊆ segment ℝ (toPlane a) (toPlane b)) :
    interior U ∩ triangle a b c = ∅ := by
  rw [Set.eq_empty_iff_forall_notMem]
  rintro x ⟨hxU, hxT⟩
  have hseg := coord_of_mem_segment hd (hUT ⟨interior_subset hxU, hxT⟩)
  obtain ⟨t, ht0, ht1, hmem⟩ := exists_small_add_smul_mem hxU
    ((-coordA a b c x) • toPlane (b - a) + (1 - coordB a b c x) • toPlane (c - a))
  rw [smul_add, smul_smul, smul_smul] at hmem
  have hc := coord_add_smul hd x (t * -coordA a b c x) (t * (1 - coordB a b c x))
  have hyT : x + ((t * -coordA a b c x) • toPlane (b - a) +
      (t * (1 - coordB a b c x)) • toPlane (c - a)) ∈ triangle a b c := by
    rw [mem_triangle_iff hd, hc.1, hc.2, hseg.1]
    refine ⟨by nlinarith [hseg.2.1], by nlinarith, by nlinarith [hseg.2.2]⟩
  have hy := coord_of_mem_segment hd (hUT ⟨hmem, hyT⟩)
  rw [hc.2, hseg.1] at hy
  linarith [hy.1]

theorem triangle_swap_left (a b c : ℤ × ℤ) : triangle a b c = triangle b a c := by
  ext x
  constructor
  · rintro ⟨α, β, hα, hβ, hαβ, rfl⟩
    refine ⟨1 - α - β, β, by linarith, hβ, by linarith, ?_⟩
    simp only [toPlane_sub]
    module
  · rintro ⟨α, β, hα, hβ, hαβ, rfl⟩
    refine ⟨1 - α - β, β, by linarith, hβ, by linarith, ?_⟩
    simp only [toPlane_sub]
    module

theorem cross_swap_left (a b c : ℤ × ℤ) : cross (a - b) (c - b) = -cross (b - a) (c - a) := by
  simp only [cross, Prod.fst_sub, Prod.snd_sub]
  ring

theorem isClosed_unitTriangle : IsClosed unitTriangle :=
  (isClosed_le continuous_const continuous_fst).inter
    ((isClosed_le continuous_const continuous_snd).inter
      (isClosed_le (continuous_fst.add continuous_snd) continuous_const))

theorem isCompact_unitTriangle : IsCompact unitTriangle := by
  apply (isCompact_Icc (a := ((0 : ℝ), (0 : ℝ))) (b := (1, 1))).of_isClosed_subset
    isClosed_unitTriangle
  rintro x ⟨h1, h2, h3⟩
  exact ⟨⟨h1, h2⟩, ⟨by linarith, by linarith⟩⟩

theorem isCompact_triangle (p q r : ℤ × ℤ) : IsCompact (triangle p q r) := by
  rw [triangle_eq_image]
  exact (isCompact_unitTriangle.image
    (LinearMap.continuous_of_finiteDimensional _)).image (continuous_const.add continuous_id)

theorem latticePoints_inter_finite {K : Set (ℝ × ℝ)} (hK : IsCompact K) :
    (latticePoints ∩ K).Finite := by
  obtain ⟨R, hR⟩ := hK.isBounded.subset_closedBall 0
  set N := ⌈R⌉
  apply ((Set.finite_Icc (-N, -N) (N, N)).image toPlane).subset
  rintro x ⟨⟨z, rfl⟩, hz⟩
  have hn := hR hz
  rw [Metric.mem_closedBall, dist_zero_right] at hn
  have h1 : |(z.1 : ℝ)| ≤ R := (norm_fst_le (toPlane z)).trans hn
  have h2 : |(z.2 : ℝ)| ≤ R := (norm_snd_le (toPlane z)).trans hn
  have hN : R ≤ (N : ℝ) := Int.le_ceil R
  rw [abs_le] at h1 h2
  refine ⟨z, ⟨⟨?_, ?_⟩, ⟨?_, ?_⟩⟩, rfl⟩
  · have : (-(N : ℝ)) ≤ z.1 := by linarith
    exact_mod_cast this
  · have : (-(N : ℝ)) ≤ z.2 := by linarith
    exact_mod_cast this
  · have : (z.1 : ℝ) ≤ N := by linarith
    exact_mod_cast this
  · have : (z.2 : ℝ) ≤ N := by linarith
    exact_mod_cast this

theorem volume_segment (a b : ℤ × ℤ) : volume (segment ℝ (toPlane a) (toPlane b)) = 0 := by
  apply measure_mono_null (t := triangle a b a)
  · intro y hy
    rw [segment_eq_image'] at hy
    obtain ⟨θ, ⟨h0, h1⟩, rfl⟩ := hy
    exact ⟨θ, 0, h0, le_rfl, by linarith, by simp [toPlane_sub]⟩
  · rw [volume_triangle]
    simp [cross]

noncomputable def latticeCountOf (R : Set (ℝ × ℝ)) : ℕ := (latticePoints ∩ R).ncard

def PickHolds (R : Set (ℝ × ℝ)) : Prop :=
  (volume R).toReal = interiorCountOf R + (boundaryCountOf R : ℝ) / 2 - 1

theorem boundaryCountOf_eq {R : Set (ℝ × ℝ)} (hR : IsClosed R) (hfin : (latticePoints ∩ R).Finite) :
    (boundaryCountOf R : ℝ) = latticeCountOf R - interiorCountOf R := by
  have hsub : latticePoints ∩ interior R ⊆ latticePoints ∩ R :=
    Set.inter_subset_inter_right _ interior_subset
  have heq : latticePoints ∩ frontier R = (latticePoints ∩ R) \ (latticePoints ∩ interior R) := by
    rw [frontier, hR.closure_eq, Set.inter_sdiff_distrib_left]
  rw [boundaryCountOf, heq, Set.ncard_sdiff hsub (hfin.subset hsub),
    Nat.cast_sub (Set.ncard_le_ncard hsub hfin), latticeCountOf, interiorCountOf]

theorem pickHolds_triangle {a b c : ℤ × ℤ} (hd : cross (b - a) (c - a) ≠ 0) :
    PickHolds (triangle a b c) :=
  pick_triangle hd

theorem pickHolds_union {U : Set (ℝ × ℝ)} (hU : IsClosed U) (hUfin : (latticePoints ∩ U).Finite)
    (hUvol : volume U ≠ ⊤) {a b c c' : ℤ × ℤ} (hd : cross (b - a) (c - a) ≠ 0)
    (hd' : cross (b - a) (c' - a) ≠ 0)
    (hside : cross (b - a) (c - a) * cross (b - a) (c' - a) < 0)
    (hT' : triangle a b c' ⊆ U)
    (hUT : U ∩ triangle a b c = segment ℝ (toPlane a) (toPlane b)) (hPU : PickHolds U) :
    PickHolds (U ∪ triangle a b c) := by
  set T := triangle a b c with hTdef
  set P := toPlane a
  set Q := toPlane b
  have hTc : IsClosed T := isClosed_triangle hd
  have hTcomp : IsCompact T := isCompact_triangle a b c
  have hTfin : (latticePoints ∩ T).Finite := latticePoints_inter_finite hTcomp
  have hTvol : volume T ≠ ⊤ := hTcomp.measure_lt_top.ne
  have hab : a ≠ b := by
    rintro rfl
    simp [cross] at hd
  have hPQ : P ≠ Q := fun h => hab (toPlane_injective h)
  have hsegT : segment ℝ P Q ⊆ T := by
    rw [← hUT]
    exact Set.inter_subset_right
  have hopenT : openSegment ℝ P Q ⊆ T := (openSegment_subset_segment ℝ P Q).trans hsegT
  have hdisjUT : interior U ∩ T = ∅ := interior_inter_triangle_eq_empty hd hUT.le
  have hP : P ∉ interior (U ∪ T) := vertex_not_mem_interior hU hd hUT.le
  have hQ : Q ∉ interior (U ∪ T) := by
    have hd2 : cross (a - b) (c - b) ≠ 0 := by
      rw [cross_swap_left]
      exact neg_ne_zero.mpr hd
    have hUT2 : U ∩ triangle b a c ⊆ segment ℝ (toPlane b) (toPlane a) := by
      rw [← triangle_swap_left, segment_symm, hUT]
    have := vertex_not_mem_interior hU hd2 hUT2
    rwa [← triangle_swap_left] at this
  have hunionfin : (latticePoints ∩ (U ∪ T)).Finite := by
    rw [Set.inter_union_distrib_left]
    exact hUfin.union hTfin
  have heqI : latticePoints ∩ interior (U ∪ T) =
      ((latticePoints ∩ interior U) ∪ (latticePoints ∩ interior T)) ∪
        (latticePoints ∩ openSegment ℝ P Q) := by
    ext x
    constructor
    · rintro ⟨hxL, hx⟩
      by_cases h1 : x ∈ interior U
      · exact Or.inl (Or.inl ⟨hxL, h1⟩)
      by_cases h2 : x ∈ interior T
      · exact Or.inl (Or.inr ⟨hxL, h2⟩)
      have hxU : x ∈ U := by
        by_contra hn
        apply h2
        refine interior_maximal ?_ (isOpen_interior.inter hU.isOpen_compl) ⟨hx, hn⟩
        rintro y ⟨hy, hyU⟩
        rcases interior_subset hy with h | h
        · exact absurd h hyU
        · exact h
      have hxT : x ∈ T := by
        by_contra hn
        apply h1
        refine interior_maximal ?_ (isOpen_interior.inter hTc.isOpen_compl) ⟨hx, hn⟩
        rintro y ⟨hy, hyT⟩
        rcases interior_subset hy with h | h
        · exact h
        · exact absurd h hyT
      have hseg : x ∈ segment ℝ P Q := by
        rw [← hUT]
        exact ⟨hxU, hxT⟩
      refine Or.inr ⟨hxL, mem_openSegment_of_ne_left_right ?_ ?_ hseg⟩
      · rintro rfl
        exact hP hx
      · rintro rfl
        exact hQ hx
    · rintro ((⟨hL, h⟩ | ⟨hL, h⟩) | ⟨hL, h⟩)
      · exact ⟨hL, interior_mono Set.subset_union_left h⟩
      · exact ⟨hL, interior_mono Set.subset_union_right h⟩
      · refine ⟨hL, interior_mono ?_ (openSegment_subset_interior hd hd' hside h)⟩
        exact Set.union_subset Set.subset_union_right (hT'.trans Set.subset_union_left)
  have hd1 : Disjoint (latticePoints ∩ interior U) (latticePoints ∩ interior T) := by
    rw [Set.disjoint_left]
    rintro x ⟨_, hxU⟩ ⟨_, hxT⟩
    have : x ∈ interior U ∩ T := ⟨hxU, interior_subset hxT⟩
    rw [hdisjUT] at this
    exact this
  have hd2 : Disjoint ((latticePoints ∩ interior U) ∪ (latticePoints ∩ interior T))
      (latticePoints ∩ openSegment ℝ P Q) := by
    rw [Set.disjoint_left]
    rintro x (⟨_, hxU⟩ | ⟨_, hxT⟩) ⟨_, hxS⟩
    · have : x ∈ interior U ∩ T := ⟨hxU, hopenT hxS⟩
      rw [hdisjUT] at this
      exact this
    · have h1 := (mem_interior_triangle_iff hd x).mp hxT
      have h2 := coord_of_mem_openSegment hd hxS
      linarith [h1.2.1, h2.1]
  have hfinI : ∀ X ⊆ U ∪ T, (latticePoints ∩ X).Finite := fun X hX =>
    hunionfin.subset (Set.inter_subset_inter_right _ hX)
  have hfU : (latticePoints ∩ interior U).Finite :=
    hfinI _ (interior_subset.trans Set.subset_union_left)
  have hfT : (latticePoints ∩ interior T).Finite :=
    hfinI _ (interior_subset.trans Set.subset_union_right)
  have hfS : (latticePoints ∩ openSegment ℝ P Q).Finite :=
    hfinI _ (hopenT.trans Set.subset_union_right)
  have hIcount : interiorCountOf (U ∪ T) = interiorCountOf U + interiorCountOf T +
      (latticePoints ∩ openSegment ℝ P Q).ncard := by
    rw [interiorCountOf, heqI, Set.ncard_union_eq hd2 (hfU.union hfT) hfS,
      Set.ncard_union_eq hd1 hfU hfT]
    rfl
  have hsegL : latticePoints ∩ segment ℝ P Q =
      insert P (insert Q (latticePoints ∩ openSegment ℝ P Q)) := by
    have hPL : P ∈ latticePoints := Set.mem_range_self a
    have hQL : Q ∈ latticePoints := Set.mem_range_self b
    rw [← insert_endpoints_openSegment, Set.inter_insert_of_mem hPL, Set.inter_insert_of_mem hQL]
  have hPnot : P ∉ insert Q (latticePoints ∩ openSegment ℝ P Q) := by
    rintro (h | ⟨_, h⟩)
    · exact hPQ h
    · exact hPQ ((left_mem_openSegment_iff).mp h)
  have hQnot : Q ∉ latticePoints ∩ openSegment ℝ P Q := by
    rintro ⟨_, h⟩
    exact hPQ ((right_mem_openSegment_iff).mp h)
  have hsegcount : (latticePoints ∩ segment ℝ P Q).ncard =
      (latticePoints ∩ openSegment ℝ P Q).ncard + 2 := by
    rw [hsegL, Set.ncard_insert_of_notMem hPnot (hfS.insert Q),
      Set.ncard_insert_of_notMem hQnot hfS]
  have hNcount : latticeCountOf (U ∪ T) + (latticePoints ∩ openSegment ℝ P Q).ncard + 2 =
      latticeCountOf U + latticeCountOf T := by
    have h := Set.ncard_union_add_ncard_inter (latticePoints ∩ U) (latticePoints ∩ T) hUfin hTfin
    rw [← Set.inter_union_distrib_left, ← Set.inter_inter_distrib_left, hUT, hsegcount] at h
    unfold latticeCountOf
    omega
  have hvol : (volume (U ∪ T)).toReal = (volume U).toReal + (volume T).toReal := by
    have h := measure_union_add_inter U hTc.measurableSet (μ := volume)
    rw [hUT, volume_segment, add_zero] at h
    rw [h, ENNReal.toReal_add hUvol hTvol]
  have hBU := boundaryCountOf_eq hU hUfin
  have hBT := boundaryCountOf_eq hTc hTfin
  have hBUT := boundaryCountOf_eq (hU.union hTc) hunionfin
  have hPT : PickHolds T := pickHolds_triangle hd
  unfold PickHolds at hPU hPT ⊢
  rw [hvol, hPU, hPT, hBU, hBT, hBUT, hIcount]
  have hN : (latticeCountOf (U ∪ T) : ℝ) + (latticePoints ∩ openSegment ℝ P Q).ncard + 2 =
      latticeCountOf U + latticeCountOf T := by
    exact_mod_cast hNcount
  push_cast
  linarith

end Pick
