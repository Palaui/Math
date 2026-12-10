import { execFileSync } from 'node:child_process';
import { isValidBranchName, TYPES } from './change-types.ts';
import { isProtected } from './protected-branches.ts';

function currentBranch(): string {
  try {
    return execFileSync('git', ['symbolic-ref', '--short', '-q', 'HEAD'], {
      encoding: 'utf8',
    }).trim();
  } catch {
    return '';
  }
}

const branch = currentBranch();

if (branch !== '' && !isProtected(branch) && !isValidBranchName(branch)) {
  console.error(`\n✖ The branch name "${branch}" doesn't follow the format.\n`);
  console.error('  Expected: <type>/<kebab-description>');
  console.error(`  Types:    ${TYPES.map((type) => type.toLowerCase()).join(', ')}`);
  console.error('  Example:  added/player-jump\n');
  console.error('  Rename it and commit again:');
  console.error('    git branch -m added/my-change\n');
  process.exit(1);
}
