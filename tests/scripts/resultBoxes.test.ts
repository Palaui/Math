import { describe, expect, it } from 'vitest';
import { renderMarkdown } from '../../scripts/site/markdown.ts';
import { blockStart } from '../../scripts/site/results.ts';

describe('result boxes', () => {
  it('recognises definitions, results and proofs by their label', () => {
    expect(blockStart('**Definition 1 (lattice point).** A point')).toEqual({
      kind: 'definition',
      id: 'definition-1',
    });
    expect(blockStart('**Lemma 7.** Every')).toEqual({ kind: 'result', id: 'lemma-7' });
    expect(blockStart('**Theorem 2.3 (Pick).**')).toEqual({ kind: 'result', id: 'theorem-2-3' });
    expect(blockStart('*Proof of Theorem 5.* Cut')).toEqual({ kind: 'proof' });
    expect(blockStart('*Idea.* Count twice.')).toEqual({ kind: 'idea' });
    expect(blockStart('*Computation.* The sum is')).toEqual({ kind: 'computation' });
    expect(blockStart('*Remark.* So')).toEqual({ kind: 'remark' });
    expect(blockStart('The proof has three steps.')).toBeNull();
    expect(blockStart('**Lemma** without a number')).toBeNull();
  });

  it('keeps a box open until the next label or heading, and leaves plain text outside', () => {
    const { html } = renderMarkdown(
      [
        '# Page',
        '**Definition 3.** For a polygon:',
        '- one',
        'Lean: `x`.',
        '**Lemma 4.** A claim.',
        '*Proof.* First.',
        '',
        'Second.',
        '## Next',
        'Plain text.',
      ].join('\n\n'),
      'projects/pick/theory/page.md',
    );
    const definition = html.slice(html.indexOf('id="definition-3"'), html.indexOf('id="lemma-4"'));
    expect(definition).toContain('<li>one</li>');
    expect(definition).toContain('Lean:');
    const proof = html.slice(html.indexOf('class="proof"'), html.indexOf('<h2'));
    expect(proof).toContain('First.');
    expect(proof).toContain('Second.');
    expect(html.match(/<div/g)).toHaveLength(3);
    expect(html.match(/<\/div>/g)).toHaveLength(3);
    expect(html.slice(html.indexOf('<h2'))).not.toContain('</div>');
    expect(html).toContain('href="#lemma-4"');
  });
});

describe('idea and computation', () => {
  it('sets the idea, the argument and the computation apart, in that order', () => {
    const { html } = renderMarkdown(
      [
        '**Lemma 2.** A claim.',
        '*Idea.* Count twice.',
        '*Proof.* The argument. $\\square$',
        '*Computation.* The sum.',
        '| a | b |\n|---|---|\n| 1 | 2 |',
        '## Next',
      ].join('\n\n'),
      'projects/pick/theory/page.md',
    );
    const idea = html.indexOf('class="idea"');
    const proof = html.indexOf('class="proof"');
    const computation = html.indexOf('class="computation"');
    expect(idea).toBeGreaterThan(html.indexOf('id="lemma-2"'));
    expect(proof).toBeGreaterThan(idea);
    expect(computation).toBeGreaterThan(proof);
    expect(html.slice(computation, html.indexOf('<h2'))).toContain('<table>');
    expect(html.slice(proof, computation)).not.toContain('The sum.');
  });
});

describe('remark', () => {
  it('closes the statement before it', () => {
    const { html } = renderMarkdown(
      ['**Theorem 1 (Known).** A statement.', '*Remark.* A comment.'].join('\n\n'),
      'projects/pick/theory/page.md',
    );
    const box = html.slice(html.indexOf('id="theorem-1"'), html.indexOf('class="remark"'));
    expect(box).not.toContain('A comment.');
    expect(html).toContain('class="remark"');
  });
});
