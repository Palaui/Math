import { describe, expect, it } from 'vitest';
import { parseView, shownView } from '../../site/views.ts';

describe('page view', () => {
  it('reads a stored view and falls back to mathematics', () => {
    expect(parseView('plain')).toBe('plain');
    expect(parseView('lean')).toBe('lean');
    expect(parseView(null)).toBe('math');
    expect(parseView('other')).toBe('math');
  });

  it('shows mathematics in a block that lacks the chosen view', () => {
    expect(shownView('lean', ['math', 'plain', 'lean'])).toBe('lean');
    expect(shownView('lean', ['math', 'plain'])).toBe('math');
    expect(shownView('plain', ['math'])).toBe('math');
  });
});
