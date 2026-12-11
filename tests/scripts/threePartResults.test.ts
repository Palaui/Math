import { describe, expect, it } from 'vitest';
import { identifierResolver, leanDeclarations } from '../../scripts/site/lean.ts';
import { leanReferences } from '../../scripts/site/leanReferences.ts';
import { renderMarkdown } from '../../scripts/site/markdown.ts';

const PAGE = [
  '# Page',
  '**Lemma 6 (area).** A triangle has area $|d|/2$.',
  '*Proof.* Stretch it. $\\square$',
  '*In plain words.* It is a stretched half square.',
  '*In Lean.* By integration.',
  'Lean: [`Pick.volume_triangle`](../lean/Pick/Triangle.lean), [`Pick.cross`](../lean/Pick/Triangle.lean).',
  '**Lemma 7.** Every polygon is glued.',
  '*Proof.* Cut it.',
  '*In plain words.* A jigsaw.',
  '## Next',
  'Plain text.',
].join('\n\n');

const SNIPPETS = new Map([
  ['Pick.volume_triangle', '<pre>volume code</pre>\n'],
  ['Pick.cross', '<pre>cross code</pre>\n'],
]);

describe('three-part results', () => {
  const { html } = renderMarkdown(PAGE, 'projects/pick/theory/page.md', SNIPPETS);
  const lemma6 = html.slice(html.indexOf('id="lemma-6"'), html.indexOf('id="lemma-7"'));
  const lemma7 = html.slice(html.indexOf('id="lemma-7"'), html.indexOf('<h2'));

  it('puts the title in the head with three tabs, and each view in its own part', () => {
    expect(lemma6).toContain('<section class="block result"');
    expect(lemma6.slice(0, lemma6.indexOf('</p>'))).toContain('<strong>Lemma 6 (area).</strong>');
    expect(lemma6).toContain('data-part="math" aria-selected="true"');
    const plain = lemma6.slice(lemma6.indexOf('data-part="plain" hidden'));
    expect(plain).toContain('It is a stretched half square.');
    expect(plain).not.toContain('In plain words.');
    const lean = lemma6.slice(lemma6.indexOf('data-part="lean" hidden'));
    expect(lean).toContain('By integration.');
    expect(lean).toContain('volume code');
    expect(lean).toContain('cross code');
    expect(lean).not.toContain('Lean:');
  });

  it('keeps the statement and the proof in the mathematics view', () => {
    const math = lemma6.slice(
      lemma6.indexOf('class="block-part" data-part="math"'),
      lemma6.indexOf('data-part="plain" hidden'),
    );
    expect(math).toContain('A triangle has area');
    expect(math).toContain('class="proof"');
    expect(math).not.toContain('<strong>Lemma 6');
  });

  it('disables the Lean tab of a result without Lean', () => {
    expect(lemma7).toMatch(/data-part="lean" aria-selected="false" disabled/);
    expect(lemma6).not.toMatch(/data-part="lean" aria-selected="false" disabled/);
  });

  it('balances every opened tag and leaves text after a heading outside', () => {
    expect(html.match(/<div/g)?.length).toBe(html.match(/<\/div>/g)?.length);
    expect(html.match(/<section/g)?.length).toBe(html.match(/<\/section>/g)?.length);
    expect(html.slice(html.indexOf('<h2'))).not.toContain('</section>');
  });

  it('fails on a Lean name that does not exist', () => {
    expect(() =>
      renderMarkdown('**Lemma 1.** A.\n\nLean: [`Pick.nothing`](x.lean).', 'p.md', SNIPPETS),
    ).toThrow('Pick.nothing');
  });
});

describe('Lean declarations and references', () => {
  const source = [
    'namespace Pick',
    '',
    'def cross (u v : ℤ × ℤ) : ℤ := u.1 * v.2 - u.2 * v.1',
    '',
    'theorem cross_self (u : ℤ × ℤ) : cross u u = 0 := by',
    '  ring',
    '',
    '',
    'end Pick',
  ].join('\n');

  it('cuts a file into declarations, without the blank lines after them', () => {
    expect(leanDeclarations(source, 'Pick/A.lean')).toEqual([
      {
        name: 'Pick.cross',
        sourcePath: 'Pick/A.lean',
        startLine: 3,
        code: 'def cross (u v : ℤ × ℤ) : ℤ := u.1 * v.2 - u.2 * v.1',
      },
      {
        name: 'Pick.cross_self',
        sourcePath: 'Pick/A.lean',
        startLine: 5,
        code: 'theorem cross_self (u : ℤ × ℤ) : cross u u = 0 := by\n  ring',
      },
    ]);
  });

  it('resolves short names and drops ambiguous ones', () => {
    const resolve = identifierResolver(['Pick.cross', 'Pick.A.area', 'Pick.B.area']);
    expect(resolve('cross')).toBe('Pick.cross');
    expect(resolve('Pick.cross')).toBe('Pick.cross');
    expect(resolve('A.area')).toBe('Pick.A.area');
    expect(resolve('area')).toBeUndefined();
    expect(resolve('hd')).toBeUndefined();
  });

  it('finds which result each Lean name belongs to', () => {
    expect(leanReferences(PAGE, 'projects/pick/theory/page.html')).toEqual([
      {
        name: 'Pick.volume_triangle',
        label: 'Lemma 6',
        sitePath: 'projects/pick/theory/page.html',
        id: 'lemma-6',
      },
      {
        name: 'Pick.cross',
        label: 'Lemma 6',
        sitePath: 'projects/pick/theory/page.html',
        id: 'lemma-6',
      },
    ]);
  });
});

describe('page view switch', () => {
  it('sits after the introduction of a page that has blocks', () => {
    const { html } = renderMarkdown(
      `# Title\n\nIntro.\n\n${PAGE.replace('# Page\n\n', '')}`,
      'projects/pick/theory/page.md',
      SNIPPETS,
    );
    const switchAt = html.indexOf('class="view-switch"');
    expect(switchAt).toBeGreaterThan(html.indexOf('Intro.'));
    expect(switchAt).toBeLessThan(html.indexOf('id="lemma-6"'));
    expect(html.match(/data-view-choice=/g)).toHaveLength(3);
  });

  it('is left out of a page without blocks', () => {
    const { html } = renderMarkdown('# Title\n\nIntro.\n\n**Lemma 1.** A.', 'p.md');
    expect(html).not.toContain('view-switch');
  });
});
