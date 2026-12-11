# The Ehrhart polynomial of a cube set

[Theorem 4](cubes.md#theorem-4) of *Unit cubes* gives the volume and the Euler characteristic of a union of unit cubes as sums of weights over its lattice points, each weight depending only on the cubes around the point. Here the same is done for the whole Ehrhart polynomial $L_P(t)$, the number of lattice points in the dilate $tP$ ([*Known generalizations*](generalizations.md)), in every dimension.

In short:
- $L_P(t) = \sum_d f_d\,(t-1)^d$, where $f_d$ counts the $d$-dimensional cells of $P$ (Theorem 4).
- Every coefficient of $L_P$ is a sum, over the cells of one dimension on the boundary, of a weight that depends only on the cubes around the cell (Theorem 5).
- In space, $L_P(t) = V t^3 + \frac{S}{2} t^2 + b\,t + \chi$, where $S$ is the area of the boundary and $b$ counts its edges: $+\frac14$ for each convex unit edge, $-\frac14$ for each concave one, $-\frac12$ where two cubes meet only along an edge (Corollary 8).
- Reciprocity, $L_P(-t) = (-1)^n L_{P^\circ}(t)$, holds as soon as a local alternating sum vanishes on the boundary (Theorem 10); in space it does for every polycube that is a manifold (Proposition 11).

## Definitions

Cells, cube sets and the Euler characteristic are as in [*Unit cubes*](cubes.md), Definitions 1 and 2. $P$ is a cube set in $\mathbb{R}^n$.

**Definition 1 (open cell, interior cell).** The *open cell* of a $d$-cell $C$ is its relative interior: the points whose $d$ free coordinates lie strictly between the two values allowed in $C$. Every point of $P$ lies in exactly one open cell of a cell of $P$. A cell is *interior* when all the $2^{n-d}$ cubes of the lattice that contain it belong to $P$, and a *boundary* cell otherwise. $f_d$ counts the $d$-cells of $P$ and $f_d^\circ$ its interior $d$-cells.

*In plain words.* Every point of the solid sits inside exactly one piece: at a corner, in the middle of an edge, in the middle of a face, or inside a cube. A piece is interior when the solid surrounds it on all sides, and on the boundary otherwise.

**Definition 2 (local sums).** For a cell $C$ of $P$, the sums run over the cells $D$ of $P$ that contain $C$, $C$ itself included:
$$\beta(C) = \sum_{D \supseteq C} \left(-\tfrac12\right)^{\dim D - \dim C}, \qquad \sigma(C) = \sum_{D \supseteq C} (-1)^{\dim D - \dim C}.$$
Both depend only on which of the $2^{n - \dim C}$ cubes around $C$ belong to $P$.

*In plain words.* Two numbers a piece computes from the larger pieces around it, each counted with a sign; $\beta$ also halves the share at every step up in dimension. Like the weights of *Unit cubes*, they only look at the cubes right around the piece.

**Definition 3 (locally flat).** $P$ is *locally flat* when $\sigma(C) = 0$ for every boundary cell $C$.

*In plain words.* The solid is locally flat when, around every piece of its surface, the signed count $\sigma$ comes out to zero, as it does wherever the surface looks like a sheet.

## Counting by cells

**Theorem 4.** For every cube set $P \subset \mathbb{R}^n$ and every integer $t \ge 1$,
$$L_P(t) = \sum_{d=0}^{n} f_d\,(t-1)^d, \qquad L_{P^\circ}(t) = \sum_{d=0}^{n} f^\circ_d\,(t-1)^d.$$

*Idea.* Sort the lattice points of $tP$ by the open cell of $P$ that they fall in, after shrinking by $t$.

*Proof.* A lattice point $x$ lies in $tP$ exactly when $\frac{x}{t}$ lies in $P$, so in exactly one open cell. If that cell is $d$-dimensional, $x$ has its $n - d$ fixed coordinates equal to $t$ times those of the cell, and each of its $d$ free coordinates strictly between $t a_i$ and $t(a_i + 1)$: there are $(t-1)^d$ such points. A cube contains a point of an open cell exactly when it contains the cell, so $\frac{x}{t}$ is in the interior of $P$ exactly when its cell is interior. $\square$

*Remark.* So $L_P$ is a polynomial of degree $n$ with leading coefficient $f_n = V(P)$ and constant term $\sum_d (-1)^d f_d = \chi(P)$: Ehrhart's theorem for cube sets, with Macdonald's constant term, and with nothing cited.

*In plain words.* Blow the solid up by a factor $t$ and count the grid points in it. Each piece contributes the points that fall inside it, and a piece of dimension $d$ contributes exactly $(t-1)^d$. So the count is a polynomial in $t$, read off the numbers of pieces of each dimension.

## Every coefficient is local

**Theorem 5.** Write $L_P(t) = \sum_{j=0}^{n} c_j\,t^j$. Then
$$c_j = \sum_{\text{$j$-cells } C \text{ of } P} \beta(C),$$
and $\beta(C) = 0$ for every interior cell with $\dim C < n$. So $c_n = V(P)$, and each lower coefficient is a sum over the boundary cells of one dimension of a weight that depends only on the cubes around the cell.

*Idea.* Expand each $(t-1)^d$ of Theorem 4 and share the term of each $d$-cell equally among its $j$-dimensional faces.

*Proof.* By Theorem 4, $c_j = \sum_d (-1)^{d-j} \binom{d}{j} f_d$. A $d$-cell has $\binom{d}{j} 2^{d-j}$ faces of dimension $j$, so giving each face the share $\frac{(-1)^{d-j}}{2^{d-j}}$ distributes exactly $(-1)^{d-j}\binom{d}{j}$ per $d$-cell. What a $j$-cell $C$ receives from all the cells containing it is $\beta(C)$. For an interior cell the sum vanishes (computed below). $\square$

*Computation.* Around an interior $j$-cell every cube is in $P$; the $d$-cells containing it are chosen by $d - j$ of the $n - j$ free directions and a side in each, $\binom{n-j}{d-j} 2^{d-j}$ of them. With $m = d - j$,
$$\beta(C) = \sum_{m=0}^{n-j} \binom{n-j}{m} 2^m \left(-\tfrac12\right)^m = (1 - 1)^{n-j} = 0 \quad (j < n).$$

*Remark.* For $j = 0$, $\beta(p)$ is the local Euler characteristic $e(p)$ of [*Unit cubes*](cubes.md), Definition 3, and $c_0 = \chi$; for $j = n$ the weight is $1$ per cube and $c_n = V$. [Theorem 4](cubes.md#theorem-4) of *Unit cubes* is these two ends; Theorem 5 fills in the coefficients between them.

*In plain words.* Each coefficient of that polynomial is again a sum of local contributions, now over the pieces of one dimension, and pieces deep inside contribute nothing. As in Pick's theorem, everything but the volume is decided on the surface.

**Corollary 6 (one dimension down).** $c_{n-1} = \frac{S}{2}$, where $S$ is the number of unit facets on the boundary of $P$.

*Proof.* An $(n-1)$-cell lies in two cubes of the lattice. If one of them is in $P$, $\beta = 1 - \frac12 = \frac12$; if both are, $\beta = 1 - \frac22 = 0$. $\square$

*In plain words.* The second coefficient is half the area of the surface: each unit square of the surface contributes a half.

**Corollary 7 (the plane).** For a union $P$ of unit squares, $L_P(t) = A\,t^2 + \frac{p}{2}\,t + \chi(P)$, where $p$ is the number of unit edges on its boundary.

*Proof.* Theorem 5 with Corollary 6 and $c_0 = \chi$. $\square$

*Remark.* When no two squares of $P$ meet only at a corner, $p$ is the number $B$ of boundary lattice points, and this is [Proposition 5](generalizations.md#proposition-5) of *Known generalizations* with holes: Pick's theorem again.

*In plain words.* For shapes made of squares the whole polynomial is the area times $t^2$, half the length of the border times $t$, and the Euler characteristic.

**Corollary 8 (space).** For a polycube $P$,
$$L_P(t) = V t^3 + \frac{S}{2} t^2 + b\,t + \chi(P), \qquad b = \frac{E_{\text{convex}} - E_{\text{concave}}}{4} - \frac{E_{\text{pinched}}}{2},$$
where a unit edge of $P$ is *convex* when one of the four cubes around it is in $P$, *concave* when three are, and *pinched* when two opposite ones are and the other two are not.

*Idea.* Theorem 5 with $j = 1$: only the arrangement of the four cubes around an edge matters, and there are five arrangements.

*Proof.* The coefficients $c_3$, $c_2$ and $c_0$ are Theorem 5, Corollary 6 and the remark after Theorem 4. For $c_1$, the weights of the edge arrangements are $\frac14$ (convex), $0$ (two adjacent cubes), $-\frac12$ (pinched), $-\frac14$ (concave) and $0$ (interior), computed below. $\square$

*Computation.* Around an edge with $k$ cubes of $P$, let $s$ be the number of squares of $P$ containing it (each of the four squares around the edge is in $P$ when one of its two cubes is). Then $\beta = 1 - \frac{s}{2} + \frac{k}{4}$:

| Around the edge | $k$ | $s$ | $\beta$ |
|---|---|---|---|
| convex | $1$ | $2$ | $1 - 1 + \frac14 = \frac14$ |
| two adjacent cubes | $2$ | $3$ | $1 - \frac32 + \frac12 = 0$ |
| pinched | $2$ | $4$ | $1 - 2 + \frac12 = -\frac12$ |
| concave | $3$ | $4$ | $1 - 2 + \frac34 = -\frac14$ |
| interior | $4$ | $4$ | $1 - 2 + 1 = 0$ |

*Remark.* For a box $a_1 \times a_2 \times a_3$ every boundary edge on its twelve sides is convex, so $b = a_1 + a_2 + a_3$, a quarter of the total length of its edges. In general $b$ measures how much the boundary bends, convex edges against concave ones, like a discrete total mean curvature.

*In plain words.* In space the polynomial is the volume, half the surface area, an edge term, and the Euler characteristic. The edge term counts a quarter for each unit edge that bends outwards, minus a quarter for each one that bends inwards, and minus a half where two cubes meet only along an edge.

## Reciprocity

**Lemma 9.** For an interior $k$-cell $C$, $\sigma(C) = (-1)^{n-k}$.

*Proof.* The same count as in Theorem 5: $\sigma(C) = \sum_m \binom{n-k}{m} 2^m (-1)^m = (1 - 2)^{n-k}$. $\square$

*In plain words.* Around a piece deep inside the solid, the signed count $\sigma$ is always $1$ or $-1$; which one depends only on dimensions.

**Theorem 10.** If $P$ is locally flat, then $L_P(-t) = (-1)^n L_{P^\circ}(t)$ for every integer $t \ge 1$.

*Idea.* Putting $-t$ into Theorem 4 turns each $(t-1)^d$ into $\pm(t+1)^d$. Expanding $(t+1)^d$ around $t - 1$ shares each cell's term among its faces again, and what a face collects is $\pm\sigma$: $0$ on the boundary, $\pm 1$ inside.

*Proof.* By Theorem 4, $L_P(-t) = \sum_d (-1)^d f_d\,(t+1)^d$. Writing $(t+1)^d = \big((t-1) + 2\big)^d$ and collecting powers of $t - 1$, the coefficient of $(t-1)^k$ is $(-1)^k \sum_{\text{$k$-cells } C} \sigma(C)$ (computed below). On boundary cells $\sigma = 0$ by assumption, and on interior ones $\sigma = (-1)^{n-k}$ by Lemma 9, so the coefficient is $(-1)^n f^\circ_k$, and $L_P(-t) = (-1)^n \sum_k f^\circ_k (t-1)^k = (-1)^n L_{P^\circ}(t)$ by Theorem 4. $\square$

*Computation.* $(t+1)^d = \sum_k \binom{d}{k} 2^{d-k} (t-1)^k$, and a $d$-cell has $\binom{d}{k} 2^{d-k}$ faces of dimension $k$, so
$$\sum_d (-1)^d f_d \binom{d}{k} 2^{d-k} = \sum_{\text{$k$-cells } C} \sum_{D \supseteq C} (-1)^{\dim D} = (-1)^k \sum_{\text{$k$-cells } C} \sigma(C).$$

*In plain words.* Reciprocity: putting negative numbers into the counting polynomial gives, up to sign, the number of points strictly inside the enlarged solid. For cube sets this holds as soon as the surface is locally flat.

**Proposition 11 (space).** A polycube is locally flat when it is a manifold in this sense: around every lattice point, the cubes of $P$ are connected through shared faces, so are the cubes not in $P$, and no edge has exactly two opposite cubes of $P$ around it.

*Proof.* Boundary cells come in three dimensions. A boundary square lies in one cube of $P$: $\sigma = 1 - 1 = 0$. A boundary edge that is not pinched has $\sigma = 0$ (computed below). For a boundary point the proof is a case analysis, checked in Lean: of the $254$ arrangements of the eight cubes around a point, the $126$ that satisfy the condition all have $\sigma = 0$ ([`Pick.CubeCensus.alternatingSum_eq_zero_of_manifold`](../lean/Pick/CubeCensus.lean)). $\square$

*Computation.* Around an edge with $k$ cubes of $P$ and $s$ squares of $P$, $\sigma = 1 - s + k$: convex $1 - 2 + 1 = 0$; two adjacent cubes $1 - 3 + 2 = 0$; concave $1 - 4 + 3 = 0$; pinched $1 - 4 + 2 = -1$.

*Remark.* So reciprocity holds for every manifold polycube, as Macdonald's theorem predicts for unions of lattice polytopes ([*Known generalizations*](generalizations.md), [Theorem 4](generalizations.md#theorem-4)).

*In plain words.* In space, a solid whose surface is a genuine surface everywhere, with no cubes touching only along an edge or at a corner, is locally flat, so reciprocity holds for it. The check at points goes through every way eight cubes can sit around a point.

*In Lean.* An arrangement is a manifold (`isManifold`) when its cubes are connected through shared faces (`faceConnected`), so are the missing ones, and no edge is pinched (`pinched`). Of the $254$ boundary arrangements, $126$ are manifolds, and `alternatingSum`, which is $\sigma$ at the point, is $0$ for each of them.

Lean: [`Pick.CubeCensus.alternatingSum`](../lean/Pick/CubeCensus.lean), [`Pick.CubeCensus.isManifold`](../lean/Pick/CubeCensus.lean), [`Pick.CubeCensus.card_manifold_boundaryArrangements`](../lean/Pick/CubeCensus.lean), [`Pick.CubeCensus.alternatingSum_eq_zero_of_manifold`](../lean/Pick/CubeCensus.lean).

## Example

Two cubes meeting along an edge have $(f_0, f_1, f_2, f_3) = (14, 23, 12, 2)$ and $L_P(t) = 2t^3 + 6t^2 + 5t + 1$. They are not locally flat: the shared edge is pinched, with $\sigma = -1$. Reciprocity fails for them: at $t = 1$ it holds, $L_P(-1) = 0 = -L_{P^\circ}(1)$, but $L_P(-2) = -16 + 24 - 10 + 1 = -1$, while $-L_{P^\circ}(2) = -2$.

## Open problems

- Does reciprocity hold for every cube set that is a manifold with boundary, in every dimension? Proposition 11 proves it in space.
- Does it fail for every polycube that is not a manifold? Of the arrangements of eight cubes around a point that are not manifolds, $36$ also have $\sigma = 0$ ([`Pick.CubeCensus.card_nonManifold_flat`](../lean/Pick/CubeCensus.lean)), so local flatness alone does not decide it.
