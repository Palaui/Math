import { describe, expect, it } from 'vitest';
import { slugOf } from '../../scripts/site/contents.ts';
import { bodyHtml } from '../../scripts/site/layout.ts';
import { renderMarkdown } from '../../scripts/site/markdown.ts';

describe('contents', () => {
  it('turns a heading into a stable link name', () => {
    expect(slugOf('Step 1: a triangulation that uses every lattice point')).toBe(
      'step-1-a-triangulation-that-uses-every-lattice-point',
    );
    expect(slugOf('Counting $I$ and $B$')).toBe('counting-i-and-b');
    expect(slugOf('Théorème')).toBe('theoreme');
  });

  it('collects the second and third level headings, with ids that never repeat', () => {
    const page = renderMarkdown(
      '# Title\n\n## Proof\n\n### Step\n\n### Step\n\n#### Too deep',
      'projects/pick/theory/page.md',
    );
    expect(page.contents.map((entry) => [entry.level, entry.id])).toEqual([
      [2, 'proof'],
      [3, 'step'],
      [3, 'step-2'],
    ]);
    expect(page.html).toContain('<h3 id="step-2">');
  });

  it('adds the contents only to pages with several sections, after the title', () => {
    const contents = [
      { id: 'a', level: 2 as const, html: 'A' },
      { id: 'b', level: 2 as const, html: 'B' },
    ];
    expect(bodyHtml('<h1>T</h1><p>x</p>', contents.slice(0, 1))).toBe('<h1>T</h1><p>x</p>');
    const html = bodyHtml('<h1>T</h1><p>x</p>', contents);
    expect(html.startsWith('<h1>T</h1><div class="with-contents">')).toBe(true);
    expect(html).toContain('<a href="#b">B</a>');
  });
});
