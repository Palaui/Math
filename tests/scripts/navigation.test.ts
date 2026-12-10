import { describe, expect, it } from 'vitest';
import { actionsHtml, contentsAsCards } from '../../scripts/site/navigation.ts';

const PAGE = `<p>Intro</p>
<h2 id="contents">Contents</h2>
<ol>
<li><a href="theory/one.html">First page</a>: what it proves.</li>
<li><a href="theory/two.html">Second page</a>: more, with <em>emphasis</em>.</li>
</ol>
<h2 id="results">Results</h2>
<ol><li>untouched</li></ol>`;

describe('contentsAsCards', () => {
  it('turns the contents list into numbered cards linking to each page', () => {
    const html = contentsAsCards(PAGE);
    expect(html).toContain('<ol class="page-cards">');
    expect(html).toContain(
      '<a class="page-card" href="theory/one.html"><span class="page-card-number">1</span><span class="page-card-title">First page</span><span class="page-card-text">What it proves.</span></a>',
    );
    expect(html).toContain('<span class="page-card-number">2</span>');
    expect(html).toContain('More, with <em>emphasis</em>.');
  });

  it('leaves other lists and pages without contents alone', () => {
    expect(contentsAsCards(PAGE)).toContain('<ol><li>untouched</li></ol>');
    expect(contentsAsCards('<p>No contents</p>')).toBe('<p>No contents</p>');
  });
});

describe('actionsHtml', () => {
  it('renders buttons, the primary one first with an arrow and external links marked', () => {
    const html = actionsHtml([
      { label: 'Start reading', href: 'a.html', primary: true },
      { label: 'Source', href: 'https://example.com', external: true },
    ]);
    expect(html.startsWith('<div class="actions"><a class="button primary" href="a.html">')).toBe(
      true,
    );
    expect(html).toContain('<a class="button" href="https://example.com" rel="noopener">');
    expect(html.match(/<svg/g)).toHaveLength(2);
  });

  it('renders nothing without actions', () => {
    expect(actionsHtml([])).toBe('');
  });
});
