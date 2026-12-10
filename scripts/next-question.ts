import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const DESIGN_DIR = 'design';
const EXAMPLE_FILES = /(DESIGN_GUIDELINES|_Template)\.md$/;
const ASKED_QUESTION = /^\*\*(\d+)\. /gm;
const RECORDED_ANSWER = /^- \*\*(\d+) [A-Z]\b/gm;
const CITED_ANSWERS = /\banswers? (\d+ [A-Z]\b(?:(?:, | and |; )\d+ [A-Z]\b)*)/g;

interface Found {
  number: number;
  file: string;
}

function designDocuments(): string[] {
  const output = execFileSync(
    'git',
    ['ls-files', '--cached', '--others', '--exclude-standard', DESIGN_DIR],
    { encoding: 'utf8' },
  );
  return output.split(/\r?\n/).filter((file) => file.endsWith('.md') && !EXAMPLE_FILES.test(file));
}

function numbersIn(text: string): number[] {
  const single = [...text.matchAll(ASKED_QUESTION), ...text.matchAll(RECORDED_ANSWER)].map(
    (match) => Number(match[1]),
  );
  const cited = [...text.matchAll(CITED_ANSWERS)].flatMap((match) =>
    [...(match[1] ?? '').matchAll(/\d+/g)].map((digits) => Number(digits[0])),
  );
  return [...single, ...cited];
}

const highest = designDocuments().reduce<Found>(
  (best, file) => {
    const number = Math.max(0, ...numbersIn(readFileSync(file, 'utf8')));
    return number > best.number ? { number, file } : best;
  },
  { number: 0, file: '' },
);

if (highest.number === 0) {
  console.log(`No question found in ${DESIGN_DIR}/ yet.`);
} else {
  console.log(`Highest question in ${DESIGN_DIR}/: ${highest.number} (${highest.file})`);
}
console.log(`Next question: ${highest.number + 1}`);
console.log('If your memory note names a higher number, questions were asked that are not');
console.log('written down yet: continue from the memory note instead.');
