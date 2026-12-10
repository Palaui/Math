export const THEME_CHOICES = ['auto', 'light', 'dark'] as const;

export type ThemeChoice = (typeof THEME_CHOICES)[number];

export const THEME_STORAGE_KEY = 'math-theme';

export function parseThemeChoice(stored: string | null): ThemeChoice {
  return THEME_CHOICES.find((choice) => choice === stored) ?? 'auto';
}

export function themeAttribute(choice: ThemeChoice): string | null {
  return choice === 'auto' ? null : choice;
}

export function applyThemeChoice(root: HTMLElement, choice: ThemeChoice): void {
  const attribute = themeAttribute(choice);
  if (attribute === null) root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', attribute);
}

export function readStoredChoice(): ThemeChoice {
  try {
    return parseThemeChoice(localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return 'auto';
  }
}

export function storeChoice(choice: ThemeChoice): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, choice);
  } catch {
    return;
  }
}
