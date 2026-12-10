import argparse
from fractions import Fraction
from random import Random

from pick.cubes import euler_characteristic, random_cube_set
from pick.ehrhart import (
    convex_volume_of_tetrahedron,
    ehrhart_coefficients,
    ehrhart_count,
    interior_count,
    interpolate,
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
from pick.random_polygons import random_lattice_polygon


def reciprocity_holds(cubes: frozenset[tuple[int, ...]]) -> bool:
    samples = [(factor, ehrhart_count(cubes, factor)) for factor in range(1, 5)]
    return all(interpolate(samples, -factor) == -interior_count(cubes, factor) for factor in (1, 2))


def polygon_failures(seed: int, count: int) -> int:
    rng = Random(seed)
    return sum(
        not polygon_ehrhart_holds(random_lattice_polygon(rng, rng.randint(3, 8), 8), (1, 2, 3))
        for _ in range(count)
    )


def polycube_failures(seed: int, count: int, max_size: int) -> dict[str, int]:
    rng = Random(seed)
    failures = {"polynomial": 0, "reeve": 0, "reciprocity": 0, "manifold volume": 0}
    manifolds = 0
    for index in range(count):
        cubes = random_cube_set(rng, rng.randint(1, max_size), 3, connected=index % 2 == 0)
        coefficients = ehrhart_coefficients(cubes)
        samples = [(factor, ehrhart_count(cubes, factor)) for factor in range(1, 5)]
        if (
            coefficients[3] != len(cubes)
            or coefficients[0] != euler_characteristic(cubes)
            or coefficients[2] != Fraction(surface_area(cubes), 2)
            or interpolate(samples, 5) != ehrhart_count(cubes, 5)
        ):
            failures["polynomial"] += 1
        if reeve_volume(cubes) != len(cubes):
            failures["reeve"] += 1
        manifold = is_manifold(cubes)
        manifolds += manifold
        if reciprocity_holds(cubes) != manifold:
            failures["reciprocity"] += 1
        if manifold and manifold_volume(cubes) != len(cubes):
            failures["manifold volume"] += 1
    failures["manifolds"] = manifolds
    return failures


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Check the known generalizations of Pick's theorem on examples"
    )
    parser.add_argument("--count", type=int, default=100)
    parser.add_argument("--seed", type=int, default=1)
    arguments = parser.parse_args()
    polygons = polygon_failures(arguments.seed, arguments.count)
    print(
        f"Plane: L(t) = A t^2 + B/2 t + 1 for t = 1, 2, 3"
        f" in {arguments.count - polygons} of {arguments.count} random lattice polygons"
    )
    results = polycube_failures(arguments.seed, arguments.count, 7)
    count = arguments.count
    manifolds = results["manifolds"]
    print(
        f"Polycubes: L(t) is a cubic with leading coefficient V, next S/2 and constant term chi"
        f" in {count - results['polynomial']} of {count}"
    )
    print(f"Polycubes: Reeve's formula gives V in {count - results['reeve']} of {count}")
    print(
        f"Polycubes: L(-t) = -(interior points of tP) exactly for the {manifolds} manifolds,"
        f" {count - results['reciprocity']} of {count} as expected"
    )
    print(
        f"Polycubes: 6V = L(2) - 2I - 3B + 3 chi for the manifolds,"
        f" failures {results['manifold volume']}"
    )
    for height in (1, 2, 5, 13):
        tetrahedron = reeve_tetrahedron(height)
        interior, boundary = tetrahedron_counts(tetrahedron, 1)
        print(
            f"Reeve tetrahedron, height {height}: I = {interior}, B = {boundary},"
            f" V = {tetrahedron_volume(tetrahedron)},"
            f" Reeve's formula gives {reeve_volume_of_tetrahedron(tetrahedron)},"
            f" 6V = L(2) - 2I - 3B + 3 gives {convex_volume_of_tetrahedron(tetrahedron)}"
        )
    failed = polygons > 0 or any(value > 0 for key, value in results.items() if key != "manifolds")
    if failed:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
