import { type Point, samePoint } from '../core/lattice.ts';
import {
  GRID_HEIGHT,
  GRID_WIDTH,
  gridPoints,
  onGrid,
  placeOnGrid,
  type State,
} from '../core/state.ts';

const SVG = 'http://www.w3.org/2000/svg';
const SPACING = 40;
const MARGIN = 24;
const PICK_DISTANCE = 0.45;

const COLOURS = {
  inside: 'var(--inside)',
  boundary: 'var(--boundary)',
  vertex: 'var(--vertex)',
  outside: 'var(--outside)',
} as const;

export interface BoardInput {
  readonly vertices: () => State['vertices'];
  readonly onAdd: (point: Point) => void;
  readonly onMove: (index: number, point: Point) => void;
}

export function boardSize(): { width: number; height: number } {
  return { width: GRID_WIDTH * SPACING + 2 * MARGIN, height: GRID_HEIGHT * SPACING + 2 * MARGIN };
}

function screenX(point: Point): number {
  return MARGIN + point.x * SPACING;
}

function screenY(point: Point): number {
  return MARGIN + (GRID_HEIGHT - point.y) * SPACING;
}

function element(name: string, attributes: Record<string, string | number>): SVGElement {
  const node = document.createElementNS(SVG, name);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, String(value));
  return node;
}

function latticePosition(svg: SVGSVGElement, event: PointerEvent): { x: number; y: number } {
  const matrix = svg.getScreenCTM();
  if (!matrix) return { x: Number.NaN, y: Number.NaN };
  const local = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
  return { x: (local.x - MARGIN) / SPACING, y: GRID_HEIGHT - (local.y - MARGIN) / SPACING };
}

function nearestPoint(position: { x: number; y: number }): Point {
  return { x: Math.round(position.x), y: Math.round(position.y) };
}

function pickedPoint(position: { x: number; y: number }): Point | null {
  const point = nearestPoint(position);
  const distance = Math.hypot(position.x - point.x, position.y - point.y);
  return onGrid(point) && distance <= PICK_DISTANCE ? point : null;
}

function vertexIndexAt(vertices: State['vertices'], point: Point | null): number {
  return point ? vertices.findIndex((vertex) => samePoint(vertex, point)) : -1;
}

export function attachBoardInput(svg: SVGSVGElement, input: BoardInput): void {
  let dragged = -1;
  svg.addEventListener('pointerdown', (event) => {
    const point = pickedPoint(latticePosition(svg, event));
    const index = vertexIndexAt(input.vertices(), point);
    if (index >= 0) {
      dragged = index;
      svg.setPointerCapture(event.pointerId);
      svg.classList.add('dragging');
      event.preventDefault();
    } else if (point) {
      input.onAdd(point);
    }
  });
  svg.addEventListener('pointermove', (event) => {
    const position = latticePosition(svg, event);
    if (dragged >= 0) {
      const point = nearestPoint(position);
      if (onGrid(point)) input.onMove(dragged, point);
      return;
    }
    const hovered = pickedPoint(position);
    svg.style.cursor =
      vertexIndexAt(input.vertices(), hovered) >= 0 ? 'grab' : hovered ? 'pointer' : 'default';
  });
  const stop = (): void => {
    dragged = -1;
    svg.classList.remove('dragging');
  };
  svg.addEventListener('pointerup', stop);
  svg.addEventListener('pointercancel', stop);
}

export function renderBoard(svg: SVGSVGElement, state: State): void {
  const { width, height } = boardSize();
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.setAttribute('width', String(width));
  svg.replaceChildren();
  const vertices = state.vertices;
  if (vertices.length >= 2) {
    const points = vertices.map((point) => `${screenX(point)},${screenY(point)}`).join(' ');
    const shape = vertices.length >= 3 ? 'polygon' : 'polyline';
    svg.append(
      element(shape, {
        points,
        style: `fill: ${shape === 'polygon' ? 'var(--polygon-fill)' : 'none'}; stroke: var(--polygon-stroke)`,
        'stroke-width': 2.5,
        'stroke-linejoin': 'round',
      }),
    );
  }
  for (const point of gridPoints()) {
    const isVertex = vertices.some((vertex) => samePoint(vertex, point));
    const place = placeOnGrid(vertices, point);
    const colour = isVertex ? COLOURS.vertex : COLOURS[place];
    const radius = isVertex ? 7 : place === 'outside' ? 3.5 : 5.5;
    svg.append(
      element('circle', {
        cx: screenX(point),
        cy: screenY(point),
        r: radius,
        style: `fill: ${colour}`,
        'data-x': point.x,
        'data-y': point.y,
      }),
    );
  }
}
