import { readFileSync } from 'node:fs';
import { isValidTitle, TITLE_RULES } from './change-types.ts';

const GIT_GENERATED_PATTERN = /^(Merge |Revert "|fixup! |squash! )/;

const messageFile = process.argv[2];
if (!messageFile) {
  console.error('Usage: node scripts/check-commit-msg.ts <message-file>');
  process.exit(1);
}

const subject = (readFileSync(messageFile, 'utf8').split(/\r?\n/)[0] ?? '').trim();

if (!GIT_GENERATED_PATTERN.test(subject) && !isValidTitle(subject)) {
  console.error(`\n✖ Invalid commit message: "${subject}"\n`);
  for (const line of TITLE_RULES) {
    console.error(`  ${line}`);
  }
  console.error('\n  See CODE_GUIDELINES.md for details.\n');
  process.exit(1);
}
