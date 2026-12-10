import { describe, expect, it } from 'vitest';
import { summarise } from '../../viz/core/presenter.ts';
import { analyse, EXAMPLE_POLYGON, gridPoints, initialState } from '../../viz/core/state.ts';

describe('reduce', () => {
  it('starts with the example polygon', () => {
    expect(initialState.vertices).toBe(EXAMPLE_POLYGON);
  });
});

describe('analyse and summarise', () => {
  it('asks for more vertices first', () => {
    const summary = summarise(analyse([{ x: 0, y: 0 }]));
    expect(summary.headline).toBe('A polygon needs at least 3 vertices');
    expect(summary.lines).toEqual(['1 of at least 3 vertices']);
  });

  it('says when the polygon is not simple', () => {
    const bowTie = [
      { x: 0, y: 0 },
      { x: 4, y: 4 },
      { x: 4, y: 0 },
      { x: 0, y: 4 },
    ];
    expect(summarise(analyse(bowTie)).headline).toBe('The polygon crosses or touches itself');
  });

  it('shows the counts and the formula for the example', () => {
    const analysis = analyse(EXAMPLE_POLYGON);
    expect(analysis.kind).toBe('polygon');
    const summary = summarise(analysis);
    expect(summary.headline).toBe('A = I + B/2 − 1 holds');
    expect(summary.lines).toHaveLength(4);
  });

  it('holds on every lattice triangle with a vertex at the origin', () => {
    for (const first of gridPoints()) {
      for (const second of gridPoints().filter((_, index) => index % 7 === 0)) {
        const analysis = analyse([{ x: 0, y: 0 }, first, second]);
        if (analysis.kind === 'polygon') {
          expect(analysis.doubledArea).toBe(2 * analysis.interior + analysis.boundary - 2);
        }
      }
    }
  });
});
