import { setUpBlockTabs } from './blocks.ts';
import { setUpContents } from './contents.ts';
import {
  applyThemeChoice,
  parseThemeChoice,
  readStoredChoice,
  storeChoice,
  type ThemeChoice,
} from './theme.ts';

function markChoice(choice: ThemeChoice): void {
  for (const button of document.querySelectorAll<HTMLButtonElement>('[data-theme-choice]')) {
    button.setAttribute('aria-pressed', String(button.dataset.themeChoice === choice));
  }
}

function setUpThemeSwitch(): void {
  const choice = readStoredChoice();
  applyThemeChoice(document.documentElement, choice);
  markChoice(choice);
  for (const button of document.querySelectorAll<HTMLButtonElement>('[data-theme-choice]')) {
    button.addEventListener('click', () => {
      const picked = parseThemeChoice(button.dataset.themeChoice ?? null);
      storeChoice(picked);
      applyThemeChoice(document.documentElement, picked);
      markChoice(picked);
    });
  }
}

setUpThemeSwitch();
setUpContents();
setUpBlockTabs();
