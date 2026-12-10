from fractions import Fraction

from pick.cubes import box
from pick.ehrhart import (
    boundary_euler_characteristic,
    convex_volume_of_tetrahedron,
    dilate,
    ehrhart_coefficients,
    interior_and_boundary,
    is_manifold,
    manifold_volume,
    polygon_ehrhart_holds,
    reeve_tetrahedron,
    reeve_volume,
    reeve_volume_of_tetrahedron,
    surface_area,
    tetrahedron_counts,
    tetrahedron_volume,
)

RING = box(3, 3, 1) - {(1, 1, 0)}
EDGE_TOUCH = frozenset({(0, 0, 0), (1, 1, 0)})
CORNER_TOUCH = frozenset({(0, 0, 0), (1, 1, 1)})


def test_dilating_a_cube_gives_a_box() -> None:
    assert dilate(box(1, 1, 1), 3) == box(3, 3, 3)


def test_ehrhart_polynomial_of_a_box() -> None:
    assert ehrhart_coefficients(box(2, 3, 4)) == [1, 9, 26, 24]


def test_ehrhart_constant_term_is_the_euler_characteristic() -> None:
    assert ehrhart_coefficients(RING)[0] == 0
    assert ehrhart_coefficients(RING)[3] == 8


def test_boundary_euler_characteristic() -> None:
    assert boundary_euler_characteristic(box(2, 2, 2)) == 2
    assert boundary_euler_characteristic(RING) == 0
    assert boundary_euler_characteristic(CORNER_TOUCH) == 3


def test_manifolds() -> None:
    assert is_manifold(box(2, 3, 1))
    assert is_manifold(RING)
    assert not is_manifold(EDGE_TOUCH)
    assert not is_manifold(CORNER_TOUCH)


def test_reeve_formula_holds_even_without_a_manifold() -> None:
    for cubes in (box(2, 3, 4), RING, EDGE_TOUCH, CORNER_TOUCH):
        assert reeve_volume(cubes) == len(cubes)


def test_manifold_formula_needs_a_manifold() -> None:
    assert manifold_volume(RING) == 8
    assert manifold_volume(CORNER_TOUCH) != 2


def test_reeve_tetrahedra_have_four_lattice_points_and_any_volume() -> None:
    for height in (1, 2, 7):
        tetrahedron = reeve_tetrahedron(height)
        assert tetrahedron_counts(tetrahedron, 1) == (0, 4)
        assert tetrahedron_volume(tetrahedron) == Fraction(height, 6)
        assert reeve_volume_of_tetrahedron(tetrahedron) == Fraction(height, 6)
        assert convex_volume_of_tetrahedron(tetrahedron) == Fraction(height, 6)
        assert tetrahedron_counts(tetrahedron, 2) == (height - 1, 10)


def test_counts_of_a_doubled_corner_tetrahedron() -> None:
    assert tetrahedron_counts(((0, 0, 0), (1, 0, 0), (0, 1, 0), (0, 0, 1)), 2) == (0, 10)


def test_interior_and_boundary_of_a_box() -> None:
    assert interior_and_boundary(box(3, 3, 3)) == (8, 56)


def test_ehrhart_polynomial_of_a_lattice_triangle() -> None:
    assert polygon_ehrhart_holds([(0, 0), (4, 1), (1, 3)], (1, 2, 3, 4))


def test_second_coefficient_is_half_the_surface() -> None:
    for cubes in (box(2, 3, 4), RING, CORNER_TOUCH):
        assert ehrhart_coefficients(cubes)[2] == Fraction(surface_area(cubes), 2)
