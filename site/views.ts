export const VIEWS = ['math', 'plain', 'lean'] as const;

export type View = (typeof VIEWS)[number];

export const VIEW_STORAGE_KEY = 'math-view';

export function parseView(stored: string | null | undefined): View {
  return VIEWS.find((view) => view === stored) ?? 'math';
}

export function shownView(wanted: View, available: readonly View[]): View {
  return available.includes(wanted) ? wanted : 'math';
}

export function readStoredView(): View {
  try {
    return parseView(localStorage.getItem(VIEW_STORAGE_KEY));
  } catch {
    return 'math';
  }
}

export function storeView(view: View): void {
  try {
    localStorage.setItem(VIEW_STORAGE_KEY, view);
  } catch {
    return;
  }
}
