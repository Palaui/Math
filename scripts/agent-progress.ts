import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

interface Agent {
  line: string;
  done: number;
  total: number;
  first?: { at: number; done: number };
  changedAt: number;
  finished: boolean;
}

const FINISHED = /^(?:\d\d:\d\d\s+)?(DONE|BLOCKED)\b/;
const COUNT = /(\d+)\s*\/\s*(\d+)/;
const SILENT_AFTER = 15 * 60_000;

export function lastLine(text: string): string {
  const lines = text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  return lines.at(-1) ?? '';
}

export function update(
  agent: Agent | undefined,
  line: string,
  now: number,
): { agent: Agent; finishedNow: boolean } {
  const a: Agent = agent ?? { line: '', done: 0, total: 0, changedAt: now, finished: false };
  if (line === a.line) return { agent: a, finishedNow: false };
  const count = COUNT.exec(line);
  if (count) {
    a.done = Number(count[1]);
    a.total = Number(count[2]);
    a.first ??= { at: now, done: a.done };
  }
  const finished = FINISHED.test(line);
  const finishedNow = finished && !a.finished;
  a.finished = finished;
  a.line = line;
  a.changedAt = now;
  return { agent: a, finishedNow };
}

function eta(a: Agent, now: number): string {
  if (!a.first || a.finished || !a.total || a.done <= a.first.done) return '';
  const perMs = (a.done - a.first.done) / (now - a.first.at);
  return ` ~${Math.round((a.total - a.done) / perMs / 60_000)}m left`;
}

export function summary(agents: Map<string, Agent>, now: number, estimate = true): string {
  return [...agents]
    .map(([name, a]) => {
      const state = FINISHED.exec(a.line)?.[1];
      const silent = !a.finished && now - a.changedAt > SILENT_AFTER ? ' SILENT' : '';
      const note = state
        ? ` ${state}`
        : ` ${a.line
            .replace(/^\d\d:\d\d\s*/, '')
            .replace(COUNT, '')
            .trim()
            .slice(0, 40)}`;
      const count = a.total ? ` ${a.done}/${a.total}` : '';
      return `${name}${count}${estimate ? eta(a, now) : ''}${silent}${note}`.trimEnd();
    })
    .join(' · ');
}

async function watch(dir: string, everySeconds: number, expected: number): Promise<void> {
  const agents = new Map<string, Agent>();
  let printed = '';
  let printedAt = 0;
  for (;;) {
    const now = Date.now();
    let urgent = false;
    for (const file of readdirSync(dir)
      .filter((f) => f.endsWith('.log'))
      .sort()) {
      const line = lastLine(readFileSync(join(dir, file), 'utf8'));
      if (!line) continue;
      const name = file.slice(0, -'.log'.length);
      const { agent, finishedNow } = update(agents.get(name), line, now);
      agents.set(name, agent);
      urgent ||= finishedNow;
    }
    const key = summary(agents, now, false);
    if (key && key !== printed && (urgent || now - printedAt >= everySeconds * 1000)) {
      console.log(`${new Date().toTimeString().slice(0, 5)} ${summary(agents, now)}`);
      printed = key;
      printedAt = now;
    }
    if (expected > 0 && agents.size >= expected && [...agents.values()].every((a) => a.finished))
      return;
    await new Promise((resolve) => setTimeout(resolve, 5000));
  }
}

if (import.meta.main) {
  const [dir, seconds = '180', expected = '0'] = process.argv.slice(2);
  if (!dir) {
    console.error(
      'usage: node scripts/agent-progress.ts <progress dir> [seconds between summaries] [agents expected]',
    );
    process.exit(2);
  }
  await watch(dir, Number(seconds), Number(expected));
}
