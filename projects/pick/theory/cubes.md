# Pick's theorem for unit cubes

A solid made of unit lattice cubes has a volume formula in the spirit of Pick's theorem, in every dimension: each lattice point gets a weight that depends only on the cubes around it, and the volume is the sum of the weights minus the Euler characteristic (Theorem 4). Interior points weigh $1$ and points outside weigh $0$.

In the plane every boundary point weighs $\tfrac12$, except where two squares touch only at a corner, and the formula is Pick's theorem, holes included (Corollary 6). In space the boundary weights take six different values (Proposition 7). This is why no formula in the numbers of interior, face and edge points can give the volume of every polycube (Proposition 9), even though one does for boxes (Corollary 8).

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

## Three counts are not enough

For a polycube, call a boundary point a *face point* when the cubes of $P$ around it are exactly the four on one side of a plane, and an *edge point* otherwise; let $I$, $F$, $E$ count interior, face and edge points.

**Corollary 8.** If every edge point of a polycube $P$ weighs $\tfrac14$ and $\chi(P) = 1$, then
$$V(P) = I + \frac{F}{2} + \frac{E}{4} - 1.$$
This holds for every box, and for every slab one cube thick over a polyomino without holes or corner contacts.

*Idea.* Theorem 4 is this formula as soon as every boundary point weighs what the formula gives it.

*Proof.* Face points weigh $\tfrac12$ (Proposition 7), so Theorem 4 becomes the formula. In a box every edge point is a corner or lies on a convex edge, weight $\tfrac14$. In a slab every lattice point lies on its top or bottom; those above or below interior points of the polyomino are face points, the others are corners, convex edge points or inner corners of the slab, all of weight $\tfrac14$. $\square$

**Proposition 9.** No formula $V = aI + bF + cE + d$ with constant $a, b, c, d$ gives the volume of every polycube.

*Idea.* Four small boxes leave only one candidate, the formula of Corollary 8, and a polycube with a concave edge breaks it.

*Proof.* The boxes $1 \times 1 \times 1$, $2 \times 1 \times 1$, $2 \times 2 \times 1$ and $2 \times 2 \times 2$ give four equations (computed below) whose only solution is $a = 1$, $b = \frac12$, $c = \frac14$, $d = -1$. For an L of three cubes two cubes high, $V = 6$ but $I + \frac{F}{2} + \frac{E}{4} - 1 = \frac{11}{2}$: its concave edge has points of weight $\tfrac34$, which the formula counts as $\tfrac14$. $\square$

*Computation.* The counts, also checked in [`test_cubes.py`](../tests/test_cubes.py):

| Polycube | $V$ | $I$ | $F$ | $E$ | Equation |
|---|---|---|---|---|---|
| $1 \times 1 \times 1$ | $1$ | $0$ | $0$ | $8$ | $8c + d = 1$ |
| $2 \times 1 \times 1$ | $2$ | $0$ | $0$ | $12$ | $12c + d = 2$ |
| $2 \times 2 \times 1$ | $4$ | $0$ | $2$ | $16$ | $2b + 16c + d = 4$ |
| $2 \times 2 \times 2$ | $8$ | $1$ | $6$ | $20$ | $a + 6b + 20c + d = 8$ |
| the L | $6$ | $0$ | $2$ | $22$ | $\frac{11}{2} \ne 6$ |

The first two give $c = \frac14$, $d = -1$, then $b = \frac12$ and $a = 1$.

*Remark.* The same happens wherever a weight differs from what the formula assumes: a $2 \times 2 \times 2$ cube without one corner cube has a concave corner of weight $1$ ($V = 7$, the formula gives $\frac{25}{4}$), and a $3 \times 3 \times 1$ ring has $\chi = 0$ ($V = 8$, the formula gives $7$). For general lattice polyhedra the corresponding fact is older: Reeve's tetrahedra show that no formula in the numbers of interior and boundary points gives the volume (*Known generalizations*, [Proposition 6](generalizations.md#proposition-6)).

## Verification

`npm run pick:cubes` checks Theorem 4 on random cube sets in dimensions 2, 3 and 4 (connected or not, with holes and contacts at edges and corners), and lists the weights of Corollary 6 and Proposition 7. The code is [`src/pick/cubes.py`](../src/pick/cubes.py), with exact rational arithmetic.
