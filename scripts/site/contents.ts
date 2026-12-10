import type { StateCore } from 'markdown-it';

export interface ContentsEntry {
  id: string;
  level: 2 | 3;
  html: string;
}

export interface ContentsEnvironment {
  [key: string | symbol]: unknown;
  contents?: ContentsEntry[];
}

export function slugOf(text: string): string {
  return text
    .toLowerCase()
    .replace(/\$[^$]*\$/g, (math) => math.replace(/[\\{}^_$]/g, ' '))
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function uniqueSlug(text: string, taken: Set<string>): string {
  const base = slugOf(text) || 'section';
  let slug = base;
  for (let index = 2; taken.has(slug); index++) slug = `${base}-${index}`;
  taken.add(slug);
  return slug;
}

export function headingContents(markdown: StateCore['md']): void {
  markdown.core.ruler.push('heading_contents', (state) => {
    const environment = state.env as ContentsEnvironment;
    const contents: ContentsEntry[] = [];
    const taken = new Set<string>();
    state.tokens.forEach((token, index) => {
      if (token.type !== 'heading_open' || (token.tag !== 'h2' && token.tag !== 'h3')) return;
      const source = state.tokens[index + 1]?.content ?? '';
      const id = uniqueSlug(source, taken);
      token.attrSet('id', id);
      contents.push({
        id,
        level: token.tag === 'h2' ? 2 : 3,
        html: state.md.renderInline(source),
      });
    });
    environment.contents = contents;
  });
}
