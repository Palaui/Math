# Pick's theorem for unit cubes

Marc's question: for a solid made of unit lattice cubes, is the volume $I + \tfrac{F}{2} + \tfrac{E}{4} - 1$, counting lattice points inside, on faces, and on edges and corners? It is for boxes and for slabs one cube thick, but not in general. What does hold, in every dimension, is a formula with one weight per lattice point that depends only on the cubes around it, and the Euler characteristic in place of the $-1$. In the plane every boundary weight is $\tfrac12$, which is why Pick's theorem exists there; in space the weights take six values, which is why no formula with three counts can.

## Definitions

**Definition 1 (cube set).** A *cube set* $P \subset \mathbb{R}^n$ is a finite union of unit lattice cubes $a + [0,1]^n$, $a \in \mathbb{Z}^n$. Its volume $V(P)$ is the number of its cubes. A *polycube* is a cube set in $\mathbb{R}^3$.

**Definition 2 (cells).** The cells of $P$ are the faces of all dimensions $d = 0, \dots, n$ of its cubes: vertices, edges, squares, and so on up to the cubes. A $d$-cell has $2^d$ vertices. The Euler characteristic of $P$ is $\chi(P) = \sum_{\text{cells } C} (-1)^{\dim C}$; it is the topological one, so $\chi = 1$ for a solid without holes or cavities.

**Definition 3 (weight).** For a lattice point $p$, let $k(p)$ be the number of the $2^n$ cubes with vertex $p$ that belong to $P$, and
$$e(p) = \sum_{\text{cells } C \ni p \text{ as a vertex}} \frac{(-1)^{\dim C}}{2^{\dim C}}.$$
The *weight* of $p$ is $w(p) = e(p) + \dfrac{k(p)}{2^n}$.

## A formula that always holds

**Theorem 4.** For every cube set $P$ in any dimension,
$$V(P) = \sum_{p \in \mathbb{Z}^n} w(p) - \chi(P).$$

*Proof.* Each cube has $2^n$ vertices, so $\sum_p k(p) = 2^n V(P)$. Each $d$-cell has $2^d$ vertices, so $\sum_p e(p) = \sum_C (-1)^{\dim C} = \chi(P)$. Adding, $\sum_p w(p) = V(P) + \chi(P)$. $\square$

**Lemma 5.** Points outside $P$ weigh $0$ and points in its interior weigh $1$.

*Proof.* Outside, no cell contains $p$ and $k(p) = 0$. Inside, $p$ is a vertex of $\binom{n}{d} 2^d$ cells of dimension $d$, so $e(p) = \sum_d \binom{n}{d}(-1)^d = 0$, and $k(p) = 2^n$. $\square$

So only the boundary points carry information beyond $I$, through their weights, and the Euler characteristic plays the part of the $-1$ in Pick's theorem.

## In the plane: Pick again

**Corollary 6.** In $\mathbb{R}^2$ a boundary point weighs $\tfrac12$, except where two squares touch only at that point, where it weighs $0$. Hence a polyomino with no such point satisfies $A = I + \tfrac{B}{2} - \chi$, which for a polyomino without holes is Pick's theorem.

*Proof.* Up to symmetry the boundary configurations are: one square, $e = 1 - \tfrac22 + \tfrac14 = \tfrac14$; two adjacent squares, $e = 1 - \tfrac32 + \tfrac24 = 0$; three squares, $e = 1 - \tfrac42 + \tfrac34 = -\tfrac14$; two squares touching at a corner, $e = 1 - \tfrac42 + \tfrac24 = -\tfrac12$. Adding $\tfrac{k}{4}$ gives $\tfrac12, \tfrac12, \tfrac12, 0$. $\square$

## In space: six weights

**Proposition 7.** In $\mathbb{R}^3$ the weights of the $254$ boundary configurations take exactly the values $-\tfrac12, 0, \tfrac14, \tfrac12, \tfrac34, 1$. Typical examples:

| Weight | Where |
|---|---|
| $\tfrac14$ | a corner of a box ($k = 1$), a point on a convex edge ($k = 2$), the inner corner of an L-shaped slab ($k = 3$) |
| $\tfrac12$ | a point inside a flat face ($k = 4$), and some saddle points |
| $\tfrac34$ | a point on a concave edge, where the solid bends inwards ($k = 6$) |
| $1$ | a concave corner, such as the missing corner of a $2 \times 2 \times 2$ cube ($k = 7$) |
| $0$ | a point of an edge shared by two cubes and nothing else around it ($k = 2$) |
| $-\tfrac12$ | a point shared by two cubes only at a corner ($k = 2$) |

*Proof.* By listing all $2^8 - 2$ configurations of the eight cubes around a point (`boundary_weight_census` in [`cubes.py`](../src/pick/cubes.py)). $\square$

## The three-count formula

For a polycube, call a boundary point a *face point* when the cubes of $P$ around it are exactly the four on one side of a plane, and an *edge point* otherwise; let $I$, $F$, $E$ count interior, face and edge points.

**Corollary 8.** If every edge point of a polycube $P$ weighs $\tfrac14$ and $\chi(P) = 1$, then
$$V(P) = I + \frac{F}{2} + \frac{E}{4} - 1.$$
This holds for every box, and for every slab one cube thick over a polyomino without holes or corner contacts.

*Proof.* Face points weigh $\tfrac12$ (Proposition 7), so Theorem 4 becomes the formula. In a box every edge point is a corner or lies on a convex edge, weight $\tfrac14$. In a slab every lattice point lies on its top or bottom; those above or below interior points of the polyomino are face points, the others are corners, convex edge points or inner corners of the slab, all of weight $\tfrac14$. $\square$

**Proposition 9.** The three-count formula fails in general:

| Polycube | $V$ | $I + \frac{F}{2} + \frac{E}{4} - 1$ | Why |
|---|---|---|---|
| an L of three cubes, two cubes high | $6$ | $\tfrac{11}{2}$ | a concave edge point, weight $\tfrac34$ |
| a $2 \times 2 \times 2$ cube without one corner cube | $7$ | $\tfrac{25}{4}$ | a concave corner, weight $1$ |
| a $3 \times 3 \times 1$ ring | $8$ | $7$ | a hole: $\chi = 0$ |

*Proof.* Direct counts, checked in [`test_cubes.py`](../tests/test_cubes.py). $\square$

So no formula $V = aI + bF + cE + d$ holds for all polycubes: the edge points carry weights that the three counts can't tell apart. This matches what is known for general lattice polyhedra, where Reeve's tetrahedra (1957) show that no formula in the numbers of interior and boundary points alone gives the volume.

## Checked by computation

`npm run pick:cubes` checks Theorem 4 on random cube sets in dimensions 2, 3 and 4 (connected or not, with holes and contacts at edges and corners), counts how often the three-count formula holds on random polycubes, and lists the weights of Propositions 6 and 7. The code is [`src/pick/cubes.py`](../src/pick/cubes.py), exact rational arithmetic throughout.

## Open questions

Where to go from here is asked in [CONCEPT_PickGeneralization](../../../design/Concepts/CONCEPT_PickGeneralization.md).
