import { describe, expect, it } from 'vitest';
import { backHtml, headerHtml, parentCrumb } from '../../scripts/site/layout.ts';

describe('back button', () => {
  const theory = [
    { label: 'Math', href: '../../index.html' },
    { label: "Pick's theorem", href: '../index.html' },
    { label: "Pick's theorem in the plane" },
  ];

  it('names the level above and leads there', () => {
    expect(parentCrumb(theory)).toEqual({ label: "Pick's theorem", href: '../index.html' });
    const html = backHtml(theory);
    expect(html).toContain('href="../index.html"');
    expect(html).toContain('aria-label="Back to Pick\'s theorem"');
  });

  it('leads to the home page from a project page', () => {
    expect(backHtml([{ label: 'Math', href: '../index.html' }, { label: 'Pick' }])).toContain(
      'href="../index.html"',
    );
  });

  it('is absent on the home page', () => {
    expect(backHtml([{ label: 'Math' }])).toBe('');
    expect(headerHtml([{ label: 'Math' }])).not.toContain('class="button back"');
  });

  it('comes before the path in the header', () => {
    const header = headerHtml(theory);
    expect(header.indexOf('button back')).toBeLessThan(header.indexOf('class="crumbs"'));
  });
});
