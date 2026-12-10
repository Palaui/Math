import { type Point, samePoint } from '../core/lattice.ts';
import { GRID_HEIGHT, GRID_WIDTH, gridPoints, placeOnGrid, type State } from '../core/state.ts';

const SVG = 'http://www.w3.org/2000/svg';
const SPACING = 40;
const MARGIN = 24;

const COLOURS = {
  inside: '#2e9b4f',
  boundary: '#1f6fd1',
  vertex: '#0d2d5c',
  outside: '#c5c5cc',
} as const;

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

export function renderBoard(
  svg: SVGSVGElement,
  state: State,
  onPick: (point: Point) => void,
): void {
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
        fill: shape === 'polygon' ? 'rgba(46, 155, 79, 0.12)' : 'none',
        stroke: '#1f6fd1',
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
    const dot = element('circle', {
      cx: screenX(point),
      cy: screenY(point),
      r: radius,
      fill: colour,
    });
    const target = element('circle', {
      cx: screenX(point),
      cy: screenY(point),
      r: SPACING / 2.4,
      fill: 'transparent',
      cursor: 'pointer',
      'data-x': point.x,
      'data-y': point.y,
    });
    target.addEventListener('click', () => onPick(point));
    svg.append(dot, target);
  }
}
