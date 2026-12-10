from collections import Counter
from fractions import Fraction

from pick.check_cubes import identity_failures
from pick.cubes import (
    CubeSet,
    boundary_weight_census,
    box,
    euler_characteristic,
    lattice_points,
    point_kind,
    three_count_formula,
    weight,
    weighted_count,
)

L_SHAPE = frozenset({(0, 0), (1, 0), (0, 1)})
RING = box(3, 3, 1) - {(1, 1, 0)}
L_PRISM = frozenset((x, y, z) for x, y in L_SHAPE for z in range(2))
CUBE_WITHOUT_CORNER = box(2, 2, 2) - {(1, 1, 1)}
EDGE_TOUCH = frozenset({(0, 0, 0), (1, 1, 0)})


def satisfies_identity(cubes: CubeSet) -> bool:
    return weighted_count(cubes) - euler_characteristic(cubes) == len(cubes)


def test_euler_characteristic_of_known_shapes() -> None:
    assert euler_characteristic(box(3, 4, 5)) == 1
    assert euler_characteristic(RING) == 0
    assert euler_characteristic(frozenset({(0, 0, 0), (2, 0, 0)})) == 2
    assert euler_characteristic(box(3, 3, 3) - {(1, 1, 1)}) == 2


def test_weights_of_typical_points_in_three_dimensions() -> None:
    cube = box(2, 2, 2)
    assert weight((1, 1, 1), cube) == 1
    assert weight((1, 1, 0), cube) == Fraction(1, 2)
    assert weight((1, 0, 0), cube) == Fraction(1, 4)
    assert weight((0, 0, 0), cube) == Fraction(1, 4)
    assert weight((1, 1, 1), L_PRISM) == Fraction(3, 4)
    assert weight((1, 1, 1), CUBE_WITHOUT_CORNER) == 1
    assert weight((1, 1, 0), EDGE_TOUCH) == 0


def test_every_boundary_point_weighs_one_half_in_the_plane_unless_squares_only_touch_at_it() -> (
    None
):
    assert boundary_weight_census(2) == {Fraction(1, 2): 12, Fraction(0): 2}


def test_three_dimensional_weights_take_six_values() -> None:
    census = boundary_weight_census(3)
    assert sorted(census) == [Fraction(-1, 2), 0, Fraction(1, 4), Fraction(1, 2), Fraction(3, 4), 1]
    assert census.total() == 254


def test_identity_on_handmade_shapes() -> None:
    for cubes in [
        box(1, 1, 1),
        box(3, 4, 5),
        RING,
        L_PRISM,
        CUBE_WITHOUT_CORNER,
        EDGE_TOUCH,
        L_SHAPE,
    ]:
        assert satisfies_identity(cubes)


def test_identity_on_random_sets_in_dimensions_two_to_four() -> None:
    for dimension, max_size in [(2, 20), (3, 20), (4, 8)]:
        assert identity_failures(seed=3, count=40, dimension=dimension, max_size=max_size) == 0


def test_point_kinds() -> None:
    cube = box(2, 2, 2)
    assert point_kind((1, 1, 1), cube) == "interior"
    assert point_kind((1, 1, 0), cube) == "face"
    assert point_kind((1, 0, 0), cube) == "edge"
    assert point_kind((5, 5, 5), cube) == "outside"


def test_three_count_formula_holds_for_boxes_and_slabs() -> None:
    for cubes in [box(1, 1, 1), box(2, 1, 1), box(2, 2, 2), box(3, 4, 5), box(5, 3, 1)]:
        assert three_count_formula(cubes) == len(cubes)
    assert three_count_formula(frozenset((x, y, 0) for x, y in L_SHAPE)) == 3


def test_three_count_formula_fails_at_concave_edges_corners_and_holes() -> None:
    assert three_count_formula(L_PRISM) == Fraction(11, 2)
    assert three_count_formula(CUBE_WITHOUT_CORNER) == Fraction(25, 4)
    assert three_count_formula(RING) == 7


def test_four_boxes_leave_one_linear_formula_and_the_l_breaks_it() -> None:
    def counts(cubes: CubeSet) -> tuple[int, int, int]:
        kinds = Counter(point_kind(point, cubes) for point in lattice_points(cubes))
        return kinds["interior"], kinds["face"], kinds["edge"]

    assert [counts(box(*sizes)) for sizes in ((1, 1, 1), (2, 1, 1), (2, 2, 1), (2, 2, 2))] == [
        (0, 0, 8),
        (0, 0, 12),
        (0, 2, 16),
        (1, 6, 20),
    ]
    edge_weight = Fraction(2 - 1, 12 - 8)
    constant = 1 - 8 * edge_weight
    face_weight = (4 - 16 * edge_weight - constant) / 2
    interior_weight = 8 - 6 * face_weight - 20 * edge_weight - constant
    assert (interior_weight, face_weight, edge_weight, constant) == (
        1,
        Fraction(1, 2),
        Fraction(1, 4),
        -1,
    )
    assert counts(L_PRISM) == (0, 2, 22)
    assert three_count_formula(L_PRISM) == Fraction(11, 2)
