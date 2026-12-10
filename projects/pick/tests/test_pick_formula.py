from random import Random

from pick.check import check_random_polygons, counts_of
from pick.polygon import is_simple
from pick.random_polygons import random_lattice_polygon

SEEDS = range(5)


def test_random_polygons_are_simple() -> None:
    for seed in SEEDS:
        rng = Random(seed)
        for _ in range(40):
            polygon = random_lattice_polygon(rng, rng.randint(3, 10), 15)
            assert is_simple(polygon), polygon


def test_pick_holds_on_random_polygons() -> None:
    for seed in SEEDS:
        assert check_random_polygons(seed, polygon_count=60, max_vertices=12, size=20) == []


def test_pick_holds_on_handmade_polygons() -> None:
    polygons = [
        [(0, 0), (4, 0), (4, 4), (0, 4)],
        [(0, 0), (6, 0), (6, 2), (2, 2), (2, 5), (0, 5)],
        [(0, 0), (6, 0), (0, 3)],
        [(0, 0), (5, 1), (2, 2), (4, 6), (-1, 3)],
    ]
    for polygon in polygons:
        assert counts_of(polygon).satisfies_pick, polygon


def test_a_crossing_polygon_breaks_the_formula() -> None:
    bow_tie = [(0, 0), (4, 4), (4, 0), (0, 4)]
    assert not is_simple(bow_tie)
    assert not counts_of(bow_tie).satisfies_pick
