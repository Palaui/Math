from pick.cubes import box
from pick.ehrhart import (
    interior_polynomial_value,
    polynomial_value,
    reciprocity_defect,
    symmetric_count,
    volume_from_dilates,
)

CORNER_TOUCH_PLANE = frozenset({(0, 0), (1, 1)})
CORNER_TOUCH = frozenset({(0, 0, 0), (1, 1, 1)})
RING = box(3, 3, 1) - {(1, 1, 0)}


def test_unit_cubes_in_every_dimension() -> None:
    for dimension in (2, 3, 4, 5):
        assert volume_from_dilates(box(*([1] * dimension))) == 1


def test_reeve_and_macdonald_on_boxes() -> None:
    assert volume_from_dilates(box(2, 3, 4)) == 24
    assert volume_from_dilates(box(2, 1, 2, 3)) == 12


def test_four_dimensional_unit_cube_counts() -> None:
    cube = box(1, 1, 1, 1)
    assert symmetric_count(cube, 1) == 16
    assert symmetric_count(cube, 2) == 82
    assert symmetric_count(cube, 2) - 4 * symmetric_count(cube, 1) + 6 == 24 * 1


def test_corner_contact_in_the_plane() -> None:
    assert reciprocity_defect(CORNER_TOUCH_PLANE, 1) == -1
    assert volume_from_dilates(CORNER_TOUCH_PLANE) == 2


def test_defect_measures_failed_reciprocity() -> None:
    for cubes, dimension in ((CORNER_TOUCH, 3), (RING, 3)):
        for factor in (1, 2, 3):
            assert polynomial_value(cubes, -factor) == (
                -1
            ) ** dimension * interior_polynomial_value(cubes, factor) + reciprocity_defect(
                cubes, factor
            )
    assert reciprocity_defect(RING, 2) == 0
    assert reciprocity_defect(CORNER_TOUCH, 1) == -1


def test_corner_contact_in_dimensions_four_and_five() -> None:
    for dimension in (4, 5):
        cubes = frozenset({(0,) * dimension, (1,) * dimension})
        assert reciprocity_defect(cubes, 1) != 0
        assert volume_from_dilates(cubes) == 2
