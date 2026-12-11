import { codeToHtml } from 'shiki';

const DECLARATION =
  /^(?:@\[[^\]]*\]\s*)?(?:(?:private|protected|noncomputable|public)\s+)*(?:theorem|lemma|def|abbrev|structure|inductive|class|instance)\s+([^\s:({[]+)/;
const NAMESPACE = /^namespace\s+(\S+)/;
const END = /^end(?:\s+(\S+))?\s*$/;
const SECTION = /^(?:@\[[^\]]*\]\s*)?(?:public\s+)?section\b/;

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

export async function highlightLean(source: string): Promise<string> {
  const trimmed = source.trimEnd();
  const anchors = declarationAnchors(trimmed);
  return codeToHtml(trimmed, {
    lang: 'lean4',
    themes: { light: 'github-light', dark: 'github-dark' },
    defaultColor: false,
    transformers: [
      {
        line(node, line) {
          const name = anchors.get(line);
          if (name !== undefined) node.properties.id = name;
        },
      },
    ],
  });
}
