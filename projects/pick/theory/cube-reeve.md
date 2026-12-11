# Reeve's and Macdonald's formulas for cube sets

Reeve's formula (1957) gives the volume of a lattice polyhedron in space from its lattice points and those of $2P$; Macdonald (1963) extended it to every dimension ([*Known generalizations*](generalizations.md), Theorems 7 and 9). Here both are proved for cube sets, in every dimension, from the cell count of [*The Ehrhart polynomial of a cube set*](cube-ehrhart.md). The Euler characteristics in Reeve's formula turn out to be a sum of local terms on the boundary, and they vanish when $P$ is locally flat.

In short:
- Reciprocity always holds up to a *defect* $D(t)$, a sum over the boundary cells of their local alternating sums (Theorem 2).
- The volume of a cube set in $\mathbb{R}^n$ is a fixed combination of $2I_t + B_t$ for $t = 1, \dots, \lceil n/2 \rceil$, corrected by the defects, plus $\chi$ when $n$ is even (Theorem 4). Here $I_t$ and $B_t$ count the interior and boundary lattice points of $tP$.
- In the plane this is Pick's theorem with holes and corner contacts; in space it is Reeve's formula, whose Euler term $2\chi(P) - \chi(\partial P)$ is exactly the sum of the local alternating sums over the boundary (Corollary 6); in dimension 4, $24V = (2I_2 + B_2) - 4(2I_1 + B_1) + 6\chi$ for locally flat cube sets (Corollary 7).

## Definitions

$P$ is a cube set in $\mathbb{R}^n$; cells, boundary cells and $\sigma$ are as in [*The Ehrhart polynomial of a cube set*](cube-ehrhart.md), Definitions 1 and 2. $L_P$ and $L_{P^\circ}$ are the polynomials of its Theorem 4, defined for every integer $t$.

**Definition 1 (defect).** The *defect* of $P$ is the polynomial
$$D_P(t) = \sum_{\text{boundary cells } C} (1 - t)^{\dim C}\, \sigma(C).$$
It is a sum of local terms, and it is $0$ when $P$ is locally flat.

*In plain words.* The defect measures how far the surface is from locally flat: it adds up the signed counts $\sigma$ of the surface pieces. For a locally flat solid it is zero.

## Reciprocity with a defect

**Theorem 2.** For every cube set $P \subset \mathbb{R}^n$, as polynomials in $t$,
$$L_P(-t) = (-1)^n L_{P^\circ}(t) + D_P(t).$$

