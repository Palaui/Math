import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { BASE_BRANCH, isProtected } from './protected-branches.ts';
import { branchesWithoutBump, parsePushes } from './version-bump.ts';

function currentBranch(): string {
  try {
    return execFileSync('git', ['symbolic-ref', '--short', '-q', 'HEAD'], {
      encoding: 'utf8',
    }).trim();
  } catch {
    return '';
  }
}

const mode = process.argv[2];
const pushes = mode === 'push' ? parsePushes(readFileSync(0, 'utf8')) : [];
const blocked =
  mode === 'push'
    ? pushes.map((push) => push.branch).filter(isProtected)
    : [currentBranch()].filter(isProtected);

if (blocked.length > 0) {
  const action = mode === 'push' ? 'push to' : mode === 'merge' ? 'merge into' : 'commit on';
  console.error(`\n✖ You can't ${action} ${blocked.join(', ')} directly.\n`);
  console.error(`  Work on a branch made from ${BASE_BRANCH} and open a PR:`);
  console.error('    git switch -c added/my-change\n');
  console.error('  See CODE_GUIDELINES.md for details.\n');
  process.exit(1);
}

const notBumped = branchesWithoutBump(pushes);

if (notBumped.length > 0) {
  console.error(`\n✖ The version wasn't bumped: ${notBumped.join(', ')}.\n`);
  console.error('  Every PR bumps the patch version once. Bump it, commit and push again:');
  console.error('    npm version patch --no-git-tag-version\n');
  console.error('  See CODE_GUIDELINES.md, Versions.\n');
  process.exit(1);
}
