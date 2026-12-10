import { describe, expect, it } from 'vitest';
import {
  everyVertexIsACorner,
  isValidPolygon,
  type RandomSource,
  randomSimplePolygon,
} from '../../viz/core/random.ts';
import { MAX_VERTEX_COUNT, MIN_VERTEX_COUNT } from '../../viz/core/regular.ts';
import { analyse, GRID_AREA, onGrid } from '../../viz/core/state.ts';

function seeded(seed: number): RandomSource {
  let current = seed >>> 0;
  return () => {
    current = (current + 0x6d2b79f5) >>> 0;
    let mixed = Math.imul(current ^ (current >>> 15), current | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

describe('random simple polygon', () => {
  it('has the asked number of corners, lies on the grid, is simple and satisfies the formula', () => {
    for (let count = MIN_VERTEX_COUNT; count <= MAX_VERTEX_COUNT; count++) {
      for (let seed = 1; seed <= 40; seed++) {
        const polygon = randomSimplePolygon(count, GRID_AREA, seeded(seed * 100 + count));
        expect(polygon).toHaveLength(count);
        expect(polygon.every(onGrid)).toBe(true);
        expect(isValidPolygon(polygon)).toBe(true);
        const analysis = analyse(polygon);
        expect(analysis.kind).toBe('polygon');
        if (analysis.kind === 'polygon') {
          expect(2 * analysis.interior + analysis.boundary - 2).toBe(analysis.doubledArea);
        }
      }
    }
  });

  it('gives different polygons for different draws', () => {
    const random = seeded(7);
    const first = randomSimplePolygon(6, GRID_AREA, random);
    const second = randomSimplePolygon(6, GRID_AREA, random);
    expect(second).not.toEqual(first);
  });

  it('keeps the count between the limits', () => {
    expect(randomSimplePolygon(1, GRID_AREA, seeded(3))).toHaveLength(MIN_VERTEX_COUNT);
    expect(randomSimplePolygon(99, GRID_AREA, seeded(3))).toHaveLength(MAX_VERTEX_COUNT);
  });

  it('falls back to a nearly regular polygon when every draw fails', () => {
    const polygon = randomSimplePolygon(5, GRID_AREA, () => 0);
    expect(polygon).toHaveLength(5);
    expect(isValidPolygon(polygon)).toBe(true);
  });

  it('rejects a vertex lying on the line between its neighbours', () => {
    const square = [
      { x: 0, y: 0 },
      { x: 2, y: 0 },
      { x: 4, y: 0 },
      { x: 4, y: 4 },
      { x: 0, y: 4 },
    ];
    expect(everyVertexIsACorner(square)).toBe(false);
    expect(isValidPolygon(square)).toBe(false);
  });
});
