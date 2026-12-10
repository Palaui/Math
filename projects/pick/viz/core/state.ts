import { type Point, samePoint } from './lattice.ts';
import {
  boundaryPointCount,
  doubledArea,
  isSimple,
  type PointPlace,
  type Polygon,
  placeOf,
} from './polygon.ts';

export const GRID_WIDTH = 14;
export const GRID_HEIGHT = 10;

export const EXAMPLE_POLYGON: Polygon = [
  { x: 1, y: 1 },
  { x: 9, y: 2 },
  { x: 6, y: 4 },
  { x: 11, y: 8 },
  { x: 3, y: 7 },
];

export const GRID_AREA = { width: GRID_WIDTH, height: GRID_HEIGHT };

export function onGrid(point: Point): boolean {
  return point.x >= 0 && point.x <= GRID_WIDTH && point.y >= 0 && point.y <= GRID_HEIGHT;
}

export interface State {
  readonly vertices: Polygon;
}

export type Action =
  | { readonly type: 'moveVertex'; readonly index: number; readonly point: Point }
  | { readonly type: 'newPolygon'; readonly vertices: Polygon };

export const initialState: State = { vertices: EXAMPLE_POLYGON };

export function reduce(state: State, action: Action): State {
  switch (action.type) {
    case 'moveVertex': {
      const target = state.vertices[action.index];
      if (!target || !onGrid(action.point) || samePoint(target, action.point)) return state;
      if (state.vertices.some((vertex) => samePoint(vertex, action.point))) return state;
      return {
        vertices: state.vertices.map((vertex, index) =>
          index === action.index ? action.point : vertex,
        ),
      };
    }
    case 'newPolygon':
      return { vertices: action.vertices };
  }
}

export type Analysis =
  | { readonly kind: 'tooFewVertices'; readonly vertexCount: number }
  | { readonly kind: 'notSimple' }
  | {
      readonly kind: 'polygon';
      readonly interior: number;
      readonly boundary: number;
      readonly doubledArea: number;
    };

export function gridPoints(): Point[] {
  const points: Point[] = [];
  for (let y = 0; y <= GRID_HEIGHT; y++) {
    for (let x = 0; x <= GRID_WIDTH; x++) points.push({ x, y });
  }
  return points;
}

export function analyse(vertices: Polygon): Analysis {
  if (vertices.length < 3) return { kind: 'tooFewVertices', vertexCount: vertices.length };
  if (!isSimple(vertices)) return { kind: 'notSimple' };
  const interior = gridPoints().filter((point) => placeOf(vertices, point) === 'inside').length;
  return {
    kind: 'polygon',
    interior,
    boundary: boundaryPointCount(vertices),
    doubledArea: doubledArea(vertices),
  };
}

export function placeOnGrid(vertices: Polygon, point: Point): PointPlace {
  if (vertices.length < 3 || !isSimple(vertices)) return 'outside';
  return placeOf(vertices, point);
}
