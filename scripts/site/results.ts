import type { StateCore, Token } from 'markdown-it';

const RESULT_PATTERN =
  /^\*\*(Definition|Lemma|Proposition|Theorem|Corollary|Conjecture)\s+(\d+(?:\.\d+)*)\b/;
const PROOF_PATTERN = /^\*Proof\b/;

export type BlockStart = { kind: 'definition' | 'result'; id: string } | { kind: 'proof' } | null;

export function blockStart(inlineSource: string): BlockStart {
  const result = RESULT_PATTERN.exec(inlineSource);
  if (result?.[1] && result[2]) {
    const name = result[1].toLowerCase();
    return {
      kind: name === 'definition' ? 'definition' : 'result',
      id: `${name}-${result[2].replaceAll('.', '-')}`,
    };
  }
  return PROOF_PATTERN.test(inlineSource) ? { kind: 'proof' } : null;
}

function htmlToken(state: StateCore, content: string): Token {
  const token = new state.Token('html_block', '', 0);
  token.content = content;
  return token;
}

function openingHtml(start: NonNullable<BlockStart>): string {
  if (start.kind === 'proof') return '<div class="proof">\n';
  return `<div class="box ${start.kind}" id="${start.id}"><a class="anchor" href="#${start.id}" aria-label="Link to this">#</a>\n`;
}

export function resultBoxes(markdown: StateCore['md']): void {
  markdown.core.ruler.push('result_boxes', (state) => {
    const output: Token[] = [];
    let open = false;
    const close = (): void => {
      if (open) output.push(htmlToken(state, '</div>\n'));
      open = false;
    };
    state.tokens.forEach((token, index) => {
      if (token.level === 0 && token.type === 'heading_open') close();
      if (token.level === 0 && token.type === 'paragraph_open') {
        const start = blockStart(state.tokens[index + 1]?.content ?? '');
        if (start) {
          close();
          output.push(htmlToken(state, openingHtml(start)));
          open = true;
        }
      }
      output.push(token);
    });
    close();
    state.tokens = output;
  });
}
