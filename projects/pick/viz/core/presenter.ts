import type { Analysis } from './state.ts';

export function halves(doubled: number): string {
  return doubled % 2 === 0 ? `${doubled / 2}` : `${(doubled - 1) / 2}.5`;
}

export interface Summary {
  readonly headline: string;
  readonly lines: readonly string[];
}

export function summarise(analysis: Analysis): Summary {
  switch (analysis.kind) {
    case 'tooFewVertices':
      return {
        headline: 'A polygon needs at least 3 vertices',
        lines: [`${analysis.vertexCount} of at least 3 vertices`],
      };
    case 'notSimple':
      return {
        headline: 'The polygon crosses or touches itself',
        lines: [
          "Pick's theorem is about simple polygons: drag a vertex back, or draw a new polygon",
        ],
      };
    case 'polygon': {
      const formula = 2 * analysis.interior + analysis.boundary - 2;
      return {
        headline: formula === analysis.doubledArea ? 'A = I + B/2 − 1 holds' : 'The formula fails',
        lines: [
          `I = ${analysis.interior} interior points`,
          `B = ${analysis.boundary} boundary points`,
          `A = ${halves(analysis.doubledArea)}`,
          `I + B/2 − 1 = ${analysis.interior} + ${halves(analysis.boundary)} − 1 = ${halves(formula)}`,
        ],
      };
    }
  }
}
