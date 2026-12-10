import { describe, expect, it } from 'vitest';
import { relativeRoot, rewriteHref } from '../../scripts/site/links.ts';
import { firstHeading, firstParagraph, renderMarkdown } from '../../scripts/site/markdown.ts';

const THEORY = 'projects/pick/theory/pick-2d.md';

describe('rewriteHref', () => {
  it('keeps external links and anchors', () => {
    expect(rewriteHref('https://lean-lang.org', THEORY)).toBe('https://lean-lang.org');
    expect(rewriteHref('#proof', THEORY)).toBe('#proof');
  });

  it('turns links to theory pages into links to their site pages', () => {
    expect(rewriteHref('other.md#step-1', THEORY)).toBe('other.html#step-1');
    expect(rewriteHref('../../ehrhart/theory/intro.md', THEORY)).toBe(
      '../../ehrhart/theory/intro.html',
    );
  });

  it('sends links to other files to GitHub, on the release branch', () => {
    expect(rewriteHref('../lean/Pick/Basic.lean', THEORY)).toBe(
      'https://github.com/Palaui/Math/blob/main/projects/pick/lean/Pick/Basic.lean',
    );
    expect(rewriteHref('../../../design/SDD/SDD_Modules.md#1-picks-theorem', THEORY)).toBe(
      'https://github.com/Palaui/Math/blob/main/design/SDD/SDD_Modules.md#1-picks-theorem',
    );
  });
});

describe('relativeRoot', () => {
  it('climbs one level per folder', () => {
    expect(relativeRoot('index.html')).toBe('./');
    expect(relativeRoot('projects/pick/theory/pick-2d.html')).toBe('../../../');
  });
});

describe('renderMarkdown', () => {
  it('typesets inline and display math', () => {
    const page = renderMarkdown('# Pick\n\nInline $A = I$.\n\n$$B - 1$$\n', THEORY);
    expect(page.title).toBe('Pick');
    expect(page.html).toContain('class="katex"');
    expect(page.html).toContain('katex-display');
    expect(page.html).not.toContain('$');
  });

  it('rewrites the links it renders', () => {
    const page = renderMarkdown('[Lean](../lean/Pick/Basic.lean)', THEORY);
    expect(page.html).toContain(
      'href="https://github.com/Palaui/Math/blob/main/projects/pick/lean/Pick/Basic.lean"',
    );
  });
});

describe('headings and paragraphs', () => {
  it('reads the title and the first paragraph', () => {
    const readme = "# Pick's theorem\n\nFor a simple polygon.\n\n## Where it stands\n";
    expect(firstHeading(readme)).toBe("Pick's theorem");
    expect(firstParagraph(readme)).toBe('For a simple polygon.');
  });
});
