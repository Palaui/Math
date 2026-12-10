import { applyThemeChoice, readStoredChoice } from './theme.ts';

applyThemeChoice(document.documentElement, readStoredChoice());
