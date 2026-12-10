import argparse
from random import Random

from pick.cubes import (
    boundary_weight_census,
    euler_characteristic,
    random_cube_set,
    three_count_formula,
    weighted_count,
)

DIMENSIONS = {2: 25, 3: 25, 4: 10}


def identity_failures(seed: int, count: int, dimension: int, max_size: int) -> int:
    rng = Random(seed)
    failures = 0
    for index in range(count):
        cubes = random_cube_set(rng, rng.randint(1, max_size), dimension, connected=index % 2 == 0)
        if weighted_count(cubes) - euler_characteristic(cubes) != len(cubes):
            failures += 1
    return failures


def three_count_successes(seed: int, count: int, max_size: int) -> int:
    rng = Random(seed)
    return sum(
        three_count_formula(cubes) == len(cubes)
        for cubes in (
            random_cube_set(rng, rng.randint(1, max_size), 3, connected=True) for _ in range(count)
        )
    )


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Check the Pick-type formulas for sets of unit cubes"
    )
    parser.add_argument("--count", type=int, default=300)
    parser.add_argument("--seed", type=int, default=1)
    arguments = parser.parse_args()
    failed = False
    for dimension, max_size in DIMENSIONS.items():
        failures = identity_failures(arguments.seed, arguments.count, dimension, max_size)
        failed = failed or failures > 0
        print(
            f"Dimension {dimension}: volume = sum of weights - Euler characteristic"
            f" in {arguments.count - failures} of {arguments.count} random sets"
        )
    successes = three_count_successes(arguments.seed, arguments.count, 25)
    print(
        f"Dimension 3: V = I + F/2 + E/4 - 1 in {successes} of {arguments.count} random polycubes"
    )
    for dimension in (2, 3):
        census = ", ".join(
            f"{value}: {count}"
            for value, count in sorted(boundary_weight_census(dimension).items())
        )
        print(f"Dimension {dimension}: weights of boundary points (value: configurations) {census}")
    if failed:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
