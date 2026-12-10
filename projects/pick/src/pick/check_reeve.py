import argparse
from collections import Counter
from random import Random

from pick.cubes import euler_characteristic, random_cube_set
from pick.ehrhart import (
    boundary_euler_characteristic,
    cells,
    interior_polynomial_value,
    is_boundary_cell,
    local_alternating_sum,
    polynomial_value,
    reciprocity_defect,
    reeve_volume,
    volume_from_dilates,
)

DIMENSIONS = {2: 9, 3: 7, 4: 4, 5: 3}


def failures(seed: int, count: int, dimension: int, max_size: int) -> Counter[str]:
    rng = Random(seed)
    found: Counter[str] = Counter()
    for index in range(count):
        cubes = random_cube_set(rng, rng.randint(1, max_size), dimension, connected=index % 2 == 0)
        if any(
            polynomial_value(cubes, -factor)
            != (-1) ** dimension * interior_polynomial_value(cubes, factor)
            + reciprocity_defect(cubes, factor)
            for factor in (1, 2, 3)
        ):
            found["reciprocity with defect"] += 1
        if volume_from_dilates(cubes) != len(cubes):
            found["volume from dilates"] += 1
        if reciprocity_defect(cubes, 1) or reciprocity_defect(cubes, 2):
            found["with a defect"] += 1
        if dimension == 3:
            boundary_sum = sum(
                local_alternating_sum(cell, cubes)
                for cell in cells(cubes)
                if is_boundary_cell(cell, cubes)
            )
            if boundary_sum != 2 * euler_characteristic(cubes) - boundary_euler_characteristic(
                cubes
            ):
                found["Reeve's Euler term"] += 1
            if reeve_volume(cubes) != len(cubes):
                found["Reeve's formula"] += 1
    return found


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Check Reeve's and Macdonald's volume formulas for cube sets"
    )
    parser.add_argument("--count", type=int, default=60)
    parser.add_argument("--seed", type=int, default=1)
    arguments = parser.parse_args()
    failed = False
    for dimension, max_size in DIMENSIONS.items():
        count = arguments.count if dimension < 5 else arguments.count // 4
        found = failures(arguments.seed, count, dimension, max_size)
        with_defect = found.pop("with a defect", 0)
        failed = failed or any(found.values())
        print(
            f"Dimension {dimension}: {count} random cube sets ({with_defect} with a defect);"
            f" failures: {dict(found) or 'none'}"
        )
    if failed:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
