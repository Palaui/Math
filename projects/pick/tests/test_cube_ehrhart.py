from fractions import Fraction

from pick.cubes import box
from pick.ehrhart import (
    count_from_cells,
    edge_counts,
    edge_weight_census,
    ehrhart_coefficients_from_cells,
    ehrhart_count,
    face_vector,
    interior_count,
    interior_count_from_cells,
    is_locally_flat,
    linear_coefficient_from_edges,
    local_coefficients,
    point_alternating_census,
)

RING = box(3, 3, 1) - {(1, 1, 0)}
EDGE_TOUCH = frozenset({(0, 0, 0), (1, 1, 0)})
L_PRISM = frozenset((x, y, z) for x, y in ((0, 0), (1, 0), (0, 1)) for z in range(2))


def test_face_vector_of_a_cube() -> None:
    assert face_vector(box(1, 1, 1)) == [8, 12, 6, 1]


def test_lattice_points_come_from_open_cells() -> None:
    for cubes in (box(2, 3, 4), RING, EDGE_TOUCH, L_PRISM):
        for factor in (1, 2, 3):
            assert count_from_cells(cubes, factor) == ehrhart_count(cubes, factor)
            assert interior_count_from_cells(cubes, factor) == interior_count(cubes, factor)


def test_coefficients_of_a_box() -> None:
    assert ehrhart_coefficients_from_cells(box(2, 3, 4)) == [1, 9, 26, 24]
    assert local_coefficients(box(2, 3, 4)) == [1, 9, 26, 24]


def test_coefficients_in_the_plane() -> None:
    l_tromino = frozenset({(0, 0), (1, 0), (0, 1)})
    assert local_coefficients(l_tromino) == [1, 4, 3]


def test_linear_coefficient_from_edges() -> None:
    assert linear_coefficient_from_edges(box(2, 3, 4)) == 9
    assert edge_counts(L_PRISM)["concave"] == 2
    assert linear_coefficient_from_edges(L_PRISM) == ehrhart_coefficients_from_cells(L_PRISM)[1]
    assert edge_counts(EDGE_TOUCH)["pinched"] == 1
    assert (
        linear_coefficient_from_edges(EDGE_TOUCH) == ehrhart_coefficients_from_cells(EDGE_TOUCH)[1]
    )


def test_edge_weights() -> None:
    weights = {
        sum(choice): value for choice, value in edge_weight_census().items() if sum(choice) != 2
    }
    assert weights == {1: (Fraction(1, 4), 0), 3: (Fraction(-1, 4), 0), 4: (Fraction(0), 1)}
    pinched = edge_weight_census()[(True, False, True, False)]
    assert pinched == (Fraction(-1, 2), -1)


def test_manifold_points_have_alternating_sum_zero() -> None:
    census = point_alternating_census()
    assert census[(True, 0)] == 126
    assert all(value == 0 for manifold, value in census if manifold)


def test_locally_flat() -> None:
    assert is_locally_flat(RING)
    assert not is_locally_flat(EDGE_TOUCH)
