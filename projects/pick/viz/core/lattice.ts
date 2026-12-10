export interface Point {
  readonly x: number;
  readonly y: number;
}

export type Segment = readonly [Point, Point];

export function samePoint(first: Point, second: Point): boolean {
  return first.x === second.x && first.y === second.y;
}

export function cross(origin: Point, first: Point, second: Point): number {
  return (
    (first.x - origin.x) * (second.y - origin.y) - (first.y - origin.y) * (second.x - origin.x)
  );
}

export function gcd(first: number, second: number): number {
  let a = Math.abs(first);
  let b = Math.abs(second);
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}

export function liesOnSegment(point: Point, [start, end]: Segment): boolean {
  return (
    cross(start, end, point) === 0 &&
    Math.min(start.x, end.x) <= point.x &&
    point.x <= Math.max(start.x, end.x) &&
    Math.min(start.y, end.y) <= point.y &&
    point.y <= Math.max(start.y, end.y)
  );
}

export function segmentsIntersect(first: Segment, second: Segment): boolean {
  const [a, b] = first;
  const [c, d] = second;
  if (cross(a, b, c) * cross(a, b, d) < 0 && cross(c, d, a) * cross(c, d, b) < 0) return true;
  return (
    liesOnSegment(c, first) ||
    liesOnSegment(d, first) ||
    liesOnSegment(a, second) ||
    liesOnSegment(b, second)
  );
}
