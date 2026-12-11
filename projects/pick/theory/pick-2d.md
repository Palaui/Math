# Pick's theorem in the plane

The statement, its definitions, and a complete proof by triangulation into primitive triangles.

## Definitions

**Definition 1 (lattice point).** A *lattice point* is a point of $\mathbb{Z}^2$. Lean: [`Pick.latticePoints`](../lean/Pick/Basic.lean).

**Definition 2 (lattice polygon).** A *lattice polygon* is a simple polygon (its boundary is a closed polygonal curve that doesn't cross or touch itself) whose vertices are lattice points. "Polygon" means the closed region: the boundary together with the bounded region it encloses. Lean: [`Pick.LatticePolygon`](../lean/Pick/Basic.lean).

**Definition 3 ($I$, $B$, $A$).** For a lattice polygon $P$:
- $I(P)$ is the number of lattice points in the interior of $P$;
- $B(P)$ is the number of lattice points on the boundary of $P$, vertices included;
- $A(P)$ is the area of $P$.

Lean: [`LatticePolygon.interiorCount`, `boundaryCount`, `area`](../lean/Pick/Basic.lean).

**Definition 4 (primitive triangle).** A lattice triangle is *primitive* when its only lattice points are its three vertices: $I = 0$ and $B = 3$.

## Statement

**Theorem 5 (Pick, 1899).** For every lattice polygon $P$,
$A(P) = I(P) + \frac{B(P)}{2} - 1.$

Lean: [`Pick.PickTheorem`](../lean/Pick/Basic.lean), stated, not yet proved.

## Proof

The proof has three steps. Lemma 6 cuts $P$ into primitive triangles. Lemma 7 shows that each of them has area $\tfrac12$. Lemma 8 counts them by adding up their angles.

### Step 1: a triangulation that uses every lattice point

**Lemma 6.** Every lattice polygon $P$ can be cut into primitive triangles $T_1, \dots, T_t$ such that:
1. any two triangles meet in nothing, in a common vertex, or in a common full edge;
2. every lattice point of $P$ is a vertex of some $T_i$, and lies on no $T_i$ except as one of its vertices.

*Idea.* Cut $P$ along diagonals into triangles, then make every remaining lattice point a vertex by splitting the triangle or the edge it lies in.

*Proof.* Every simple polygon with $n \ge 4$ vertices has a diagonal that lies inside it (Meisters' two ears theorem). Cutting along it gives two simple polygons with fewer vertices. Repeating this ends with a triangulation of $P$ into triangles whose vertices are vertices of $P$, hence lattice triangles, satisfying condition 1.

While some lattice point $p$ of $P$ is not yet a vertex of the triangulation, refine it:
- if $p$ lies inside a triangle, join $p$ to its three vertices, which splits it into three;
- if $p$ lies inside an edge, join $p$ to the opposite vertex of each of the one or two triangles that share that edge, which splits each of them into two.

Each refinement keeps condition 1 and makes one more lattice point a vertex. $P$ is bounded, so it holds finitely many lattice points, and the refining stops. When it stops, every lattice point of $P$ is a vertex, which is condition 2. A triangle of the result therefore contains no lattice point besides its vertices: it is primitive. $\square$

### Step 2: the area of a primitive triangle

**Lemma 7.** Every primitive triangle has area $\tfrac12$.

*Idea.* The parallelogram spanned by two edges of the triangle holds no lattice points but its corners. So those two edges generate the whole lattice, and their determinant is $\pm 1$.

*Proof.* Translating by a lattice vector maps lattice points to lattice points and keeps areas, so we may take the vertices to be $0$, $u$, $v$, with $u, v \in \mathbb{Z}^2$ linearly independent. Let $M = (u \; v)$ be the integer matrix with columns $u$ and $v$. Then the area is $\tfrac12 \lvert \det M \rvert$.

Let $\Pi = \{ a u + b v : 0 \le a, b \le 1 \}$ be the parallelogram spanned by $u$ and $v$. It is the union of the triangle $T = \operatorname{conv}(0, u, v)$ and the triangle $T' = \operatorname{conv}(u, v, u + v)$. The map $x \mapsto u + v - x$ sends $T$ onto $T'$ and lattice points to lattice points. So $T'$, like $T$, contains no lattice points besides its vertices. Hence the only lattice points of $\Pi$ are its four corners $0$, $u$, $v$, $u + v$.

Take any $w \in \mathbb{Z}^2$, and write $w = a u + b v$ with $a, b \in \mathbb{R}$. The point
$$w' = w - \lfloor a \rfloor u - \lfloor b \rfloor v = \{a\} u + \{b\} v$$
is a lattice point of $\Pi$ with $0 \le \{a\}, \{b\} < 1$. Of the four corners, only $0$ has both coefficients below $1$, so $w' = 0$. Then $\{a\} = \{b\} = 0$, and $a, b \in \mathbb{Z}$.

So every lattice point is an integer combination of $u$ and $v$. Applied to $e_1$ and $e_2$, this gives an integer matrix $N$ with $M N = \mathrm{Id}$. Then $\det M \cdot \det N = 1$ with both factors integers, so $\lvert \det M \rvert = 1$ and the area is $\tfrac12$. $\square$

### Step 3: counting the triangles

**Lemma 8.** A triangulation as in Lemma 6 has exactly $t = 2 I(P) + B(P) - 2$ triangles.

*Idea.* Add up the angles of all the triangles in two ways: triangle by triangle, and lattice point by lattice point.

*Proof.* Each triangle has angles summing to $\pi$, so the total is $t \pi$.

Now group the angles by the vertex they sit at. By Lemma 6, the vertices of the triangles are exactly the lattice points of $P$, and around each of them the triangles fill the part of $P$ near that point without overlapping:
- around an **interior** lattice point, the angles fill a full turn: $2\pi$;
- around a **boundary** lattice point that is not a vertex of $P$, they fill a straight angle: $\pi$;
- around a **vertex** of $P$, they fill the interior angle of $P$ at that vertex.

Added over all lattice points this gives $\pi (2I + B - 2)$ (computed below). Comparing the two totals gives $t = 2I + B - 2$. $\square$

*Computation.* Let $n$ be the number of vertices of $P$. The interior angles of a simple polygon with $n$ vertices add up to $(n - 2)\pi$, and $P$ has $B - n$ boundary lattice points that are not vertices. The total is
$$2\pi I + \pi (B - n) + (n - 2)\pi = \pi (2I + B - 2).$$

### Conclusion

*Proof of Theorem 5.* Cut $P$ as in Lemma 6. By Lemmas 7 and 8,
$$A(P) = \sum_{i=1}^{t} A(T_i) = \frac{t}{2} = \frac{2I + B - 2}{2} = I + \frac{B}{2} - 1. \qquad \square$$

## In Lean

The definitions and the statement are in [`projects/pick/lean/Pick/Basic.lean`](../lean/Pick/Basic.lean). Theorem 5 is proved in [`projects/pick/lean/Pick/Theorem.lean`](../lean/Pick/Theorem.lean) for every lattice polygon that is given as triangles glued one at a time, each new triangle meeting the earlier ones in exactly one common edge. Every triangulation of a simple polygon by diagonals can be put in such an order, because its triangles, joined across shared edges, form a tree; that fact and the existence of the triangulation are not formalized, so the statement `Pick.PickTheorem` for every polygon is not proved in Lean yet. The Lean proof takes a different path from the one above: no Lemmas 6 and 8, but Pick's theorem for every lattice triangle and a gluing step.

| Here | In Lean |
|---|---|
| Definition 1, lattice points | [`Pick.latticePoints`](../lean/Pick/Basic.lean), the image of `Pick.toPlane : ℤ × ℤ → ℝ × ℝ` |
| Definition 2, lattice polygon | [`Pick.LatticePolygon`](../lean/Pick/Basic.lean) |
| Definition 3, $A$, $I$, $B$ | `LatticePolygon.area`, `LatticePolygon.interiorCount`, `LatticePolygon.boundaryCount` |
| Definition 4, primitive triangle | [`Pick.IsPrimitive`](../lean/Pick/Triangle.lean), for the triangle [`Pick.triangle`](../lean/Pick/Triangle.lean) $\{p + a(q - p) + b(r - p) : a, b \ge 0,\ a + b \le 1\}$ |
| Lemma 7, area $\tfrac12$ | [`Pick.area_primitive_triangle`](../lean/Pick/Triangle.lean), proved: the determinant is $\pm 1$ (`Pick.abs_cross_eq_one`, the argument above) and the area is half its absolute value (`Pick.volume_triangle`) |
| A segment from $p$ to $p + u$ holds $\gcd(u_1, u_2) + 1$ lattice points | [`Pick.ncard_latticePoints_inter_segment`](../lean/Pick/Segment.lean), proved: they are $p + k\,u/\gcd(u_1, u_2)$ for $k = 0, \dots, \gcd(u_1, u_2)$ |
| Theorem 5 for a lattice triangle | [`Pick.pick_triangle`](../lean/Pick/TrianglePick.lean), proved for every triangle with non-zero determinant $d$, by another argument: the half-open parallelogram $\{a u + b v : 0 \le a, b < 1\}$ spanned by two edges holds exactly $\lvert d \rvert$ lattice points, one for each class modulo the sublattice $\mathbb{Z}u + \mathbb{Z}v$ of index $\lvert d \rvert$ ([`Pick.ncard_halfOpenCell`](../lean/Pick/Parallelogram.lean)); the reflection $x \mapsto u + v - x$ sends its part beyond the third edge onto the interior of the triangle, so $\lvert d \rvert = 2I + B - 2$ |
| Gluing | [`Pick.pickHolds_union`](../lean/Pick/Glue.lean), proved: if the formula holds for $U$ and a triangle $T$ meets $U$ exactly in an edge $[a, b]$, with a triangle of $U$ on the other side of that edge, it holds for $U \cup T$. The open edge lies in the interior of the union and its ends do not, so with $k$ lattice points on the edge, $I = I_U + I_T + (k - 2)$ and $B = B_U + B_T - 2k + 2$, and the areas add up |
| Theorem 5 for glued triangles | [`Pick.pick_of_gluedTriangles`](../lean/Pick/Theorem.lean), proved: for every `Pick.LatticePolygon` whose region satisfies `Pick.GluedTriangles`, by induction over the triangles |
| Theorem 5, the statement | [`Pick.PickTheorem`](../lean/Pick/Basic.lean) (a `Prop`; proved below for polygons given by glued triangles) |

How Definition 2 is written in Lean, since Mathlib has no simple polygons:
- The vertices are `vertex : Fin n → ℤ × ℤ` with $n \ge 3$; edge $i$ is the segment from `vertex i` to the next vertex, `vertex (finRotate n i)`.
- `IsSimpleClosed`: the vertices are distinct, and two different edges meet only at the vertex they share when they are consecutive, and nowhere otherwise.
- The polygon itself is a set `region` that is compact, equal to the closure of its interior, and whose frontier is exactly the union of the edges. By the Jordan curve theorem, that set exists and is unique: the closure of the bounded region the curve encloses. The definition asks for it rather than building it, so the statement needs no Jordan curve theorem.
- $I$ and $B$ count the lattice points in the interior and in the frontier of `region`, and $A$ is its Lebesgue measure.
