import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const LEAN_EXTENSION = /\.lean$/;

export interface LeanComment {
  line: number;
  text: string;
}

export function findLeanComments(source: string): LeanComment[] {
  const comments: LeanComment[] = [];
  let line = 1;
  let inString = false;
  for (let index = 0; index < source.length; index++) {
    const character = source[index];
    if (character === '\n') {
      line++;
      continue;
    }
    if (inString) {
      if (character === '\\') index++;
      else if (character === '"') inString = false;
      continue;
    }
    if (character === '"') {
      inString = true;
      continue;
    }
    const pair = source.slice(index, index + 2);
    if (pair === '--' || pair === '/-') {
      const lineEnd = source.indexOf('\n', index);
      comments.push({
        line,
        text: source.slice(index, lineEnd === -1 ? undefined : lineEnd).trim(),
      });
      if (pair === '--') {
        index = lineEnd === -1 ? source.length : lineEnd - 1;
      } else {
        const close = source.indexOf('-/', index + 2);
        const end = close === -1 ? source.length : close + 2;
        line += source.slice(index, end).split('\n').length - 1;
        index = end - 1;
      }
    }
  }
  return comments;
}

function listLeanFiles(): string[] {
  const output = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], {
    encoding: 'utf8',
  });
  return output.split(/\r?\n/).filter((file) => LEAN_EXTENSION.test(file));
}

function main(): void {
  const args = process.argv.slice(2);
  const files = (args.length > 0 ? args : listLeanFiles()).filter((file) =>
    LEAN_EXTENSION.test(file),
  );
  const problems = files.flatMap((file) =>
    findLeanComments(readFileSync(file, 'utf8')).map(
      (comment) => `  ${file}:${comment.line}  ${comment.text}`,
    ),
  );
  if (problems.length > 0) {
    console.error('\n✖ Lean comments and docstrings are not allowed:\n');
    for (const problem of problems) console.error(problem);
    console.error('\n  Use clear names instead. See CODE_GUIDELINES.md for details.\n');
    process.exit(1);
  }
}

if (import.meta.url === `file:///${process.argv[1]?.replaceAll('\\', '/')}`) main();
