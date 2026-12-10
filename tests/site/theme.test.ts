import { describe, expect, it } from 'vitest';
import { parseThemeChoice, themeAttribute } from '../../site/theme.ts';

describe('theme choice', () => {
  it('reads a stored choice, and falls back to auto', () => {
    expect(parseThemeChoice('dark')).toBe('dark');
    expect(parseThemeChoice('light')).toBe('light');
    expect(parseThemeChoice('auto')).toBe('auto');
    expect(parseThemeChoice(null)).toBe('auto');
    expect(parseThemeChoice('sepia')).toBe('auto');
  });

  it('sets no attribute for auto, so the device decides', () => {
    expect(themeAttribute('auto')).toBeNull();
    expect(themeAttribute('dark')).toBe('dark');
  });
});
