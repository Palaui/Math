from collections.abc import Sequence
from fractions import Fraction
from itertools import product

from pick.cubes import CubeSet, Point, euler_characteristic, lattice_points, point_kind
from pick.polygon import Polygon, boundary_point_count, doubled_area, interior_point_count

Tetrahedron = tuple[Point, Point, Point, Point]

CYCLE = ((0, 0), (0, 1), (1, 1), (1, 0))


def dilate(cubes: CubeSet, factor: int) -> CubeSet:
    dimension = len(next(iter(cubes)))
    return frozenset(
        tuple(factor * coordinate + step for coordinate, step in zip(cube, steps, strict=True))
        for cube in cubes
        for steps in product(range(factor), repeat=dimension)
    )


def interior_and_boundary(cubes: CubeSet) -> tuple[int, int]:
    kinds = [point_kind(point, cubes) for point in lattice_points(cubes)]
    interior = kinds.count("interior")
    return interior, len(kinds) - interior


def ehrhart_count(cubes: CubeSet, factor: int) -> int:
    return len(lattice_points(dilate(cubes, factor)))


def interior_count(cubes: CubeSet, factor: int) -> int:
    return interior_and_boundary(dilate(cubes, factor))[0]


def cubes_around_cell(cell: Point) -> list[Point]:
    choices = [
        ((coordinate - 1) // 2,) if coordinate % 2 else (coordinate // 2 - 1, coordinate // 2)
        for coordinate in cell
    ]
    return [tuple(cube) for cube in product(*choices)]


def boundary_euler_characteristic(cubes: CubeSet) -> int:
    cells = {
        tuple(2 * coordinate + step for coordinate, step in zip(cube, steps, strict=True))
        for cube in cubes
        for steps in product((0, 1, 2), repeat=len(cube))
    }
    return sum(
        (-1) ** sum(coordinate % 2 for coordinate in cell)
        for cell in cells
        if not all(around in cubes for around in cubes_around_cell(cell))
    )


def octants(point: Point) -> list[Point]:
    return [
        tuple(coordinate + step for coordinate, step in zip(point, steps, strict=True))
        for steps in product((-1, 0), repeat=3)
    ]


def face_connected(cells: list[Point]) -> bool:
    if not cells:
        return True
    remaining = set(cells[1:])
    frontier = [cells[0]]
    while frontier:
        current = frontier.pop()
        neighbours = {
            other
            for other in remaining
            if sum(abs(a - b) for a, b in zip(current, other, strict=True)) == 1
        }
        remaining -= neighbours
        frontier.extend(neighbours)
    return not remaining


def pinched_edge(point: Point, cubes: CubeSet) -> bool:
    for axis, side in product(range(3), (-1, 0)):
        others = [index for index in range(3) if index != axis]
        pattern: list[bool] = []
        for first, second in CYCLE:
            cube = list(point)
            cube[axis] += side
            cube[others[0]] += first - 1
            cube[others[1]] += second - 1
            pattern.append(tuple(cube) in cubes)
        if pattern in ([True, False, True, False], [False, True, False, True]):
            return True
    return False


def is_manifold(cubes: CubeSet) -> bool:
    for point in lattice_points(cubes):
        around = octants(point)
        inside = [cube for cube in around if cube in cubes]
        outside = [cube for cube in around if cube not in cubes]
        if not (face_connected(inside) and face_connected(outside)):
            return False
        if pinched_edge(point, cubes):
            return False
    return True


def interpolate(samples: Sequence[tuple[int, int]], at: int) -> Fraction:
    total = Fraction(0)
    for index, (x, y) in enumerate(samples):
        term = Fraction(y)
        for other, (x_other, _) in enumerate(samples):
            if other != index:
                term *= Fraction(at - x_other, x - x_other)
        total += term
    return total


def ehrhart_coefficients(cubes: CubeSet) -> list[Fraction]:
    samples = [(factor, ehrhart_count(cubes, factor)) for factor in range(1, 5)]
    values = [interpolate(samples, at) for at in range(4)]
    constant = values[0]
    third = (values[3] - 3 * values[2] + 3 * values[1] - constant) / 6
    second = (values[2] - 2 * values[1] + constant) / 2 - 3 * third
    first = values[1] - constant - second - third
    return [constant, first, second, third]


def reeve_volume(cubes: CubeSet) -> Fraction:
    interior, boundary = interior_and_boundary(cubes)
    interior_doubled, boundary_doubled = interior_and_boundary(dilate(cubes, 2))
    return Fraction(
        2 * interior_doubled
        + boundary_doubled
        - 2 * (2 * interior + boundary)
        + 2 * euler_characteristic(cubes)
        - boundary_euler_characteristic(cubes),
        12,
    )


def volume_from_two_counts(
    interior: int, boundary: int, doubled_count: int, euler: int
) -> Fraction:
    return Fraction(doubled_count - 2 * interior - 3 * boundary + 3 * euler, 6)


def manifold_volume(cubes: CubeSet) -> Fraction:
    interior, boundary = interior_and_boundary(cubes)
    return volume_from_two_counts(
        interior, boundary, ehrhart_count(cubes, 2), euler_characteristic(cubes)
    )


def surface_area(cubes: CubeSet) -> int:
    return sum(
        tuple(coordinate + (step if index == axis else 0) for index, coordinate in enumerate(cube))
        not in cubes
        for cube in cubes
        for axis in range(len(cube))
        for step in (-1, 1)
    )


def reeve_tetrahedron(height: int) -> Tetrahedron:
    return ((0, 0, 0), (1, 0, 0), (0, 1, 0), (1, 1, height))


def determinant(rows: Sequence[Sequence[int]]) -> int:
    (a, b, c), (d, e, f), (g, h, i) = rows
    return a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g)


