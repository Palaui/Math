import { execFileSync } from 'node:child_process';
import { BASE_BRANCH, isProtected } from './protected-branches.ts';

export interface Push {
  branch: string;
  sha: string;
}

const DELETED = /^0+$/;
const BASE_REF = `origin/${BASE_BRANCH}`;

function git(args: string[]): string | undefined {
  try {
    return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  } catch {
    return undefined;
  }
}

function versionAt(ref: string): string | undefined {
  const manifest = git(['show', `${ref}:package.json`]);
  if (manifest === undefined) {
    return undefined;
  }
  try {
    const version = (JSON.parse(manifest) as { version?: unknown }).version;
    return typeof version === 'string' ? version : undefined;
  } catch {
    return undefined;
  }
}

function isAlreadyInBase(sha: string): boolean {
  return git(['merge-base', '--is-ancestor', sha, BASE_REF]) !== undefined;
}

export function parsePushes(hookInput: string): Push[] {
  return hookInput
    .split(/\r?\n/)
    .map((line) => line.trim().split(/\s+/))
    .filter((parts) => parts.length >= 3 && (parts[2] ?? '').startsWith('refs/heads/'))
    .map((parts) => ({
      branch: (parts[2] ?? '').replace(/^refs\/heads\//, ''),
      sha: parts[1] ?? '',
    }));
}

export function branchesWithoutBump(pushes: Push[]): string[] {
  const baseVersion = versionAt(BASE_REF);
  if (baseVersion === undefined) {
    return [];
  }
  return pushes
    .filter((push) => !isProtected(push.branch) && !DELETED.test(push.sha))
    .filter((push) => !isAlreadyInBase(push.sha))
    .filter((push) => versionAt(push.sha) === baseVersion)
    .map((push) => `${push.branch} (still ${baseVersion}, like ${BASE_BRANCH})`);
}
