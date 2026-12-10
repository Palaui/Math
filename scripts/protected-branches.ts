export const BASE_BRANCH = 'dev';

export const PROTECTED_BRANCHES = [...new Set([BASE_BRANCH, 'main'])];

export function isProtected(branch: string): boolean {
  return PROTECTED_BRANCHES.includes(branch);
}
