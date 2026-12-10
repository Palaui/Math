from collections import Counter
from collections.abc import Iterable, Iterator
from fractions import Fraction
from itertools import product
from random import Random
from typing import Literal

Point = tuple[int, ...]
CubeSet = frozenset[Point]
PointKind = Literal["outside", "interior", "face", "edge"]


def corner_offsets(dimension: int) -> Iterator[Point]:
    return product((0, 1), repeat=dimension)


def cubes_at(point: Point) -> list[Point]:
    return [
        tuple(coordinate - offset for coordinate, offset in zip(point, offsets, strict=True))
        for offsets in corner_offsets(len(point))
    ]


def lattice_points(cubes: Iterable[Point]) -> set[Point]:
    return {
        tuple(coordinate + offset for coordinate, offset in zip(cube, offsets, strict=True))
        for cube in cubes
        for offsets in corner_offsets(len(cube))
    }


def cubes_of_cell(point: Point, directions: Point) -> list[Point]:
    choices = [
        (coordinate - 1,)
        if direction < 0
        else (coordinate,)
        if direction > 0
        else (coordinate - 1, coordinate)
        for coordinate, direction in zip(point, directions, strict=True)
    ]
    return list(product(*choices))


def local_euler(point: Point, cubes: CubeSet) -> Fraction:
    total = Fraction(0)
    for directions in product((-1, 0, 1), repeat=len(point)):
        cell_dimension = sum(1 for direction in directions if direction != 0)
        if any(cube in cubes for cube in cubes_of_cell(point, directions)):
            total += Fraction((-1) ** cell_dimension, 2**cell_dimension)
    return total


def weight(point: Point, cubes: CubeSet) -> Fraction:
    touching = sum(1 for cube in cubes_at(point) if cube in cubes)
    return local_euler(point, cubes) + Fraction(touching, 2 ** len(point))


def euler_characteristic(cubes: CubeSet) -> int:
    cells: set[Point] = set()
    for cube in cubes:
        for offsets in product((0, 1, 2), repeat=len(cube)):
            cells.add(
                tuple(
                    2 * coordinate + offset
                    for coordinate, offset in zip(cube, offsets, strict=True)
                )
            )
    return sum((-1) ** sum(coordinate % 2 for coordinate in cell) for cell in cells)


def weighted_count(cubes: CubeSet) -> Fraction:
    return sum((weight(point, cubes) for point in lattice_points(cubes)), Fraction(0))


def point_kind(point: Point, cubes: CubeSet) -> PointKind:
    around = cubes_at(point)
    touching = sum(1 for cube in around if cube in cubes)
    if touching == 0:
        return "outside"
    if touching == len(around):
        return "interior"
    for axis, side in product(range(len(point)), (0, 1)):
        half = [cube for cube in around if cube[axis] == point[axis] - side]
        if touching == len(half) and all(cube in cubes for cube in half):
            return "face"
    return "edge"


def three_count_formula(cubes: CubeSet) -> Fraction:
    kinds = Counter(point_kind(point, cubes) for point in lattice_points(cubes))
    return kinds["interior"] + Fraction(kinds["face"], 2) + Fraction(kinds["edge"], 4) - 1


def box(*sizes: int) -> CubeSet:
    return frozenset(product(*(range(size) for size in sizes)))


def random_cube_set(rng: Random, size: int, dimension: int, connected: bool) -> CubeSet:
    cubes: set[Point] = {(0,) * dimension}
    while len(cubes) < size:
        if connected:
            grown = list(rng.choice(sorted(cubes)))
            grown[rng.randrange(dimension)] += rng.choice((-1, 1))
            cubes.add(tuple(grown))
        else:
            cubes.add(tuple(rng.randrange(-2, 3) for _ in range(dimension)))
    return frozenset(cubes)


def boundary_weight_census(dimension: int) -> Counter[Fraction]:
    origin = (0,) * dimension
    around = cubes_at(origin)
    census: Counter[Fraction] = Counter()
    for mask in range(1, 2 ** len(around) - 1):
        cubes = frozenset(cube for index, cube in enumerate(around) if mask >> index & 1)
        census[weight(origin, cubes)] += 1
    return census
