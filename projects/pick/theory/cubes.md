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

*Idea.* Each cube and each cell shares itself out equally among its vertices; adding up the shares gives back the volume and the Euler characteristic.

*Proof.* Each cube has $2^n$ vertices and gives $\frac{1}{2^n}$ to each, so the terms $\frac{k(p)}{2^n}$ add up to $V(P)$. Each $d$-cell has $2^d$ vertices and gives $\frac{(-1)^d}{2^d}$ to each, so the terms $e(p)$ add up to $\sum_C (-1)^{\dim C} = \chi(P)$. Adding, $\sum_p w(p) = V(P) + \chi(P)$. $\square$

**Lemma 5.** Points outside $P$ weigh $0$ and points in its interior weigh $1$.

*Proof.* A point outside $P$ is a vertex of no cell or cube of $P$, so both parts of its weight are $0$. A point in the interior is surrounded by $P$: all $2^n$ cubes around it belong to $P$, so $\frac{k(p)}{2^n} = 1$, and so do all the cells it is a vertex of, whose alternating sum $e(p)$ is $0$ (computed below). $\square$

*Computation.* Around an interior point $p$, a $d$-cell with vertex $p$ is chosen by $d$ of the $n$ directions and a sign for each, so there are $\binom{n}{d} 2^d$ of them, and
$$e(p) = \sum_{d=0}^{n} \binom{n}{d} 2^d \cdot \frac{(-1)^d}{2^d} = \sum_{d=0}^{n} \binom{n}{d} (-1)^d = (1 - 1)^n = 0.$$

*Remark.* So only the boundary points carry information beyond $I$, through their weights, and the Euler characteristic plays the part of the $-1$ in Pick's theorem.

## In the plane: Pick again

**Corollary 6.** In $\mathbb{R}^2$ a boundary point weighs $\tfrac12$, except where two squares touch only at that point, where it weighs $0$. Hence a polyomino with no such point satisfies $A = I + \tfrac{B}{2} - \chi$, which for a polyomino without holes is Pick's theorem.

*Idea.* The weight of a point depends only on which of the four squares around it belong to $P$, and there are only four boundary cases.

*Proof.* Up to symmetry, a boundary point has one square of $P$ around it, two adjacent ones, three, or two that touch only at that point. Their weights are $\tfrac12, \tfrac12, \tfrac12$ and $0$ (computed below). With interior points weighing $1$ (Lemma 5), Theorem 4 reads $A = I + \tfrac{B}{2} - \chi$. $\square$

*Computation.* Each case lists the cells with vertex $p$: the point itself, the edges, the squares.

| Around $p$ | Cells | $e(p)$ | $\frac{k}{4}$ | $w(p)$ |
|---|---|---|---|---|
| one square | $1$ point, $2$ edges, $1$ square | $1 - \tfrac22 + \tfrac14 = \tfrac14$ | $\tfrac14$ | $\tfrac12$ |
| two adjacent squares | $1$, $3$, $2$ | $1 - \tfrac32 + \tfrac24 = 0$ | $\tfrac12$ | $\tfrac12$ |
| three squares | $1$, $4$, $3$ | $1 - \tfrac42 + \tfrac34 = -\tfrac14$ | $\tfrac34$ | $\tfrac12$ |
| two squares meeting at $p$ only | $1$, $4$, $2$ | $1 - \tfrac42 + \tfrac24 = -\tfrac12$ | $\tfrac12$ | $0$ |

## In space: six weights

**Proposition 7.** In $\mathbb{R}^3$ the weights of the $254$ boundary configurations take exactly the values $-\tfrac12, 0, \tfrac14, \tfrac12, \tfrac34, 1$.

*Proof.* The weight of a point depends only on which of the eight cubes around it belong to $P$. Leaving out the empty and the full choice, there are $2^8 - 2 = 254$ boundary configurations; the proof is a computer enumeration of all of them, `boundary_weight_census` in [`cubes.py`](../src/pick/cubes.py), repeated by `npm run pick:cubes`. $\square$

*Computation.* Where each weight occurs, with the two parts of the weight worked out:

