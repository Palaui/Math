import packageInfo from '../../../../package.json';
import { summarise } from '../core/presenter.ts';
import { randomSimplePolygon } from '../core/random.ts';
import { clampVertexCount } from '../core/regular.ts';
import {
  type Action,
  analyse,
  GRID_AREA,
  initialState,
  reduce,
  type State,
} from '../core/state.ts';
import { attachBoardInput, renderBoard } from './board.ts';

function required<T extends Element>(selector: string): T {
  const found = document.querySelector<T>(selector);
  if (!found) throw new Error(`Missing ${selector}`);
  return found;
}

const board = required<SVGSVGElement>('#board');
const headline = required<HTMLElement>('#headline');
const lines = required<HTMLUListElement>('#lines');
const vertexCount = required<HTMLInputElement>('#vertex-count');

let state: State = initialState;

function dispatch(action: Action): void {
  const next = reduce(state, action);
  if (next === state) return;
  state = next;
  render();
}

function render(): void {
  renderBoard(board, state);
  const summary = summarise(analyse(state.vertices));
  headline.textContent = summary.headline;
  lines.replaceChildren(
    ...summary.lines.map((text) => {
      const item = document.createElement('li');
      item.textContent = text;
      return item;
    }),
  );
}

attachBoardInput(board, {
  vertices: () => state.vertices,
  onMove: (index, point) => dispatch({ type: 'moveVertex', index, point }),
});

required<HTMLFormElement>('#new-polygon').addEventListener('submit', (event) => {
  event.preventDefault();
  const count = clampVertexCount(vertexCount.valueAsNumber);
  vertexCount.value = String(count);
  dispatch({ type: 'newPolygon', vertices: randomSimplePolygon(count, GRID_AREA, Math.random) });
});
required<HTMLElement>('#version').textContent =
  `${packageInfo.phase} ${packageInfo.version}${import.meta.env.VITE_SITE_PREVIEW ? ' · Preview' : ''}`;

render();
