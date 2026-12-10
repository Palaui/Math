import argparse
from collections import Counter
from random import Random

from pick.cubes import random_cube_set
from pick.ehrhart import (
    count_from_cells,
    edge_weight_census,
    ehrhart_coefficients_from_cells,
    ehrhart_count,
    interior_count,
    interior_count_from_cells,
    is_locally_flat,
    is_manifold,
    linear_coefficient_from_edges,
    local_coefficients,
    point_alternating_census,
)

DIMENSIONS = {2: 9, 3: 7, 4: 4}
FACTORS = (1, 2, 3)


def failures(seed: int, count: int, dimension: int, max_size: int) -> Counter[str]:
    rng = Random(seed)
    found: Counter[str] = Counter()
    for index in range(count):
        cubes = random_cube_set(rng, rng.randint(1, max_size), dimension, connected=index % 2 == 0)
        if any(
            count_from_cells(cubes, factor) != ehrhart_count(cubes, factor) for factor in FACTORS
        ):
            found["count"] += 1
        if any(
            interior_count_from_cells(cubes, factor) != interior_count(cubes, factor)
            for factor in FACTORS
        ):
            found["interior"] += 1
        if local_coefficients(cubes) != ehrhart_coefficients_from_cells(cubes):
            found["local weights"] += 1
        if is_locally_flat(cubes):
            found["locally flat"] += 1
        if dimension == 3:
            if linear_coefficient_from_edges(cubes) != ehrhart_coefficients_from_cells(cubes)[1]:
                found["edges"] += 1
            if is_manifold(cubes) and not is_locally_flat(cubes):
                found["manifold not flat"] += 1
    return found


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Check the Ehrhart polynomial of cube sets against its local description"
    )
    parser.add_argument("--count", type=int, default=100)
    parser.add_argument("--seed", type=int, default=1)
    arguments = parser.parse_args()
    failed = False
    for dimension, max_size in DIMENSIONS.items():
        found = failures(arguments.seed, arguments.count, dimension, max_size)
        bad = {key: value for key, value in found.items() if key != "locally flat"}
        failed = failed or any(bad.values())
        print(
            f"Dimension {dimension}: {arguments.count} random cube sets,"
            f" L(t) = sum f_d (t-1)^d and the interior count fail {found['count']}"
            f" and {found['interior']} times, the local weights {found['local weights']} times;"
            f" {found['locally flat']} are locally flat"
            + (
                f"; b from the edges fails {found['edges']} times,"
                f" manifolds not locally flat: {found['manifold not flat']}"
                if dimension == 3
                else ""
            )
        )
    print("Dimension 3, around an edge (cubes present: weight, alternating sum):")
    for choice, (weight, alternating) in edge_weight_census().items():
        print(
            f"  {''.join('x' if present else '.' for present in choice)}: {weight}, {alternating}"
        )
    census = point_alternating_census()
    print(
        "Dimension 3, around a point (manifold, alternating sum: configurations): "
        + ", ".join(f"{key}: {value}" for key, value in sorted(census.items()))
    )
    failed = failed or any(manifold and value != 0 for manifold, value in census)
    if failed:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
