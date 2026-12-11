# Known generalizations of Pick's theorem

What is known beyond lattice polygons, and where the results on [unit cubes](cubes.md) sit among them. Results from the literature are cited and marked *Known*; the others are proved here.

In short:
- In the plane, Pick's theorem extends to polygons with holes and to other lattices, and it is the two-dimensional case of Ehrhart's theory.
- In space no formula in the numbers of interior and boundary points gives the volume (Reeve's tetrahedra). What works instead is counting again in a finer lattice (Reeve's formula), or weighting each lattice point by the solid angle it sees (Macdonald).
- For unit cubes the solid angle at a lattice point is the fraction of cubes around it, so [Theorem 4](cubes.md#theorem-4) of *Unit cubes* is Macdonald's solid angle sum, with the Euler characteristic shared out among the points.

## In the plane

**Proposition 1 (holes).** Let $P$ be a region of the plane bounded by an outer lattice polygon and $h$ lattice polygons inside it, all of them simple and pairwise disjoint, the holes not nested. Then $A = I + \frac{B}{2} - \chi$, where $\chi = 1 - h$ and $B$ counts the lattice points on all $h + 1$ boundary polygons.

*Idea.* Cut the region into primitive triangles, each of area $\frac12$, and count them by adding up their angles; each hole adds a full turn.

*Proof.* Such a region can be cut into triangles whose vertices are its vertices, any two meeting in nothing, a common vertex or a common edge. While some lattice point of $P$ is not a vertex, refine: join it to the three vertices of the triangle it lies inside, or to the opposite vertices of the one or two triangles whose edge it lies on. This ends, since $P$ has finitely many lattice points, with $t$ primitive triangles whose vertices are all the lattice points of $P$; by [Corollary 11](pick-2d.md#corollary-11) of *Pick's theorem in the plane* each has area $\frac12$. Add up their angles. Triangle by triangle the total is $t\pi$. Point by point, interior points give $2\pi$, boundary points that are not vertices give $\pi$, and at the vertices the angles of $P$ add up to $(n_0 - 2)\pi$ on the outer polygon and to $(n_j + 2)\pi$ on the $j$-th hole, where the polygons have $n_0, n_1, \dots, n_h$ vertices. So $t = 2I + B - 2 + 2h$ (computed below), and $A = \frac{t}{2} = I + \frac{B}{2} - (1 - h)$. $\square$

*Computation.* With $n = n_0 + \dots + n_h$ vertices in all, and the angles of $P$ at the vertices of a hole being the outer angles of that hole, $2\pi - \alpha$ at each of its vertices:
$$2\pi I + \pi (B - n) + (n_0 - 2)\pi + \sum_{j=1}^{h} \big(2\pi n_j - (n_j - 2)\pi\big) = \pi\,(2I + B - 2 + 2h).$$

*In plain words.* A polygon with holes still obeys Pick's theorem, with one change: each hole adds $1$ to the area formula.

**Proposition 2 (other lattices).** If the vertices lie on a lattice $\Lambda = M \mathbb{Z}^2$, $M$ an invertible real matrix, and $I$ and $B$ count points of $\Lambda$, then $A = \lvert \det M \rvert \left(I + \frac{B}{2} - 1\right)$.

*Proof.* $M^{-1}$ maps $\Lambda$ onto $\mathbb{Z}^2$ and the polygon onto a lattice polygon with the same $I$ and $B$, and it multiplies areas by $\lvert \det M \rvert^{-1}$. $\square$

*In plain words.* On a slanted or stretched grid the formula still holds, multiplied by the area of one grid cell.

## Ehrhart polynomials

For a set $P \subset \mathbb{R}^d$ and an integer $t \ge 1$, let $L_P(t)$ be the number of lattice points in the dilate $tP$, and $L_{P^\circ}(t)$ the number in its interior.

**Theorem 3 (Ehrhart, 1962; *Known*).** If $P$ is a lattice polytope of dimension $d$ (the convex hull of finitely many lattice points), $L_P(t)$ is a polynomial in $t$ of degree $d$. Its leading coefficient is the volume of $P$, the next one is half the boundary volume measured in the lattice, and its constant term is $1$.

*In plain words.* Enlarge a lattice polytope by a whole number $t$ and count its grid points: the count is always a polynomial in $t$, whose top coefficient is the volume.

**Theorem 4 (Ehrhart–Macdonald reciprocity; *Known*).** For a lattice polytope of dimension $d$ and every $t \ge 1$, $L_P(-t) = (-1)^d L_{P^\circ}(t)$. Macdonald (1971) extends both theorems to finite unions of lattice polytopes: the constant term becomes the Euler characteristic $\chi(P)$, and reciprocity holds when $P$ is a manifold with boundary.

*In plain words.* The same polynomial, at negative numbers, counts the points strictly inside, up to a sign.

**Proposition 5 (the plane).** For a lattice polygon, $L_P(t) = A t^2 + \frac{B}{2} t + 1$, and reciprocity is Pick's theorem: $L_P(-1) = A - \frac{B}{2} + 1 = I$.

*Proof.* $tP$ is a lattice polygon of area $t^2 A$ with $tB$ boundary points, since each edge of $tP$ holds $t$ times as many lattice steps. Pick's theorem gives $L_P(t) = I(tP) + B(tP) = t^2 A + \frac{tB}{2} + 1$. $\square$

*Remark.* So in the plane the three facts are one: Pick's theorem, the Ehrhart polynomial of a polygon, and its reciprocity. In higher dimensions they come apart, and only Ehrhart's theory survives.

*In plain words.* In the plane the counting polynomial is area times $t^2$, half the border points times $t$, and $1$; at $t = -1$ it gives back Pick's theorem.

## In space: Reeve's tetrahedra

**Proposition 6 (Reeve, 1957).** For each integer $r \ge 1$, the tetrahedron $T_r$ with vertices $(0,0,0)$, $(1,0,0)$, $(0,1,0)$, $(1,1,r)$ has no lattice points but its four vertices, and volume $\frac{r}{6}$. Hence no formula in $I$ and $B$ alone gives the volume of a lattice polytope in space.

*Idea.* A lattice point of $T_r$ has $x, y \in \{0, 1\}$, and above each of these four positions $T_r$ meets the lattice only at a vertex.

*Proof.* Every point of $T_r$ is $\lambda_1 (1,0,0) + \lambda_2 (0,1,0) + \lambda_3 (1,1,r)$ with $\lambda_i \ge 0$ and $\lambda_1 + \lambda_2 + \lambda_3 \le 1$, so $x = \lambda_1 + \lambda_3$ and $y = \lambda_2 + \lambda_3$ lie in $[0, 1]$. For a lattice point they are $0$ or $1$, and each of the four cases forces the point to be a vertex (computed below). So $I = 0$ and $B = 4$ for every $r$, while the volume $\frac{r}{6}$ grows without bound. $\square$

*Computation.* With $\lambda_0 = 1 - \lambda_1 - \lambda_2 - \lambda_3 \ge 0$:
- $x = y = 0$: $\lambda_1 = \lambda_2 = \lambda_3 = 0$, the vertex $(0,0,0)$.
- $x = 1, y = 0$: $y = 0$ gives $\lambda_2 = \lambda_3 = 0$, then $\lambda_1 = 1$, the vertex $(1,0,0)$; $x = 0, y = 1$ likewise.
- $x = y = 1$: $\lambda_1 = \lambda_2 = 1 - \lambda_3$, so $\lambda_0 = \lambda_3 - 1 \ge 0$ forces $\lambda_3 = 1$, the vertex $(1,1,r)$.
- The volume is $\frac16 \lvert \det \big( (1,0,0), (0,1,0), (1,1,r) \big) \rvert = \frac{r}{6}$.

*In plain words.* In space no Pick formula exists: these tetrahedra all have the same four grid points, their corners, yet they can be as large as you like.

## In space: counting twice

What $I$ and $B$ miss, a second count in the dilate $2P$ supplies.

**Theorem 7 (Reeve, 1957; *Known*).** For a lattice polyhedron $P$ in $\mathbb{R}^3$, with $I_2$ and $B_2$ the numbers of interior and boundary lattice points of $2P$,
$$12\,V = 2 I_2 + B_2 - 2\,(2I + B) + 2\chi(P) - \chi(\partial P).$$

*In plain words.* Counting the points of the solid and of its double together gives the volume in space, with a correction from the shape's topology.

**Proposition 8.** For a convex lattice polytope in $\mathbb{R}^3$,
$$6\,V = L_P(2) - 2I - 3B + 3.$$

*Idea.* By Theorem 3, $L_P(t) = V t^3 + a t^2 + b t + 1$ has three unknown coefficients. The counts $L_P(1) = I + B$, $L_P(-1) = -I$ (Theorem 4) and $L_P(2)$ give three equations; eliminating $a$ and $b$ leaves $V$.

*Proof.* The two equations at $t = \pm 1$ give $a = \frac{B}{2} - 1$ and $V + b = I + \frac{B}{2}$; the value at $t = 2$ then gives the formula (computed below). $\square$

*Computation.*
- $L_P(1) = V + a + b + 1 = I + B$ and $L_P(-1) = -V + a - b + 1 = -I$. Adding: $2a + 2 = B$. Subtracting: $2V + 2b = 2I + B$.
- $L_P(2) = 8V + 4a + 2b + 1 = 6V + 2(V + b) + 4a + 1 = 6V + (2I + B) + (2B - 4) + 1$, so $6V = L_P(2) - 2I - 3B + 3$.

*In plain words.* For a convex polytope in space, counting the points of its double is enough to recover the volume.

**Theorem 9 (Macdonald, 1963; *Known*).** Macdonald proved a conjecture of Reeve and extended his formula to lattice polyhedra in every dimension: the volume is determined by the numbers of lattice points in the first few dilates $P, 2P, \dots$, together with Euler characteristics. It is stated here as the later literature reports it.

*In plain words.* The idea of Reeve's formula works in every dimension, with a few more enlargements as the dimension grows.

## Solid angles

For a point $p$ and a polytope $Q$, let $\omega_Q(p)$ be the fraction of a small ball around $p$ that lies in $Q$: $1$ inside, $\frac12$ inside a facet, the fraction of a full turn or of the sphere at an edge or a vertex, $0$ outside.

**Theorem 10 (Macdonald; *Known*).** For a lattice polytope $P$ of dimension $d$, the solid angle sum $A_P(t) = \sum_{p \in \mathbb{Z}^d} \omega_{tP}(p)$ is a polynomial in $t$ with leading coefficient the volume, and $A_P(-t) = (-1)^d A_P(t)$: only powers of the same parity as $d$ occur.

*Remark.* In the plane, $A_P(t)$ is even and its constant term is $0$, so $A_P(1) = A$: that is exactly the angle count in the proof of Proposition 1 above. In space, $A_P(t) = V t^3 + c\,t$, so $6V = A_P(2) - 2 A_P(1)$. The solid angles are where the volume hides: Reeve's tetrahedra have four lattice points each, but the solid angles at their vertices change with $r$.

*In plain words.* Weight every grid point by the fraction of a small ball around it that lies in the solid. The total is a polynomial with the volume on top, and with only every other power of $t$.

## Where the cube results sit

**Proposition 11.** For a cube set $P \subset \mathbb{R}^n$ (*Unit cubes*, [Definition 1](cubes.md#definition-1)), the solid angle at a lattice point $p$ is $\omega_P(p) = \frac{k(p)}{2^n}$, so the weight of Definition 3 is $w(p) = \omega_P(p) + e(p)$, and [Theorem 4](cubes.md#theorem-4) of *Unit cubes* splits into
$$\sum_p \omega_P(p) = V(P) \qquad \text{and} \qquad \sum_p e(p) = \chi(P).$$

*Proof.* Near a lattice point, each of the $2^n$ cubes with vertex $p$ fills one orthant, a fraction $\frac{1}{2^n}$ of a small ball. The two sums are the two counts in the proof of Theorem 4. $\square$

*Remark.* In the language of the literature, then, the volume of a solid made of unit cubes is its solid angle sum, as Macdonald's theory says for every lattice polytope; for cubes the solid angles are the simple fractions $\frac{k}{2^n}$, and the local Euler characteristic $e(p)$ turns that sum into one with weight $1$ inside, $\frac12$ on flat faces and $-\chi$ at the end, like Pick's theorem.

For cube sets the rest of the theory can be proved directly, with every term local: the Ehrhart polynomial and its reciprocity in [*The Ehrhart polynomial of a cube set*](cube-ehrhart.md), Reeve's formula and its analogues in every dimension in [*Reeve's and Macdonald's formulas for cube sets*](cube-reeve.md).

*In plain words.* For solids made of unit cubes the fraction of a small ball at a grid point is simply the fraction of the cubes around it that are present. So the weights of *Unit cubes* are these fractions plus a local Euler characteristic.

## Sources

- J. E. Reeve, [On the volume of lattice polyhedra](https://londmathsoc.onlinelibrary.wiley.com/doi/abs/10.1112/plms/s3-7.1.378), Proc. London Math. Soc. (1957). The tetrahedra and Theorem 7, in the form given by [Wikipedia, *Reeve tetrahedra*](https://en.wikipedia.org/wiki/Reeve_tetrahedra).
- E. Ehrhart, *Sur les polyèdres rationnels homothétiques à n dimensions*, C. R. Acad. Sci. Paris (1962). Theorem 3.
- I. G. Macdonald, *The volume of a lattice polyhedron*, Proc. Cambridge Philos. Soc. (1963). Theorem 9.
- I. G. Macdonald, *Polynomials associated with finite cell-complexes*, J. London Math. Soc. (1971). Theorem 4 for unions of polytopes, and the solid angle sums of Theorem 10.
- R. Diaz, Q.-N. Le, S. Robins, [Fourier transforms of polytopes, solid angle sums, and discrete volume](https://arxiv.org/abs/1602.08593). The statement of Theorem 10.
- [An 'odd' formula for the volume of three-dimensional lattice polyhedra](https://link.springer.com/article/10.1007/BF00150027) and [The boundary volume of a lattice polytope](https://arxiv.org/abs/1002.2815): later volume formulas of the same kind.

The results of Ehrhart and Macdonald are stated as the later literature gives them.
