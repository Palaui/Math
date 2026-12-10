import { describe, expect, it } from 'vitest';
import {
  boundaryPointCount,
  doubledArea,
  isSimple,
  type Polygon,
  placeOf,
} from '../../viz/core/polygon.ts';

const points = (...pairs: [number, number][]): Polygon => pairs.map(([x, y]) => ({ x, y }));

const SQUARE = points([0, 0], [4, 0], [4, 4], [0, 4]);
const L_SHAPE = points([0, 0], [6, 0], [6, 2], [2, 2], [2, 5], [0, 5]);

describe('polygon counts', () => {
  it('match the Python check on the square and the L shape', () => {
    expect(doubledArea(SQUARE)).toBe(32);
    expect(boundaryPointCount(SQUARE)).toBe(16);
    expect(doubledArea(L_SHAPE)).toBe(36);
    expect(boundaryPointCount(L_SHAPE)).toBe(22);
  });

  it('place points inside, on the boundary and outside', () => {
    expect(placeOf(L_SHAPE, { x: 1, y: 3 })).toBe('inside');
    expect(placeOf(L_SHAPE, { x: 2, y: 3 })).toBe('boundary');
    expect(placeOf(L_SHAPE, { x: 4, y: 4 })).toBe('outside');
  });
});

describe('isSimple', () => {
  it('accepts simple polygons, with straight vertices too', () => {
    expect(isSimple(SQUARE)).toBe(true);
    expect(isSimple(L_SHAPE)).toBe(true);
    expect(isSimple(points([0, 0], [2, 0], [4, 0], [2, 3]))).toBe(true);
  });

  it('rejects crossings, fold-backs, touching edges and flat polygons', () => {
    expect(isSimple(points([0, 0], [4, 4], [4, 0], [0, 4]))).toBe(false);
    expect(isSimple(points([0, 0], [4, 0], [2, 0], [2, 3]))).toBe(false);
    expect(isSimple(points([0, 0], [4, 0], [4, 4], [2, 0], [0, 4]))).toBe(false);
    expect(isSimple(points([0, 0], [1, 1], [2, 2]))).toBe(false);
  });
});
