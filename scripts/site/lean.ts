import type { Element, ElementContent } from 'hast';
import { codeToHtml } from 'shiki';

const DECLARATION =
  /^(?:@\[[^\]]*\]\s*)?(?:(?:private|protected|noncomputable|public)\s+)*(?:theorem|lemma|def|abbrev|structure|inductive|class|instance)\s+([^\s:({[]+)/;
const NAMESPACE = /^namespace\s+(\S+)/;
const END = /^end(?:\s+(\S+))?\s*$/;
const SECTION = /^(?:@\[[^\]]*\]\s*)?(?:public\s+)?section\b/;
const IDENTIFIER = /[A-Za-z_][A-Za-z0-9_'.]*[A-Za-z0-9_']|[A-Za-z_]/g;
export const ROOT_MARK = '@@ROOT@@';

export interface LeanDeclaration {
  name: string;
  sourcePath: string;
  startLine: number;
  code: string;
}

export interface BackLink {
  label: string;
  href: string;
}

export interface HighlightOptions {
  anchors?: boolean;
  startLine?: number;
  linkFor?: (identifier: string) => string | undefined;
  backLinks?: Map<string, BackLink[]>;
}

export function declarationAnchors(source: string): Map<number, string> {
  const anchors = new Map<number, string>();
  const scopes: string[] = [];
  source.split(/\r?\n/).forEach((text, index) => {
    const namespace = NAMESPACE.exec(text);
    if (namespace?.[1]) {
      scopes.push(namespace[1]);
      return;
    }
    if (SECTION.test(text)) {
      scopes.push('');
      return;
    }
    if (END.test(text)) {
      scopes.pop();
      return;
    }
    const declaration = DECLARATION.exec(text);
    if (declaration?.[1]) {
      const prefix = scopes.filter((scope) => scope !== '').join('.');
      anchors.set(index + 1, prefix === '' ? declaration[1] : `${prefix}.${declaration[1]}`);
    }
  });
  return anchors;
}

export function leanDeclarations(source: string, sourcePath: string): LeanDeclaration[] {
  const lines = source.split(/\r?\n/);
  const anchors = declarationAnchors(source);
  const isBoundary = (line: number): boolean => {
    const text = lines[line - 1] ?? '';
    return anchors.has(line) || NAMESPACE.test(text) || END.test(text) || SECTION.test(text);
  };
  return [...anchors].map(([startLine, name]) => {
    let endLine = startLine;
    while (endLine < lines.length && !isBoundary(endLine + 1)) endLine += 1;
    while (endLine > startLine && (lines[endLine - 1] ?? '').trim() === '') endLine -= 1;
    return { name, sourcePath, startLine, code: lines.slice(startLine - 1, endLine).join('\n') };
  });
}

export function identifierResolver(names: string[]): (identifier: string) => string | undefined {
  const keys = new Map<string, string | null>();
  const register = (key: string, name: string): void => {
    const existing = keys.get(key);
    keys.set(key, existing === undefined || existing === name ? name : null);
  };
  for (const name of names) {
    register(name, name);
    const parts = name.split('.');
    for (let start = 1; start < parts.length; start += 1)
      register(parts.slice(start).join('.'), name);
  }
  return (identifier) => keys.get(identifier) ?? undefined;
}

function linkedText(
  text: string,
  style: unknown,
  linkFor: (identifier: string) => string | undefined,
): ElementContent[] {
  const pieces: ElementContent[] = [];
  let last = 0;
  const span = (value: string): Element => ({
    type: 'element',
    tagName: 'span',
    properties: style === undefined ? {} : { style: style as string },
    children: [{ type: 'text', value }],
  });
  for (const match of text.matchAll(IDENTIFIER)) {
    const href = linkFor(match[0]);
    if (href === undefined) continue;
    const at = match.index ?? 0;
    if (at > last) pieces.push(span(text.slice(last, at)));
    pieces.push({
      type: 'element',
      tagName: 'a',
      properties: {
        href,
        className: ['lean-ref'],
        ...(style === undefined ? {} : { style: style as string }),
      },
      children: [{ type: 'text', value: match[0] }],
    });
    last = at + match[0].length;
  }
  if (last === 0) return [span(text)];
  if (last < text.length) pieces.push(span(text.slice(last)));
  return pieces;
}

export async function highlightLean(
  source: string,
  options: HighlightOptions = {},
): Promise<string> {
  const trimmed = source.trimEnd();
  const anchors =
    options.anchors === false ? new Map<number, string>() : declarationAnchors(trimmed);
  const firstLine = options.startLine ?? 1;
  const { linkFor, backLinks } = options;
  return codeToHtml(trimmed, {
    lang: 'lean4',
    themes: { light: 'github-light', dark: 'github-dark' },
    defaultColor: false,
    transformers: [
      {
        pre(node) {
          if (firstLine !== 1) {
            const style =
              typeof node.properties.style === 'string' ? `${node.properties.style};` : '';
            node.properties.style = `${style}counter-reset: line ${firstLine - 1}`;
          }
        },
        line(node, line) {
          if (linkFor) {
            node.children = node.children.flatMap((child) => {
              if (child.type !== 'element' || child.tagName !== 'span') return [child];
              const text = child.children[0];
              if (child.children.length !== 1 || text?.type !== 'text') return [child];
              return linkedText(text.value, child.properties.style, linkFor);
            });
          }
          const name = anchors.get(line);
          if (name === undefined) return;
          node.properties.id = name;
          for (const link of backLinks?.get(name) ?? []) {
            node.children.push({
              type: 'element',
              tagName: 'a',
              properties: { href: link.href, className: ['lean-back'] },
              children: [{ type: 'text', value: `↩ ${link.label}` }],
            });
          }
        },
      },
    ],
  });
}
