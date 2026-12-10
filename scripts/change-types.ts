export const TYPES = ['Added', 'Changed', 'Fixed', 'Removed', 'Refactored', 'Bumped'];
export const MAX_TITLE_LENGTH = 72;

const TITLE_PATTERN = new RegExp(`^(${TYPES.join('|')}) - [A-Z0-9].*[^.]$`);
const RELEASE_PATTERN = /^Release - ([SABP] 0|[GR] 1)\.\d+\.\d+$/;
const BRANCH_PATTERN = new RegExp(
  `^(${TYPES.map((type) => type.toLowerCase()).join('|')})/[a-z0-9]+([.-][a-z0-9]+)*$`,
);

export function isValidTitle(title: string): boolean {
  return (
    RELEASE_PATTERN.test(title) || (TITLE_PATTERN.test(title) && title.length <= MAX_TITLE_LENGTH)
  );
}

export function isValidBranchName(branch: string): boolean {
  return BRANCH_PATTERN.test(branch);
}

export const TITLE_RULES = [
  'Expected: <Type> - <Short description>',
  `Types:    ${TYPES.join(', ')}`,
  `Rules:    capital letter after " - ", no trailing period, max ${MAX_TITLE_LENGTH} chars`,
  'Example:  Added - Player jump',
];
