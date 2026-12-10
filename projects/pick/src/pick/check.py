import argparse
from dataclasses import dataclass
from random import Random

from pick.polygon import Polygon, boundary_point_count, doubled_area, interior_point_count
from pick.random_polygons import random_lattice_polygon


@dataclass(frozen=True)
class Counts:
    doubled_area: int
    interior: int
    boundary: int

    @property
    def satisfies_pick(self) -> bool:
        return self.doubled_area == 2 * self.interior + self.boundary - 2


def counts_of(polygon: Polygon) -> Counts:
    return Counts(
        doubled_area=doubled_area(polygon),
        interior=interior_point_count(polygon),
        boundary=boundary_point_count(polygon),
    )


def check_random_polygons(
    seed: int, polygon_count: int, max_vertices: int, size: int
) -> list[tuple[Polygon, Counts]]:
    rng = Random(seed)
    failures: list[tuple[Polygon, Counts]] = []
    for _ in range(polygon_count):
        polygon = random_lattice_polygon(rng, rng.randint(3, max_vertices), size)
        counts = counts_of(polygon)
        if not counts.satisfies_pick:
            failures.append((polygon, counts))
    return failures


def main() -> None:
    parser = argparse.ArgumentParser(description="Check Pick's theorem on random lattice polygons")
    parser.add_argument("--count", type=int, default=1000)
    parser.add_argument("--max-vertices", type=int, default=12)
    parser.add_argument("--size", type=int, default=20)
    parser.add_argument("--seed", type=int, default=1)
    arguments = parser.parse_args()
    failures = check_random_polygons(
        arguments.seed, arguments.count, arguments.max_vertices, arguments.size
    )
    for polygon, counts in failures:
        print(f"Fails: {list(polygon)} {counts}")
    print(
        f"{arguments.count - len(failures)} of {arguments.count} polygons satisfy 2A = 2I + B - 2"
    )
    if failures:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
