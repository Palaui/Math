import { describe, expect, it } from 'vitest';
import { isSimple } from '../../viz/core/polygon.ts';
import {
  clampVertexCount,
  MAX_VERTEX_COUNT,
  MIN_VERTEX_COUNT,
  nearlyRegularPolygon,
} from '../../viz/core/regular.ts';
import {
  analyse,
  GRID_HEIGHT,
  GRID_WIDTH,
  initialState,
  onGrid,
  reduce,
} from '../../viz/core/state.ts';

const GRID_CIRCLE = {
  centre: { x: GRID_WIDTH / 2, y: GRID_HEIGHT / 2 },
  radius: GRID_HEIGHT / 2 - 0.5,
};

describe('nearly regular polygon', () => {
  it('puts each vertex on the lattice point nearest the circle', () => {
    expect(nearlyRegularPolygon(4, { centre: { x: 0, y: 0 }, radius: 3 })).toEqual([
      { x: 0, y: 3 },
      { x: -3, y: 0 },
      { x: 0, y: -3 },
      { x: 3, y: 0 },
    ]);
  });

  it('gives a simple polygon on the grid with as many vertices as asked, for every allowed count', () => {
    for (let count = MIN_VERTEX_COUNT; count <= MAX_VERTEX_COUNT; count++) {
      const polygon = nearlyRegularPolygon(count, GRID_CIRCLE);
      expect(polygon).toHaveLength(count);
      expect(polygon.every(onGrid)).toBe(true);
      expect(isSimple(polygon)).toBe(true);
      const analysis = analyse(polygon);
      expect(analysis.kind).toBe('polygon');
      if (analysis.kind === 'polygon') {
        expect(2 * analysis.interior + analysis.boundary - 2).toBe(analysis.doubledArea);
      }
    }
  });

  it('keeps the count between the limits', () => {
    expect(clampVertexCount(1)).toBe(MIN_VERTEX_COUNT);
    expect(clampVertexCount(40)).toBe(MAX_VERTEX_COUNT);
    expect(clampVertexCount(Number.NaN)).toBe(MIN_VERTEX_COUNT);
    expect(clampVertexCount(6.4)).toBe(6);
  });
});

describe('moving a vertex', () => {
  it('moves it to a free lattice point on the grid, and nowhere else', () => {
    const start = initialState;
    const moved = reduce(start, { type: 'moveVertex', index: 0, point: { x: 0, y: 0 } });
    expect(moved.vertices[0]).toEqual({ x: 0, y: 0 });
    expect(moved.vertices.slice(1)).toEqual(start.vertices.slice(1));
    expect(
      reduce(start, { type: 'moveVertex', index: 0, point: start.vertices[1] ?? { x: 0, y: 0 } }),
    ).toBe(start);
    expect(reduce(start, { type: 'moveVertex', index: 0, point: { x: -1, y: 0 } })).toBe(start);
    expect(reduce(start, { type: 'moveVertex', index: 9, point: { x: 0, y: 0 } })).toBe(start);
  });

  it('replaces the polygon with a new one', () => {
    const vertices = nearlyRegularPolygon(6, GRID_CIRCLE);
    expect(reduce(initialState, { type: 'newPolygon', vertices }).vertices).toBe(vertices);
  });
});