| Around $p$ | $k$ | $e(p)$ | $w(p)$ |
|---|---|---|---|
| a corner of a box | $1$ | $\tfrac18$ | $\tfrac14$ |
| a point on a convex edge | $2$ | $0$ | $\tfrac14$ |
| the inner corner of an L-shaped slab | $3$ | $-\tfrac18$ | $\tfrac14$ |
| a point inside a flat face | $4$ | $0$ | $\tfrac12$ |
| a point on a concave edge, where the solid bends inwards | $6$ | $0$ | $\tfrac34$ |
| a concave corner, such as the missing corner of a $2 \times 2 \times 2$ cube | $7$ | $\tfrac18$ | $1$ |
| an edge shared by two cubes and nothing else around it | $2$ | $-\tfrac14$ | $0$ |
| a point shared by two cubes only at a corner | $2$ | $-\tfrac34$ | $-\tfrac12$ |

For a corner of a box, for instance, the cells with vertex $p$ are the point, $3$ edges, $3$ squares and the cube: $e = 1 - \tfrac32 + \tfrac34 - \tfrac18 = \tfrac18$, and $w = \tfrac18 + \tfrac18 = \tfrac14$.

## The three-count formula

For a polycube, call a boundary point a *face point* when the cubes of $P$ around it are exactly the four on one side of a plane, and an *edge point* otherwise; let $I$, $F$, $E$ count interior, face and edge points.

**Corollary 8.** If every edge point of a polycube $P$ weighs $\tfrac14$ and $\chi(P) = 1$, then
$$V(P) = I + \frac{F}{2} + \frac{E}{4} - 1.$$
This holds for every box, and for every slab one cube thick over a polyomino without holes or corner contacts.

*Idea.* Theorem 4 is the formula as soon as every boundary point weighs what the formula gives it.

*Proof.* Face points weigh $\tfrac12$ (Proposition 7), so Theorem 4 becomes the formula. In a box every edge point is a corner or lies on a convex edge, weight $\tfrac14$. In a slab every lattice point lies on its top or bottom; those above or below interior points of the polyomino are face points, the others are corners, convex edge points or inner corners of the slab, all of weight $\tfrac14$. $\square$

**Proposition 9.** The three-count formula fails for an L of three cubes two cubes high, for a $2 \times 2 \times 2$ cube without one corner cube, and for a $3 \times 3 \times 1$ ring.

*Proof.* In each, one condition of Corollary 8 breaks: the L has a concave edge, whose points weigh $\tfrac34$; the cube without a corner has a concave corner, weight $1$; the ring has a hole, $\chi = 0$. The counts below show the formula missing the volume; they are checked in [`test_cubes.py`](../tests/test_cubes.py). $\square$

*Computation.*

| Polycube | $V$ | $I$ | $F$ | $E$ | $I + \frac{F}{2} + \frac{E}{4} - 1$ |
|---|---|---|---|---|---|
| the L | $6$ | $0$ | $2$ | $22$ | $\tfrac{11}{2}$ |
| the cube without a corner | $7$ | $0$ | $3$ | $23$ | $\tfrac{25}{4}$ |
| the ring | $8$ | $0$ | $0$ | $32$ | $7$ |

## What the counts show

So no formula $V = aI + bF + cE + d$ holds for all polycubes: the edge points carry weights that the three counts can't tell apart. This matches what is known for general lattice polyhedra, where Reeve's tetrahedra (1957) show that no formula in the numbers of interior and boundary points alone gives the volume.

## Checked by computation

`npm run pick:cubes` checks Theorem 4 on random cube sets in dimensions 2, 3 and 4 (connected or not, with holes and contacts at edges and corners), counts how often the three-count formula holds on random polycubes, and lists the weights of Corollary 6 and Proposition 7. The code is [`src/pick/cubes.py`](../src/pick/cubes.py), exact rational arithmetic throughout.

## Open questions

Where to go from here is asked in [CONCEPT_PickGeneralization](../../../design/Concepts/CONCEPT_PickGeneralization.md).
