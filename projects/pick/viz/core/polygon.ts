import {
  cross,
  gcd,
  liesOnSegment,
  type Point,
  type Segment,
  segmentsIntersect,
} from './lattice.ts';

export type Polygon = readonly Point[];

export type PointPlace = 'inside' | 'boundary' | 'outside';

export function edges(polygon: Polygon): Segment[] {
  return polygon.map((start, index) => [start, polygon[(index + 1) % polygon.length] as Point]);
}

export function doubledArea(polygon: Polygon): number {
  const signed = edges(polygon).reduce(
    (sum, [start, end]) => sum + start.x * end.y - end.x * start.y,
    0,
  );
  return Math.abs(signed);
}

export function boundaryPointCount(polygon: Polygon): number {
  return edges(polygon).reduce(
    (sum, [start, end]) => sum + gcd(end.x - start.x, end.y - start.y),
    0,
  );
}

function crossesRayToTheRight(point: Point, [start, end]: Segment): boolean {
  if (start.y > point.y === end.y > point.y) return false;
  const numerator = (end.x - start.x) * (point.y - start.y);
  const denominator = end.y - start.y;
  const offset = (point.x - start.x) * denominator;
  return denominator > 0 ? offset < numerator : offset > numerator;
}

export function placeOf(polygon: Polygon, point: Point): PointPlace {
  const polygonEdges = edges(polygon);
  if (polygonEdges.some((edge) => liesOnSegment(point, edge))) return 'boundary';
  const crossings = polygonEdges.filter((edge) => crossesRayToTheRight(point, edge)).length;
  return crossings % 2 === 1 ? 'inside' : 'outside';
}

function foldsBack(previous: Point, corner: Point, following: Point): boolean {
  if (cross(corner, previous, following) !== 0) return false;
  return (
    (previous.x - corner.x) * (following.x - corner.x) +
      (previous.y - corner.y) * (following.y - corner.y) >
    0
  );
}

export function isSimple(polygon: Polygon): boolean {
  const size = polygon.length;
  const distinct = new Set(polygon.map((point) => `${point.x},${point.y}`)).size === size;
  if (size < 3 || !distinct || doubledArea(polygon) === 0) return false;
  const corner = (index: number): Point => polygon[(index + size) % size] as Point;
  if (polygon.some((_, index) => foldsBack(corner(index - 1), corner(index), corner(index + 1)))) {
    return false;
  }
  const polygonEdges = edges(polygon);
  for (let first = 0; first < size; first++) {
    for (let second = first + 2; second < size; second++) {
      if (first === 0 && second === size - 1) continue;
      if (segmentsIntersect(polygonEdges[first] as Segment, polygonEdges[second] as Segment)) {
        return false;
      }
    }
  }
  return true;
}
