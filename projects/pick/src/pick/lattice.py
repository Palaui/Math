from math import gcd

type Point = tuple[int, int]


def cross(origin: Point, first: Point, second: Point) -> int:
    return (first[0] - origin[0]) * (second[1] - origin[1]) - (first[1] - origin[1]) * (
        second[0] - origin[0]
    )


def lattice_points_on_segment_excluding_end(start: Point, end: Point) -> int:
    return gcd(end[0] - start[0], end[1] - start[1])


def lies_on_segment(point: Point, start: Point, end: Point) -> bool:
    if cross(start, end, point) != 0:
        return False
    return min(start[0], end[0]) <= point[0] <= max(start[0], end[0]) and min(
        start[1], end[1]
    ) <= point[1] <= max(start[1], end[1])


def segments_intersect(first: tuple[Point, Point], second: tuple[Point, Point]) -> bool:
    a, b = first
    c, d = second
    side_c = cross(a, b, c)
    side_d = cross(a, b, d)
    side_a = cross(c, d, a)
    side_b = cross(c, d, b)
    if side_c * side_d < 0 and side_a * side_b < 0:
        return True
    return (
        lies_on_segment(c, a, b)
        or lies_on_segment(d, a, b)
        or lies_on_segment(a, c, d)
        or lies_on_segment(b, c, d)
    )
