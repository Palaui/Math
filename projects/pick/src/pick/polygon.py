from collections.abc import Sequence

from pick.lattice import (
    Point,
    cross,
    lattice_points_on_segment_excluding_end,
    lies_on_segment,
    segments_intersect,
)

type Polygon = Sequence[Point]


def edges(polygon: Polygon) -> list[tuple[Point, Point]]:
    return [(polygon[index], polygon[(index + 1) % len(polygon)]) for index in range(len(polygon))]


def doubled_area(polygon: Polygon) -> int:
    signed = sum(start[0] * end[1] - end[0] * start[1] for start, end in edges(polygon))
    return abs(signed)


def boundary_point_count(polygon: Polygon) -> int:
    return sum(lattice_points_on_segment_excluding_end(start, end) for start, end in edges(polygon))


def on_boundary(polygon: Polygon, point: Point) -> bool:
    return any(lies_on_segment(point, start, end) for start, end in edges(polygon))


def strictly_inside(polygon: Polygon, point: Point) -> bool:
    if on_boundary(polygon, point):
        return False
    x, y = point
    inside = False
    for start, end in edges(polygon):
        if (start[1] > y) != (end[1] > y):
            crossing_numerator = (end[0] - start[0]) * (y - start[1])
            crossing_denominator = end[1] - start[1]
            offset = x - start[0]
            if crossing_denominator > 0:
                crosses_right = offset * crossing_denominator < crossing_numerator
            else:
                crosses_right = offset * crossing_denominator > crossing_numerator
            if crosses_right:
                inside = not inside
    return inside


def interior_point_count(polygon: Polygon) -> int:
    xs = [x for x, _ in polygon]
    ys = [y for _, y in polygon]
    return sum(
        1
        for x in range(min(xs) + 1, max(xs))
        for y in range(min(ys) + 1, max(ys))
        if strictly_inside(polygon, (x, y))
    )


def folds_back(previous: Point, corner: Point, following: Point) -> bool:
    if cross(corner, previous, following) != 0:
        return False
    return (previous[0] - corner[0]) * (following[0] - corner[0]) + (previous[1] - corner[1]) * (
        following[1] - corner[1]
    ) > 0


def is_simple(polygon: Polygon) -> bool:
    size = len(polygon)
    if size < 3 or len(set(polygon)) != size or doubled_area(polygon) == 0:
        return False
    if any(
        folds_back(polygon[index - 1], polygon[index], polygon[(index + 1) % size])
        for index in range(size)
    ):
        return False
    polygon_edges = edges(polygon)
    return not any(
        segments_intersect(polygon_edges[first], polygon_edges[second])
        for first in range(size)
        for second in range(first + 2, size)
        if not (first == 0 and second == size - 1)
    )
