import { describe, expect, it } from 'vitest';
import { inReadingOrder, pagerHtml } from '../../scripts/site/pager.ts';

describe('reading order', () => {
  const folder = 'projects/pick';
  const readme = 'First [the plane](theory/pick-2d.md), then [cubes](theory/cubes.md).';

  it('follows the order the README mentions the pages in', () => {
    expect(
      inReadingOrder(
        ['projects/pick/theory/cubes.md', 'projects/pick/theory/pick-2d.md'],
        readme,
        folder,
      ),
    ).toEqual(['projects/pick/theory/pick-2d.md', 'projects/pick/theory/cubes.md']);
  });

  it('puts pages the README does not mention last, alphabetically', () => {
    expect(
      inReadingOrder(
        [
          'projects/pick/theory/zeta.md',
          'projects/pick/theory/alpha.md',
          'projects/pick/theory/cubes.md',
        ],
        readme,
        folder,
      ),
    ).toEqual([
      'projects/pick/theory/cubes.md',
      'projects/pick/theory/alpha.md',
      'projects/pick/theory/zeta.md',
    ]);
  });
});

describe('pager', () => {
  it('links the previous and the next page, each with its title', () => {
    const html = pagerHtml(
      { title: 'In the plane', href: 'pick-2d.html' },
      { title: 'Cubes', href: 'cubes.html' },
    );
    expect(html).toContain('rel="prev"');
    expect(html).toContain('href="pick-2d.html"');
    expect(html).toContain('In the plane');
    expect(html).toContain('rel="next"');
    expect(html).toContain('Cubes');
  });

  it('shows only the side that exists', () => {
    const html = pagerHtml(undefined, { title: 'Cubes', href: 'cubes.html' });
    expect(html).not.toContain('rel="prev"');
    expect(html).toContain('rel="next"');
  });

  it('is empty for a project with one page', () => {
    expect(pagerHtml()).toBe('');
  });
});
