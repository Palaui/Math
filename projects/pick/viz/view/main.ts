import packageInfo from '../../../../package.json';
import type { Point } from '../core/lattice.ts';
import { summarise } from '../core/presenter.ts';
import { type Action, analyse, initialState, reduce, type State } from '../core/state.ts';
import { renderBoard } from './board.ts';

function required<T extends Element>(selector: string): T {
  const found = document.querySelector<T>(selector);
  if (!found) throw new Error(`Missing ${selector}`);
  return found;
}

const board = required<SVGSVGElement>('#board');
const headline = required<HTMLElement>('#headline');
const lines = required<HTMLUListElement>('#lines');

let state: State = initialState;

function dispatch(action: Action): void {
  state = reduce(state, action);
  render();
}

function render(): void {
  renderBoard(board, state, (point: Point) => dispatch({ type: 'addVertex', point }));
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

required<HTMLButtonElement>('#undo').addEventListener('click', () => dispatch({ type: 'undo' }));
required<HTMLButtonElement>('#clear').addEventListener('click', () => dispatch({ type: 'clear' }));
required<HTMLButtonElement>('#example').addEventListener('click', () =>
  dispatch({ type: 'example' }),
);
required<HTMLElement>('#version').textContent = `${packageInfo.phase} ${packageInfo.version}`;

render();