*Proof.* The computation in the proof of [Theorem 10](cube-ehrhart.md#theorem-10) of *The Ehrhart polynomial of a cube set* did not use local flatness: it gives $L_P(-t) = \sum_k (t-1)^k (-1)^k \sum_{\text{$k$-cells } C} \sigma(C)$. The interior cells contribute $(-1)^n L_{P^\circ}(t)$ by Lemma 9 there, and the boundary cells contribute $\sum_C (1-t)^{\dim C} \sigma(C) = D_P(t)$. $\square$

*In plain words.* Reciprocity always holds once the defect is added, and the defect lives entirely on the surface.

**Lemma 3.** Every boundary cell of dimension $n - 1$ has $\sigma = 0$. At $t = 0$,
$$D_P(0) = \sum_{\text{boundary cells}} \sigma(C) = \chi(P) - (-1)^n \big(\chi(P) - \chi(\partial P)\big).$$

*Proof.* A boundary $(n-1)$-cell lies in exactly one cube of $P$, so $\sigma = 1 - 1 = 0$. For the second part, put $t = 0$ in Theorem 2: $L_P(0) = \sum_d (-1)^d f_d = \chi(P)$, and $L_{P^\circ}(0) = \sum_d (-1)^d f^\circ_d = \chi(P) - \chi(\partial P)$, because the boundary cells are the cells of $\partial P$. $\square$

*In plain words.* The pieces of the surface one dimension down never contribute to the defect. At $t = 0$ the defect is a combination of the Euler characteristics of the solid and of its surface.

## The volume from the first dilates

For $t \ge 1$ let $S_P(t) = L_P(t) + (-1)^n L_P(-t)$. By Theorem 2,
$$S_P(t) = 2 I_t + B_t + (-1)^n D_P(t),$$
since $L_P(t) = I_t + B_t$ and $L_{P^\circ}(t) = I_t$.

**Theorem 4.** Let $m = \lceil n/2 \rceil$. For every cube set $P \subset \mathbb{R}^n$,
$$V(P) = \sum_{t=1}^{m} \frac{y_t}{\prod_{u \ne t} (t^2 - u^2)}, \qquad y_t = \begin{cases} \dfrac{S_P(t)}{2t} & n \text{ odd}, \\[2ex] \dfrac{S_P(t) - 2\chi(P)}{2t^2} & n \text{ even}, \end{cases}$$
where the product runs over $u = 1, \dots, m$.

*Idea.* $S_P$ keeps only the powers of $t$ with the parity of $n$, so it has $m$ unknown coefficients besides $\chi$; its values at $t = 1, \dots, m$ determine them, and the top one is the volume.

*Proof.* Write $L_P(t) = \sum_j c_j t^j$, with $c_n = V$ and $c_0 = \chi$ (*The Ehrhart polynomial of a cube set*, [Theorem 4](cube-ehrhart.md#theorem-4)). Then $S_P(t) = 2 \sum_{j \equiv n \ (2)} c_j t^j$. For odd $n$, $\frac{S_P(t)}{2t}$ is a polynomial in $s = t^2$ of degree $m - 1$ with leading coefficient $V$; for even $n$, so is $\frac{S_P(t) - 2\chi}{2t^2}$. The leading coefficient of the polynomial of degree $m - 1$ through the $m$ points $(t^2, y_t)$ is Lagrange's sum above. $\square$

*In plain words.* The volume of a cube solid can be found by counting grid points in just a few enlargements of it, the first $\lceil n/2 \rceil$, with a correction from the defect and, in even dimension, the Euler characteristic.

**Corollary 5 (the plane).** For a union of unit squares with $c$ points where two squares meet only at a corner,
$$A = I + \frac{B}{2} - \frac{c}{2} - \chi(P).$$

*Proof.* $n = 2$, $m = 1$: $A = \frac{S_P(1) - 2\chi}{2}$ with $S_P(1) = 2I + B + D_P(1)$. Only lattice points count in $D_P(1)$, and $\sigma = 1 - 4 + 2 = -1$ at a corner contact (one point, four edges, two squares) and $0$ at every other boundary point (computed below), so $D_P(1) = -c$. $\square$

*Computation.* With one square around the point, $\sigma = 1 - 2 + 1 = 0$; two adjacent ones, $1 - 3 + 2 = 0$; three, $1 - 4 + 3 = 0$.

*Remark.* This is [Corollary 6](cubes.md#corollary-6) of *Unit cubes* again, where a corner contact weighs $0$ instead of $\frac12$.

*In plain words.* In the plane this is Pick's theorem with holes, where each point at which two squares touch only by a corner costs a half.

**Corollary 6 (Reeve's formula).** For every polycube,
$$12\,V = 2 I_2 + B_2 - 2\,(2 I_1 + B_1) + 2\chi(P) - \chi(\partial P),$$
and $2\chi(P) - \chi(\partial P) = \sum_{\text{boundary cells}} \sigma(C)$, the sum of the local alternating sums over the boundary points and edges. For a locally flat polycube, in particular every manifold, it is $0$.

*Idea.* Theorem 4 with $n = 3$ is Reeve's formula with the corrections $2D_P(1) - D_P(2)$, and Lemma 3 identifies them with Reeve's Euler term.

*Proof.* With $n = 3$, $m = 2$: $V = \frac{S_P(2)}{4 \cdot 3} - \frac{S_P(1)}{2 \cdot 3}$, so $12V = S_P(2) - 2S_P(1)$ with $S_P(t) = 2I_t + B_t - D_P(t)$. The correction is $2D_P(1) - D_P(2)$, which equals $D_P(0)$ (computed below), and $D_P(0) = 2\chi(P) - \chi(\partial P)$ by Lemma 3 with $n = 3$. $\square$

*Computation.* Sorting the boundary cells by dimension, with $\Sigma_k$ the sum of $\sigma$ over the boundary $k$-cells ($\Sigma_2 = 0$ by Lemma 3, and there are no boundary cubes):
$$D_P(1) = \Sigma_0, \qquad D_P(2) = \Sigma_0 - \Sigma_1 + \Sigma_2,$$
$$2D_P(1) - D_P(2) = \Sigma_0 + \Sigma_1 - \Sigma_2 = \Sigma_0 + \Sigma_1 + \Sigma_2 = D_P(0).$$

*Remark.* So [Theorem 7](generalizations.md#theorem-7) of *Known generalizations* is proved for cube sets, including those where cubes meet only along an edge or at a corner. For two cubes meeting at a corner, $I_1 = 0$, $B_1 = 15$, $I_2 = 2$, $B_2 = 51$, $\chi(P) = 1$, $\chi(\partial P) = 3$: $4 + 51 - 30 + 2 - 3 = 24 = 12 \cdot 2$.

*In plain words.* In space this is Reeve's formula: twelve times the volume from the points of the solid and of its double, plus an Euler term. That term is the defect at zero, and it vanishes for every solid whose surface is a genuine surface.

**Corollary 7 (dimension 4).** For every cube set in $\mathbb{R}^4$,
$$24\,V = \big(2I_2 + B_2 + D_P(2)\big) - 4\,\big(2I_1 + B_1 + D_P(1)\big) + 6\chi(P),$$
and the defects vanish when $P$ is locally flat.

*Proof.* Theorem 4 with $n = 4$, $m = 2$: $V = \frac{S_P(2) - 2\chi}{8 \cdot 3} - \frac{S_P(1) - 2\chi}{2 \cdot 3}$, so $24V = S_P(2) - 4S_P(1) + 6\chi$. $\square$

*Remark.* For the unit hypercube, $I_1 = 0$, $B_1 = 16$, $I_2 = 1$, $B_2 = 80$: $82 - 64 + 6 = 24$. In dimension 5 the same theorem gives $240\,V = S_P(3) - 4\,S_P(2) + 5\,S_P(1)$, three dilates; in general $\lceil n/2 \rceil$ of them. Macdonald's formula for general lattice polyhedra also uses the first few dilates; whether it takes exactly this form when restricted to cube sets is not checked here.

*In plain words.* In four dimensions two enlargements still suffice: the volume comes from the points of the solid and of its double, and the Euler characteristic.
