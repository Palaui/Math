import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { parseSync } from 'oxc-parser';

const CODE_EXTENSIONS = /\.(ts|tsx|mts|cts)$/;

function listCodeFiles(): string[] {
  const output = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], {
    encoding: 'utf8',
  });
  return output.split(/\r?\n/).filter((file) => CODE_EXTENSIONS.test(file));
}

function lineAt(source: string, offset: number): number {
  return source.slice(0, offset).split('\n').length;
}

const args = process.argv.slice(2);
const files = (args.length > 0 ? args : listCodeFiles()).filter((file) =>
  CODE_EXTENSIONS.test(file),
);

const problems: string[] = [];

for (const file of files) {
  const source = readFileSync(file, 'utf8');
  const { comments } = parseSync(file, source);
  for (const comment of comments) {
    const text = comment.value.trim().split(/\r?\n/)[0];
    problems.push(`  ${file}:${lineAt(source, comment.start)}  ${text}`);
  }
}

if (problems.length > 0) {
  console.error('\n✖ Code comments are not allowed:\n');
  for (const problem of problems) console.error(problem);
  console.error('\n  Use clear names instead. See CODE_GUIDELINES.md for details.\n');
  process.exit(1);
}
