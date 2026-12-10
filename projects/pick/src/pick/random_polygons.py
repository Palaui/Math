from random import Random

from pick.lattice import Point, cross, segments_intersect


def has_three_collinear(points: list[Point]) -> bool:
    return any(
        cross(points[first], points[second], points[third]) == 0
        for first in range(len(points))
        for second in range(first + 1, len(points))
        for third in range(second + 1, len(points))
    )


def random_points_in_general_position(rng: Random, count: int, size: int) -> list[Point]:
    while True:
        points = list({(rng.randint(0, size), rng.randint(0, size)) for _ in range(count)})
        if len(points) == count and not has_three_collinear(points):
            return points


def first_crossing(points: list[Point]) -> tuple[int, int] | None:
    size = len(points)
    for first in range(size):
        for second in range(first + 2, size):
            if first == 0 and second == size - 1:
                continue
            first_edge = (points[first], points[first + 1])
            second_edge = (points[second], points[(second + 1) % size])
            if segments_intersect(first_edge, second_edge):
                return first, second
    return None


def untangle(points: list[Point]) -> list[Point]:
    polygon = list(points)
    while (crossing := first_crossing(polygon)) is not None:
        first, second = crossing
        polygon[first + 1 : second + 1] = reversed(polygon[first + 1 : second + 1])
    return polygon


def random_lattice_polygon(rng: Random, vertex_count: int, size: int) -> list[Point]:
    points = random_points_in_general_position(rng, vertex_count, size)
    rng.shuffle(points)
    return untangle(points)
