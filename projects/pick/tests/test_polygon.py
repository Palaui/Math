from pick.polygon import (
    boundary_point_count,
    doubled_area,
    interior_point_count,
    is_simple,
    strictly_inside,
)

SQUARE = [(0, 0), (4, 0), (4, 4), (0, 4)]
L_SHAPE = [(0, 0), (6, 0), (6, 2), (2, 2), (2, 5), (0, 5)]


def test_square_counts() -> None:
    assert doubled_area(SQUARE) == 32
    assert boundary_point_count(SQUARE) == 16
    assert interior_point_count(SQUARE) == 9


def test_orientation_does_not_change_area() -> None:
    assert doubled_area(list(reversed(SQUARE))) == 32


def test_triangle_with_points_on_its_edges() -> None:
    triangle = [(0, 0), (6, 0), (0, 3)]
    assert doubled_area(triangle) == 18
    assert boundary_point_count(triangle) == 12
    assert interior_point_count(triangle) == 4


def test_non_convex_polygon_counts() -> None:
    assert doubled_area(L_SHAPE) == 36
    assert boundary_point_count(L_SHAPE) == 22
    assert interior_point_count(L_SHAPE) == 8


def test_points_in_the_notch_are_outside() -> None:
    assert not strictly_inside(L_SHAPE, (4, 4))
    assert not strictly_inside(L_SHAPE, (2, 3))
    assert strictly_inside(L_SHAPE, (1, 3))


def test_primitive_triangles_have_doubled_area_one() -> None:
    for triangle in ([(0, 0), (1, 0), (0, 1)], [(0, 0), (2, 1), (1, 1)], [(0, 0), (3, 2), (1, 1)]):
        assert interior_point_count(triangle) == 0
        assert boundary_point_count(triangle) == 3
        assert doubled_area(triangle) == 1


def test_simple_polygons_are_recognised() -> None:
    assert is_simple(SQUARE)
    assert is_simple(L_SHAPE)
    assert is_simple([(0, 0), (2, 0), (4, 0), (2, 3)])


def test_crossing_and_degenerate_polygons_are_not_simple() -> None:
    assert not is_simple([(0, 0), (4, 4), (4, 0), (0, 4)])
    assert not is_simple([(0, 0), (4, 0), (2, 0), (2, 3)])
    assert not is_simple([(0, 0), (1, 1), (2, 2)])
    assert not is_simple([(0, 0), (4, 0), (4, 4), (2, 0), (0, 4)])
