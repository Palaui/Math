import { type BlockStart, blockStart, resultLabel } from './results.ts';

export interface ResultReference {
  name: string;
  label: string;
  sitePath: string;
  id: string;
}

export function leanReferences(markdown: string, sitePath: string): ResultReference[] {
  const references: ResultReference[] = [];
  let current: { id: string; label: string } | null = null;
  for (const paragraph of markdown.split(/\r?\n\s*\r?\n/)) {
    const text = paragraph.trim();
    if (text.startsWith('#')) {
      current = null;
      continue;
    }
    const start: BlockStart = blockStart(text);
    if (start && (start.kind === 'definition' || start.kind === 'result')) {
      current = { id: start.id, label: resultLabel(text) ?? start.id };
    } else if (start?.kind === 'lean-list' && current) {
      for (const name of start.names) references.push({ name, sitePath, ...current });
    }
  }
  return references;
}