def tetrahedron_counts(tetrahedron: Tetrahedron, factor: int) -> tuple[int, int]:
    corners = [tuple(factor * coordinate for coordinate in vertex) for vertex in tetrahedron]
    origin = corners[0]
    edges = [[corner[axis] - origin[axis] for axis in range(3)] for corner in corners[1:]]
    volume = determinant(edges)
    low = [min(corner[axis] for corner in corners) for axis in range(3)]
    high = [max(corner[axis] for corner in corners) for axis in range(3)]
    interior = boundary = 0
    for point in product(*(range(low[axis], high[axis] + 1) for axis in range(3))):
        offset = [point[axis] - origin[axis] for axis in range(3)]
        weights: list[int] = []
        for replaced in range(3):
            rows = [offset if index == replaced else edges[index] for index in range(3)]
            weights.append(determinant(rows))
        weights.append(volume - sum(weights))
        signed = [weight * (1 if volume > 0 else -1) for weight in weights]
        if min(signed) < 0:
            continue
        if min(signed) == 0:
            boundary += 1
        else:
            interior += 1
    return interior, boundary


def convex_volume_of_tetrahedron(tetrahedron: Tetrahedron) -> Fraction:
    interior, boundary = tetrahedron_counts(tetrahedron, 1)
    return volume_from_two_counts(interior, boundary, sum(tetrahedron_counts(tetrahedron, 2)), 1)


def tetrahedron_volume(tetrahedron: Tetrahedron) -> Fraction:
    origin = tetrahedron[0]
    edges = [[vertex[axis] - origin[axis] for axis in range(3)] for vertex in tetrahedron[1:]]
    return Fraction(abs(determinant(edges)), 6)


def reeve_volume_of_tetrahedron(tetrahedron: Tetrahedron) -> Fraction:
    interior, boundary = tetrahedron_counts(tetrahedron, 1)
    interior_doubled, boundary_doubled = tetrahedron_counts(tetrahedron, 2)
    return Fraction(
        2 * interior_doubled + boundary_doubled - 2 * (2 * interior + boundary) + 2 * 1 - 2, 12
    )


def dilate_polygon(polygon: Polygon, factor: int) -> Polygon:
    return [(factor * x, factor * y) for x, y in polygon]


def polygon_ehrhart_count(polygon: Polygon, factor: int) -> int:
    dilated = dilate_polygon(polygon, factor)
    return interior_point_count(dilated) + boundary_point_count(dilated)


def polygon_ehrhart_holds(polygon: Polygon, factors: Sequence[int]) -> bool:
    area = Fraction(doubled_area(polygon), 2)
    boundary = boundary_point_count(polygon)
    return all(
        polygon_ehrhart_count(polygon, factor)
        == area * factor * factor + Fraction(boundary, 2) * factor + 1
        for factor in factors
    )
