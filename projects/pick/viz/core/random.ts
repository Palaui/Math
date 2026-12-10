import { cross, type Point } from './lattice.ts';
import { isSimple, type Polygon } from './polygon.ts';
import { clampVertexCount, nearlyRegularPolygon } from './regular.ts';

export type RandomSource = () => number;

export interface Area {
  readonly width: number;
  readonly height: number;
}

const ATTEMPTS = 500;
const DRAWS_PER_POINT = 50;

function randomInteger(random: RandomSource, from: number, to: number): number {
  return from + Math.floor(random() * (to - from + 1));
}

function distinctPoints(count: number, area: Area, random: RandomSource): Point[] {
  const points: Point[] = [];
  for (let draw = 0; draw < count * DRAWS_PER_POINT && points.length < count; draw++) {
    const point = {
      x: randomInteger(random, 0, area.width),
      y: randomInteger(random, 0, area.height),
    };
    if (!points.some((other) => other.x === point.x && other.y === point.y)) points.push(point);
  }
  return points;
}

function aroundTheirCentre(points: readonly Point[]): Point[] {
  const centre = {
    x: points.reduce((sum, point) => sum + point.x, 0) / points.length,
    y: points.reduce((sum, point) => sum + point.y, 0) / points.length,
  };
  const angle = (point: Point): number => Math.atan2(point.y - centre.y, point.x - centre.x);
  return [...points].sort((first, second) => angle(first) - angle(second));
}

export function everyVertexIsACorner(polygon: Polygon): boolean {
  const size = polygon.length;
  return polygon.every(
    (corner, index) =>
      cross(
        polygon[(index + size - 1) % size] as Point,
        corner,
        polygon[(index + 1) % size] as Point,
      ) !== 0,
  );
}

export function isValidPolygon(polygon: Polygon): boolean {
  return polygon.length >= 3 && isSimple(polygon) && everyVertexIsACorner(polygon);
}

export function randomSimplePolygon(count: number, area: Area, random: RandomSource): Polygon {
  const vertexCount = clampVertexCount(count);
  for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
    const polygon = aroundTheirCentre(distinctPoints(vertexCount, area, random));
    if (polygon.length === vertexCount && isValidPolygon(polygon)) return polygon;
  }
  return nearlyRegularPolygon(vertexCount, {
    centre: { x: area.width / 2, y: area.height / 2 },
    radius: Math.min(area.width, area.height) / 2 - 0.5,
  });
}
