import { type Point, samePoint } from './lattice.ts';
import type { Polygon } from './polygon.ts';

export const MIN_VERTEX_COUNT = 3;
export const MAX_VERTEX_COUNT = 12;

export interface Circle {
  readonly centre: Point;
  readonly radius: number;
}

export function clampVertexCount(count: number): number {
  if (!Number.isFinite(count)) return MIN_VERTEX_COUNT;
  return Math.min(MAX_VERTEX_COUNT, Math.max(MIN_VERTEX_COUNT, Math.round(count)));
}

export function nearlyRegularPolygon(count: number, circle: Circle): Polygon {
  const vertexCount = clampVertexCount(count);
  const vertices: Point[] = [];
  for (let index = 0; index < vertexCount; index++) {
    const angle = Math.PI / 2 + (2 * Math.PI * index) / vertexCount;
    const point = {
      x: Math.round(circle.centre.x + circle.radius * Math.cos(angle)) || 0,
      y: Math.round(circle.centre.y + circle.radius * Math.sin(angle)) || 0,
    };
    if (!vertices.some((vertex) => samePoint(vertex, point))) vertices.push(point);
  }
  return vertices;
}
