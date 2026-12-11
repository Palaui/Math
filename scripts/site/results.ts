import type { StateCore, Token } from 'markdown-it';

const RESULT_PATTERN =
  /^\*\*(Definition|Lemma|Proposition|Theorem|Corollary|Conjecture)\s+(\d+(?:\.\d+)*)\b/;
const PROOF_PATTERN = /^\*Proof\b/;
const IDEA_PATTERN = /^\*Idea\b/;
const COMPUTATION_PATTERN = /^\*Computation\b/;
const REMARK_PATTERN = /^\*Remark\b/;
const PLAIN_PATTERN = /^\*In plain words\.\*/;
const LEAN_NOTE_PATTERN = /^\*In Lean\.\*/;
const LEAN_LIST_PATTERN = /^Lean:/;
const LEAN_NAME_PATTERN = /\[`([^`]+)`\]\([^)]*\)/g;

export type BlockStart =
  | { kind: 'definition' | 'result'; id: string }
  | { kind: 'proof' | 'idea' | 'computation' | 'remark' }
  | { kind: 'plain' | 'lean-note' }
  | { kind: 'lean-list'; names: string[] }
  | null;

export interface ResultsEnvironment {
  leanSnippets?: Map<string, string>;
}

export function blockStart(inlineSource: string): BlockStart {
  const result = RESULT_PATTERN.exec(inlineSource);
  if (result?.[1] && result[2]) {
    const name = result[1].toLowerCase();
    return {
      kind: name === 'definition' ? 'definition' : 'result',
      id: `${name}-${result[2].replaceAll('.', '-')}`,
    };
  }
  if (PROOF_PATTERN.test(inlineSource)) return { kind: 'proof' };
  if (IDEA_PATTERN.test(inlineSource)) return { kind: 'idea' };
  if (COMPUTATION_PATTERN.test(inlineSource)) return { kind: 'computation' };
  if (REMARK_PATTERN.test(inlineSource)) return { kind: 'remark' };
  if (PLAIN_PATTERN.test(inlineSource)) return { kind: 'plain' };
  if (LEAN_NOTE_PATTERN.test(inlineSource)) return { kind: 'lean-note' };
  if (LEAN_LIST_PATTERN.test(inlineSource)) {
    return {
      kind: 'lean-list',
      names: [...inlineSource.matchAll(LEAN_NAME_PATTERN)].map((m) => m[1] ?? ''),
    };
  }
  return null;
}

export function resultLabel(inlineSource: string): string | undefined {
  const result = RESULT_PATTERN.exec(inlineSource);
  return result ? `${result[1]} ${result[2]}` : undefined;
}

type Part = 'math' | 'plain' | 'lean';

interface Slot {
  token: Token;
  render: (grouped: boolean) => string;
}

interface OpenBlock {
  id: string;
  kind: 'definition' | 'result';
  slots: Slot[];
  part: Part;
  innerOpen: boolean;
  statementOpen: boolean;
  hasPlain: boolean;
  hasLean: boolean;
  title: Token;
  statement: Token;
  statementOpenToken: Token;
  statementCloseToken: Token | undefined;
}

const PART_LABELS: Record<Part, string> = {
  math: 'Mathematics',
  plain: 'In plain words',
  lean: 'Lean',
};

function htmlToken(state: StateCore, content: string): Token {
  const token = new state.Token('html_block', '', 0);
  token.content = content;
  return token;
}

function tabsHtml(block: OpenBlock): string {
  const available: Record<Part, boolean> = {
    math: true,
    plain: block.hasPlain,
    lean: block.hasLean,
  };
  const buttons = (Object.keys(PART_LABELS) as Part[]).map((part) => {
    const selected = part === 'math';
    const disabled = available[part] ? '' : ` disabled title="Not formalized in Lean yet"`;
    return `<button type="button" role="tab" data-part="${part}" aria-selected="${selected}"${disabled}>${PART_LABELS[part]}</button>`;
  });
  return `<div class="block-tabs" role="tablist" aria-label="Views of this result">${buttons.join('')}</div>\n`;
}

function stripLeadingLabel(inline: Token): void {
  const children = inline.children ?? [];
  const closing = children.findIndex(
    (child) => child.type === 'em_close' || child.type === 'strong_close',
  );
  const rest = children.slice(closing + 1);
  const first = rest[0];
  if (first?.type === 'text') first.content = first.content.trimStart();
  inline.children = rest;
}

function splitTitle(block: OpenBlock): void {
  const children = block.statement.children ?? [];
  const closing = children.findIndex((child) => child.type === 'strong_close');
  block.title.children = children.slice(0, closing + 1);
  const rest = children.slice(closing + 1);
  const first = rest[0];
  if (first?.type === 'text') first.content = first.content.trimStart();
  block.statement.children = rest;
  const empty = rest.every((child) => child.type === 'text' && child.content.trim() === '');
  if (empty) {
    block.statementOpenToken.hidden = true;
    if (block.statementCloseToken) block.statementCloseToken.hidden = true;
  }
}

function leanListHtml(names: string[], snippets: Map<string, string>): string {
  return names
    .map((name) => {
      const snippet = snippets.get(name);
      if (snippet === undefined) throw new Error(`No Lean declaration named ${name}`);
      return snippet;
    })
    .join('\n');
}

export function resultBoxes(markdown: StateCore['md']): void {
  markdown.core.ruler.push('result_boxes', (state) => {
    const snippets = (state.env as ResultsEnvironment | undefined)?.leanSnippets;
    const output: Token[] = [];
    let block: OpenBlock | null = null;
    let looseOpen = false;

    const slot = (open: OpenBlock, render: (grouped: boolean) => string): void => {
      const token = htmlToken(state, '');
      open.slots.push({ token, render });
      output.push(token);
    };
    const closeInner = (open: OpenBlock): void => {
      if (open.statementOpen) {
        slot(open, () => '</div>\n');
        open.statementOpen = false;
      }
      if (open.innerOpen) {
        slot(open, () => '</div>\n');
        open.innerOpen = false;
      }
    };
    const switchPart = (open: OpenBlock, part: Part): void => {
      closeInner(open);
      if (open.part === part) return;
      open.part = part;
      slot(open, () => `</div>\n<div class="block-part" data-part="${part}" hidden>\n`);
    };
    const closeBlock = (): void => {
      if (looseOpen) output.push(htmlToken(state, '</div>\n'));
      looseOpen = false;
      if (!block) return;
      const open = block;
      closeInner(open);
      slot(open, (grouped) => (grouped ? '</div>\n</section>\n' : ''));
      const grouped = open.hasPlain || open.hasLean;
      if (grouped) splitTitle(open);
      for (const { token, render } of open.slots) token.content = render(grouped);
      block = null;
    };

    state.tokens.forEach((token, index) => {
      if (token.level === 0 && token.type === 'heading_open') closeBlock();
      if (token.level === 0 && token.type === 'paragraph_open') {
        const inline = state.tokens[index + 1];
        const start = blockStart(inline?.content ?? '');
        if (start && inline && (start.kind === 'definition' || start.kind === 'result')) {
          closeBlock();
          const { id, kind } = start;
          const title = new state.Token('inline', '', 0);
          title.children = [];
          const open: OpenBlock = {
            id,
            kind,
            slots: [],
            part: 'math',
            innerOpen: false,
            statementOpen: true,
            hasPlain: false,
            hasLean: false,
            title,
            statement: inline,
            statementOpenToken: token,
            statementCloseToken: state.tokens[index + 2],
          };
          block = open;
          slot(open, (grouped) =>
            grouped
              ? `<section class="block ${kind}" id="${id}">\n<div class="block-head"><p class="block-title">`
              : `<div class="box ${kind}" id="${id}"><a class="anchor" href="#${id}" aria-label="Link to this">#</a>\n`,
          );
          output.push(title);
          slot(open, (grouped) =>
            grouped
              ? `</p>\n${tabsHtml(open)}<a class="block-anchor" href="#${id}" aria-label="Link to this">#</a></div>\n<div class="block-part" data-part="math">\n<div class="box ${kind}">\n`
              : '',
          );
        } else if (start && block && start.kind === 'plain') {
          block.hasPlain = true;
          switchPart(block, 'plain');
          stripLeadingLabel(inline as Token);
        } else if (start && block && start.kind === 'lean-note') {
          block.hasLean = true;
          switchPart(block, 'lean');
          stripLeadingLabel(inline as Token);
        } else if (start && block && start.kind === 'lean-list' && snippets) {
          block.hasLean = true;
          switchPart(block, 'lean');
          token.hidden = true;
          if (inline) inline.children = [];
          const close = state.tokens[index + 2];
          if (close) close.hidden = true;
          output.push(
            htmlToken(
              state,
              `<div class="lean-snippets">\n${leanListHtml(start.names, snippets)}</div>\n`,
            ),
          );
        } else if (
          start &&
          (start.kind === 'proof' ||
            start.kind === 'idea' ||
            start.kind === 'computation' ||
            start.kind === 'remark')
        ) {
          const kind = start.kind;
          if (block) {
            switchPart(block, 'math');
            block.innerOpen = true;
            slot(block, () => `<div class="${kind}">\n`);
          } else {
            if (looseOpen) output.push(htmlToken(state, '</div>\n'));
            output.push(htmlToken(state, `<div class="${kind}">\n`));
            looseOpen = true;
          }
        }
      }
      output.push(token);
    });
    closeBlock();
    state.tokens = output;
  });
}

const VIEW_CHOICES: [string, string][] = [
  ['math', 'Mathematics'],
  ['plain', 'In plain words'],
  ['lean', 'Lean'],
];

export function viewSwitchHtml(): string {
  const buttons = VIEW_CHOICES.map(
    ([view, label]) =>
      `<button type="button" data-view-choice="${view}" aria-pressed="${view === 'math'}">${label}</button>`,
  ).join('');
  return `<div class="view-switch" role="group" aria-label="Read every result as"><span class="view-switch-label">Read as</span><div class="block-tabs">${buttons}</div></div>\n`;
}

export function withViewSwitch(html: string): string {
  if (!html.includes('<section class="block ')) return html;
  const heading = html.indexOf('</h1>');
  if (heading === -1) return `${viewSwitchHtml()}${html}`;
  const paragraph = html.indexOf('</p>\n', heading);
  const section = html.indexOf('<h2', heading);
  const at =
    paragraph !== -1 && (section === -1 || paragraph < section)
      ? paragraph + '</p>\n'.length
      : heading + '</h1>'.length + 1;
  return `${html.slice(0, at)}${viewSwitchHtml()}${html.slice(at)}`;
}
