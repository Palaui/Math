# Pick's theorem in the plane

The statement, its definitions, and a complete proof: Pick's formula for one lattice triangle, then for triangles glued along their edges, then for every lattice polygon. Every step but the last is also proved in Lean.

## Definitions

**Definition 1 (lattice point).** A *lattice point* is a point of $\mathbb{Z}^2$.

*In plain words.* Draw a square grid on the plane. The lattice points are the crossings of the grid lines: the points whose two coordinates are whole numbers, such as $(2, -1)$ or $(0, 0)$.

*In Lean.* Lattice points are pairs of integers, `ℤ × ℤ`, and `toPlane` places each one in the real plane `ℝ × ℝ`; `latticePoints` is the set of those images.

Lean: [`Pick.toPlane`](../lean/Pick/Basic.lean), [`Pick.latticePoints`](../lean/Pick/Basic.lean).

**Definition 2 (lattice polygon).** A *lattice polygon* is a simple polygon (its boundary is a closed polygonal curve that doesn't cross or touch itself) whose vertices are lattice points. "Polygon" means the closed region: the boundary together with the bounded region it encloses.

*In plain words.* Join some grid points with straight segments, one after another, and come back to the start without ever crossing your own path. The shape you have fenced in, fence included, is a lattice polygon.

*In Lean.* Mathlib has no simple polygons, so the definition spells one out:
- the vertices are `vertex : Fin n → ℤ × ℤ` with $n \ge 3$; edge $i$ is the segment from `vertex i` to the next vertex, `vertex (finRotate n i)`;
- `IsSimpleClosed`: the vertices are distinct, and two different edges meet only at the vertex they share when they are consecutive, and nowhere otherwise;
- the polygon itself is a set `region` that is compact, equal to the closure of its interior, and whose frontier is exactly the union of the edges. By the Jordan curve theorem that set exists and is unique: the closure of the bounded region the curve encloses. The definition asks for it rather than building it, so the statement needs no Jordan curve theorem.

Lean: [`Pick.IsSimpleClosed`](../lean/Pick/Basic.lean), [`Pick.LatticePolygon`](../lean/Pick/Basic.lean).

**Definition 3 ($I$, $B$, $A$).** For a lattice polygon $P$:
- $I(P)$ is the number of lattice points in the interior of $P$;
- $B(P)$ is the number of lattice points on the boundary of $P$, vertices included;
- $A(P)$ is the area of $P$.

*In plain words.* Three numbers describe the polygon: how many grid points lie strictly inside it, how many lie on its fence, and how much surface it covers.

*In Lean.* The interior and the boundary are the topological `interior` and `frontier` of the region, and the area is its Lebesgue measure `volume`.

Lean: [`Pick.LatticePolygon.interiorCount`](../lean/Pick/Basic.lean), [`Pick.LatticePolygon.boundaryCount`](../lean/Pick/Basic.lean), [`Pick.LatticePolygon.area`](../lean/Pick/Basic.lean).

**Definition 4 (lattice triangle).** For lattice points $p$, $q$, $r$, let
$$T(p, q, r) = \{\, p + a(q - p) + b(r - p) : a, b \ge 0,\ a + b \le 1 \,\}, \qquad d = \det(q - p,\ r - p),$$
where $\det(u, v) = u_1 v_2 - u_2 v_1$. When $d \ne 0$, the points are not on one line and $T(p, q, r)$ is the filled triangle with vertices $p$, $q$, $r$: a *lattice triangle*.

*In plain words.* A triangle with its corners on grid points. The number $d$ is a whole number computed from the corners; it is zero exactly when the three corners lie on one line, and the triangle collapses.

*In Lean.* `cross u v` is the determinant $\det(u, v)$, an integer.

Lean: [`Pick.cross`](../lean/Pick/Triangle.lean), [`Pick.triangle`](../lean/Pick/Triangle.lean).

## Statement

**Theorem 5 (Pick, 1899).** For every lattice polygon $P$,
$A(P) = I(P) + \frac{B(P)}{2} - 1.$

*In plain words.* To find the area of a polygon drawn on a grid, you don't need to measure anything: count the grid points inside, add half the grid points on the fence, and subtract one.

*In Lean.* The statement for every lattice polygon is the proposition `PickTheorem`. Lean proves it for every polygon that is given as triangles glued one at a time ([Theorem 14](#theorem-14)); that every polygon can be given so ([Lemma 15](#lemma-15)) is proved on this page only, since it needs the two ears theorem, and with it the Jordan curve theorem, which Mathlib does not have yet.

Lean: [`Pick.PickTheorem`](../lean/Pick/Basic.lean).

## Proof

The proof has four steps. The area of a lattice triangle is $\lvert d \rvert / 2$ (Lemma 6). The lattice points of a parallelogram are counted with $d$ (Lemmas 7 to 9), which gives Pick's formula for a triangle (Proposition 10). Gluing a triangle along an edge keeps the formula true (Lemma 12), so it holds for triangles glued one by one (Theorem 14). Finally, every lattice polygon can be built that way (Lemma 15).

### Step 1: the area of a lattice triangle

**Lemma 6 (area of a lattice triangle).** A lattice triangle $T(p, q, r)$ has area $\frac{\lvert d \rvert}{2}$.

*Proof.* Let $u = q - p$ and $v = r - p$, and let $M$ be the linear map $(a, b) \mapsto a u + b v$, whose determinant is $d$. Then $T(p, q, r) = p + M(\Delta)$, where $\Delta = \{(a, b) : a, b \ge 0,\ a + b \le 1\}$ is the triangle with vertices $(0, 0)$, $(1, 0)$, $(0, 1)$, of area $\frac12$. A linear map multiplies areas by the absolute value of its determinant, and a translation keeps them, so the area is $\frac{\lvert d \rvert}{2}$. $\square$

*In plain words.* Every lattice triangle is a stretched and slanted copy of the simplest one, half of a unit square. Stretching a shape multiplies its area by a fixed factor, and that factor is $\lvert d \rvert$.

*In Lean.* The area of $\Delta$ is computed as an integral; the stretching rule is Mathlib's `addHaar_image_linearMap`.

Lean: [`Pick.volume_unitTriangle`](../lean/Pick/Triangle.lean), [`Pick.volume_triangle`](../lean/Pick/Triangle.lean).

### Step 2: lattice points in a parallelogram

In this step $u, v \in \mathbb{Z}^2$ with $d = \det(u, v) \ne 0$, and $L = \mathbb{Z} u + \mathbb{Z} v$ is the set of integer combinations of $u$ and $v$.

**Lemma 7 (index of a sublattice).** $L$ has index $\lvert d \rvert$ in $\mathbb{Z}^2$: the quotient $\mathbb{Z}^2 / L$ has exactly $\lvert d \rvert$ elements.

*Proof.* Let $M$ be the integer matrix with columns $u$ and $v$, so that $L = M \mathbb{Z}^2$. By the Smith normal form there are integer matrices $U$ and $V$ of determinant $\pm 1$ with $U M V = \operatorname{diag}(e_1, e_2)$ for positive integers $e_1$, $e_2$. Since $V \mathbb{Z}^2 = \mathbb{Z}^2$, the bijection $U$ of $\mathbb{Z}^2$ sends $L$ onto $e_1 \mathbb{Z} \times e_2 \mathbb{Z}$. So $\mathbb{Z}^2 / L$ has as many elements as $\mathbb{Z}/e_1 \times \mathbb{Z}/e_2$, that is $e_1 e_2 = \lvert \det(U M V) \rvert = \lvert d \rvert$. $\square$

*In plain words.* The points you can reach from the origin by whole steps along $u$ and $v$ form a coarser grid inside the grid. The grid points then fall into $\lvert d \rvert$ families: two points are in the same family when one is reached from the other by such steps. For $u = (2, 0)$ and $v = (0, 1)$, $d = 2$, and the two families are the points with even and with odd first coordinate.

*In Lean.* Mathlib gives the index of a sublattice as the absolute value of the determinant of a change of basis (`Submodule.natAbs_det_basis_change`).

Lean: [`Pick.sublattice`](../lean/Pick/Parallelogram.lean), [`Pick.card_quotient_sublattice`](../lean/Pick/Parallelogram.lean).

**Lemma 8 (half-open parallelogram).** The half-open parallelogram $\Pi = \{\, a u + b v : 0 \le a, b < 1 \,\}$ contains exactly $\lvert d \rvert$ lattice points, one in each class of $\mathbb{Z}^2 / L$.

*Proof.* Since $d \ne 0$, every $w \in \mathbb{Z}^2$ is $a u + b v$ for unique real $a$, $b$. The point
$$w - \lfloor a \rfloor u - \lfloor b \rfloor v = \{a\} u + \{b\} v$$
is a lattice point of $\Pi$ in the class of $w$. If two lattice points $a u + b v$ and $a' u + b' v$ of $\Pi$ are in the same class, their difference $(a - a') u + (b - b') v$ is in $L$, so $a - a'$ and $b - b'$ are integers; both lie strictly between $-1$ and $1$, so they are $0$ and the points are equal. So $\Pi$ meets each class exactly once, and Lemma 7 counts the classes. $\square$

*In plain words.* Copies of the parallelogram, shifted along the coarse grid, tile the plane without gaps or overlaps. Every grid point lands in exactly one copy, and inside its own copy it sits at the same place as one grid point of the original. So the original holds exactly one representative of each family.

*In Lean.* The coefficients are written with determinants, $a = \det(w, v)/d$ and $b = \det(u, w)/d$, so for $d > 0$ the lattice points of $\Pi$ are the $w$ with $0 \le \det(w, v) < d$ and $0 \le \det(u, w) < d$, and everything stays in the integers.

Lean: [`Pick.halfOpenCell`](../lean/Pick/Parallelogram.lean), [`Pick.ncard_halfOpenCell`](../lean/Pick/Parallelogram.lean).

**Lemma 9 (triangle and its open part).** Let $T = \{\, a u + b v : a, b \ge 0,\ a + b \le 1 \,\}$ be the closed triangle with vertices $0$, $u$, $v$, and $T^\circ = \{\, a u + b v : a, b > 0,\ a + b < 1 \,\}$ its open part. Then
$$\#(T \cap \mathbb{Z}^2) + \#(T^\circ \cap \mathbb{Z}^2) = \lvert d \rvert + 2.$$

*Proof.* Swapping $u$ and $v$ changes neither $T$, $T^\circ$ nor $\lvert d \rvert$, so assume $d > 0$. Split the lattice points $a u + b v$ of $\Pi$ by the sign of $a + b - 1$.
- Those with $a + b \le 1$ are the lattice points of $T$ other than $u$ (where $a = 1$) and $v$ (where $b = 1$).
- The map $x \mapsto u + v - x$ sends $a u + b v$ to $(1 - a) u + (1 - b) v$ and lattice points to lattice points. It sends the points of $\Pi$ with $a + b > 1$ onto $T^\circ$: if $0 \le a, b < 1$ and $a + b > 1$, then $1 - a, 1 - b > 0$ and $(1 - a) + (1 - b) < 1$, and conversely.

So $\#(\Pi \cap \mathbb{Z}^2) = \#(T \cap \mathbb{Z}^2) - 2 + \#(T^\circ \cap \mathbb{Z}^2)$, and Lemma 8 gives $\lvert d \rvert$ on the left. $\square$

*In plain words.* Cut the parallelogram along its diagonal. One half is the triangle. The other half, turned around its centre, lands exactly on the inside of the triangle. So the parallelogram's points are the triangle's points, minus two corners that belong to the next copy, plus the triangle's inside points once more.

*In Lean.* `closedCell` and `openCell` are $T$ and $T^\circ$, again written with determinants; `halfOpenCell_eq` is the splitting of $\Pi$.

Lean: [`Pick.closedCell`](../lean/Pick/Parallelogram.lean), [`Pick.openCell`](../lean/Pick/Parallelogram.lean), [`Pick.halfOpenCell_eq`](../lean/Pick/Parallelogram.lean), [`Pick.ncard_cells`](../lean/Pick/Parallelogram.lean).

### Step 3: Pick's formula for a triangle

**Proposition 10 (Pick for a triangle).** Every lattice triangle satisfies Pick's formula: $A = I + \frac{B}{2} - 1$, where $I$ and $B$ count the lattice points in its interior and on its boundary.

*Proof.* Translating by $-p$ keeps lattice points, areas and the formula, so take the vertices $0$, $u = q - p$, $v = r - p$. The interior of $T$ is $T^\circ$ and its boundary is $T \setminus T^\circ$, so $I = \#(T^\circ \cap \mathbb{Z}^2)$ and $B = \#(T \cap \mathbb{Z}^2) - I$. Lemma 9 gives $\#(T \cap \mathbb{Z}^2) + I = \lvert d \rvert + 2$, that is $B + 2I = \lvert d \rvert + 2$. By Lemma 6,
$$A = \frac{\lvert d \rvert}{2} = \frac{B + 2I - 2}{2} = I + \frac{B}{2} - 1. \qquad \square$$

*In plain words.* For a single triangle, both sides of the formula come down to the number $d$. The area is half of $\lvert d \rvert$. And the parallelogram on two edges holds $\lvert d \rvert$ grid points, which, once its second half is folded onto the triangle, are the triangle's points with the inside ones counted twice and two corners left out: $2I + B - 2 = \lvert d \rvert$.

*In Lean.* `interiorCountOf` and `boundaryCountOf` count lattice points in the interior and the frontier of any set; `mem_interior_triangle_iff` shows that the interior of the triangle is $T^\circ$.

Lean: [`Pick.interiorCountOf`](../lean/Pick/TrianglePick.lean), [`Pick.boundaryCountOf`](../lean/Pick/TrianglePick.lean), [`Pick.mem_interior_triangle_iff`](../lean/Pick/TrianglePick.lean), [`Pick.pick_triangle`](../lean/Pick/TrianglePick.lean).

**Corollary 11 (primitive triangles).** A *primitive* lattice triangle, one whose only lattice points are its three vertices, has area $\frac12$.

*Proof.* It has $I = 0$ and $B = 3$, so by Proposition 10 its area is $0 + \frac32 - 1 = \frac12$. $\square$

*In plain words.* The smallest triangles you can draw on a grid, with no grid point but their corners, all have the same area, half a square, however thin and slanted they are.

*In Lean.* The Lean proof is direct: the parallelogram on two edges of a primitive triangle holds no lattice point but its corners, so $u$ and $v$ generate the whole lattice and $\lvert d \rvert = 1$ (`abs_cross_eq_one`).

Lean: [`Pick.IsPrimitive`](../lean/Pick/Triangle.lean), [`Pick.abs_cross_eq_one`](../lean/Pick/Triangle.lean), [`Pick.area_primitive_triangle`](../lean/Pick/Triangle.lean).

### Step 4: gluing triangles

From here on, a closed set $R$ with finitely many lattice points and finite area *satisfies Pick's formula* when $A(R) = I(R) + \frac{B(R)}{2} - 1$, with $I$ and $B$ counting the lattice points in its interior and on its boundary.

**Lemma 12 (gluing).** Let $U$ be a closed set with finitely many lattice points and finite area that satisfies Pick's formula, and $T = T(a, b, c)$ a lattice triangle with $U \cap T = [a, b]$. Assume $U$ contains a lattice triangle $T(a, b, c')$ with $c'$ on the other side of the line $ab$ from $c$. Then $U \cup T$ satisfies Pick's formula.

*Proof.* Let $k$ be the number of lattice points on $[a, b]$.

*Area.* $U \cap T$ is a segment, of area $0$, so $A(U \cup T) = A(U) + A(T)$.

*Interior.* A point of the open edge $(a, b)$ is interior to $U \cup T$: near it, $T$ covers one side of the line $ab$ and $T(a, b, c') \subseteq U$ the other. The vertex $a$ is not: the points $a + s(c - a) - t(b - a)$ with small $s, t > 0$ are near $a$ and outside $T$, so if they were in $U \cup T$ they would be in $U$, and so would their limits $a + s(c - a)$ as $t \to 0$, since $U$ is closed; but those are points of $T$ off $[a, b]$. The same holds for $b$. No point of $T$ is interior to $U$, and no point of $U$ is interior to $T$, since near it there would be points of both outside $[a, b]$. Finally, a point interior to $U \cup T$ but to neither $U$ nor $T$ lies in both, since $U$ and $T$ are closed, so it is on $[a, b]$. Hence
$$I(U \cup T) = I(U) + I(T) + (k - 2).$$

*Boundary.* $U \cup T$ has $N(U) + N(T) - k$ lattice points, where $N$ counts all of them, and $B = N - I$ for each of the three sets, so
$$B(U \cup T) = B(U) + B(T) - 2k + 2.$$

Adding up, with Pick's formula for $U$ and for $T$ (Proposition 10):
$$I(U \cup T) + \frac{B(U \cup T)}{2} - 1 = \Big(I(U) + \frac{B(U)}{2} - 1\Big) + \Big(I(T) + \frac{B(T)}{2} - 1\Big) = A(U) + A(T) = A(U \cup T). \qquad \square$$

*In plain words.* Glue a new triangle onto a shape along one shared edge. The areas simply add. The grid points on the shared edge used to be on both fences; now the ones strictly between the two ends are inside, and the two ends stay on the fence. The bookkeeping balances exactly. A point that moves from the fence to the inside counted a half on each of the two fences, and now counts one. The two ends counted a half twice, and now count a half once: that lost $1$ is the $-1$ of the second shape's formula.

*In Lean.* `PickHolds R` is the formula for a set $R$; `latticeCountOf` is $N$. The three facts about the interior are `openSegment_subset_interior`, `vertex_not_mem_interior` and `interior_inter_triangle_eq_empty`.

Lean: [`Pick.PickHolds`](../lean/Pick/Glue.lean), [`Pick.openSegment_subset_interior`](../lean/Pick/Glue.lean), [`Pick.vertex_not_mem_interior`](../lean/Pick/Glue.lean), [`Pick.interior_inter_triangle_eq_empty`](../lean/Pick/Glue.lean), [`Pick.pickHolds_union`](../lean/Pick/Glue.lean).

**Definition 13 (glued triangles).** A set is *built from glued triangles* when it is a lattice triangle, or it is $U \cup T$ where $U$ is built from glued triangles and the lattice triangle $T$ meets $U$ as in Lemma 12: $U \cap T = [a, b]$ for an edge $[a, b]$ of $T$, with a lattice triangle of $U$ on the other side of that edge.

*In plain words.* Start with one triangle and add triangles one at a time, each glued along exactly one edge to a triangle already there, and touching the rest of the shape nowhere else.

*In Lean.* An inductive predicate with one constructor for each case.

Lean: [`Pick.GluedTriangles`](../lean/Pick/Theorem.lean).

**Theorem 14 (Pick for glued triangles).** Every lattice polygon built from glued triangles satisfies Pick's formula.

*Proof.* By induction on the construction: a single triangle is Proposition 10, and each gluing step is Lemma 12. $\square$

*In plain words.* The first triangle obeys the formula, and every triangle added keeps it true, so the finished shape obeys it too.

*In Lean.* The induction also carries the side conditions of Lemma 12: the set is compact, so it is closed, has finitely many lattice points and finite area.

Lean: [`Pick.GluedTriangles.isCompact`](../lean/Pick/Theorem.lean), [`Pick.GluedTriangles.pickHolds`](../lean/Pick/Theorem.lean), [`Pick.pick_of_gluedTriangles`](../lean/Pick/Theorem.lean).

### Step 5: every polygon is built from glued triangles

**Lemma 15 (triangulation).** Every lattice polygon is built from glued triangles.

*Proof.* Every simple polygon with $n \ge 4$ vertices has a diagonal that lies inside it (Meisters' two ears theorem). Cutting along it gives two simple polygons with fewer vertices, and repeating this cuts $P$ into triangles whose vertices are vertices of $P$: lattice triangles, any two of which meet in nothing, in a common vertex, or in a common edge.

Call two of these triangles adjacent when they share an edge. Each shared edge is a diagonal, and cutting along a diagonal splits $P$ in two, so these adjacencies form a tree. Take the triangles in any order in which each one is adjacent to one taken before, as a tree allows. A new triangle $T = T(a, b, c)$ adjacent to $T(a, b, c')$ along $[a, b]$ has $c'$ on the other side of $ab$, since the two triangles do not overlap. It meets no other triangle taken before outside $[a, b]$:
- along another edge, it would be adjacent to two triangles taken before, which are joined through earlier triangles: a cycle in the tree;
- at the vertex $c$ only, the triangles around the vertex $c$ of $P$ would join it to that triangle through edges at $c$, and the earlier triangles would join it through $[a, b]$: two paths in the tree.

So each step glues $T$ as in Definition 13, and the union of all the triangles is $P$. $\square$

*In plain words.* Any polygon can be cut into triangles by straight cuts between its corners. Those triangles can then be put back one at a time, always gluing the next one along a single edge, the way you would assemble a jigsaw puzzle that has no loops.

### Conclusion

*Proof of Theorem 5.* By Lemma 15, $P$ is built from glued triangles, and by Theorem 14 it satisfies Pick's formula. $\square$
