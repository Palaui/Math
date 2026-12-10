import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = join(import.meta.dirname, '..', '..');

function sources(dir: string): string[] {
  if (!existsSync(join(ROOT, dir))) {
    return [];
  }
  return readdirSync(join(ROOT, dir), { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? sources(join(dir, entry.name))
      : entry.name.endsWith('.ts')
        ? [normalize(join(dir, entry.name))]
        : [],
  );
}

function runtimeImports(file: string): string[] {
  const text = readFileSync(join(ROOT, file), 'utf8');
  return [...text.matchAll(/^import (?!type )([^;]*?)from '(\.[^']+)';/gms)].flatMap((match) => {
    const named = (match[1] ?? '').match(/\{([^}]*)\}/);
    const onlyTypes =
      named?.[1]
        ?.split(',')
        .every((each) => each.trim() === '' || each.trim().startsWith('type ')) ?? false;
    return onlyTypes ? [] : [normalize(join(dirname(file), match[2] ?? ''))];
  });
}

function cycles(graph: ReadonlyMap<string, readonly string[]>): string[][] {
  const order = new Map<string, number>();
  const lowest = new Map<string, number>();
  const stack: string[] = [];
  const open = new Set<string>();
  const found: string[][] = [];
  const visit = (node: string) => {
    order.set(node, order.size);
    lowest.set(node, order.get(node) ?? 0);
    stack.push(node);
    open.add(node);
    for (const next of graph.get(node) ?? []) {
      if (!graph.has(next)) {
        continue;
      }
      if (!order.has(next)) {
        visit(next);
        lowest.set(node, Math.min(lowest.get(node) ?? 0, lowest.get(next) ?? 0));
      } else if (open.has(next)) {
        lowest.set(node, Math.min(lowest.get(node) ?? 0, order.get(next) ?? 0));
      }
    }
    if (lowest.get(node) === order.get(node)) {
      const group: string[] = [];
      let each: string | undefined;
      do {
        each = stack.pop();
        if (each) {
          open.delete(each);
          group.push(each);
        }
      } while (each && each !== node);
      if (group.length > 1) {
        found.push(group.sort());
      }
    }
  };
  for (const node of graph.keys()) {
    if (!order.has(node)) {
      visit(node);
    }
  }
  return found;
}

describe('the modules (ARCHITECTURE.md)', () => {
  it('never import each other in a circle, so none can be read before it is ready', () => {
    const files = sources('src');
    const graph = new Map(files.map((file) => [file, runtimeImports(file)]));
    expect(cycles(graph)).toEqual([]);
  });

  it('let platform take only types from core, as the layer table says', () => {
    const core = normalize(join('src', 'core'));
    const leaks = sources(join('src', 'platform')).flatMap((file) =>
      runtimeImports(file)
        .filter((target) => target.startsWith(core))
        .map((target) => `${file} -> ${target}`),
    );
    expect(leaks).toEqual([]);
  });
});
