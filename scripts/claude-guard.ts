import { readdirSync, readFileSync } from 'node:fs';
import { isValidTitle, TITLE_RULES } from './change-types.ts';
import { PROTECTED_BRANCHES } from './protected-branches.ts';
import { baseName, type Dialect, shellCommands } from './shell-commands.ts';

type Decision = 'ask' | 'deny';

interface Rule {
  decision: Decision;
  matches: (segment: string) => boolean;
  reason: string;
}

interface Verdict {
  decision: Decision;
  reason: string;
}

const PROGRESS_DIR = 'design/Progress';
const PR_PLACEHOLDER = '· #PR';
const ENTRY_WITHOUT_PR = /^- \*\*.*\*\* · #PR\s*$/m;
const PR_CREATE = /\bgh(\.exe)?\s+pr\s+create\b/;
const PR_MERGE = /\bgh(\.exe)?\s+pr\s+merge\b/;
const TITLE_FLAG = /^(--title|-t)$/;
const TITLE_FLAG_WITH_VALUE = /^(?:--title|-t)=(.*)$/s;
const BASE_FLAG = /^(--base|-B)$/;
const BASE_FLAG_WITH_VALUE = /^(--base=|-B=?)./;
const SHELL_EXPANSION = /[$`]/;
const VARIABLE_ASSIGNMENT = /^[A-Za-z_][A-Za-z0-9_]*=/;
const QUOTED_TEXT = '<text>';

const FORCE_FLAG =
  /(^|\s)(--force\b|--force-with-lease\b|--force-if-includes\b|-[a-zA-Z]*f[a-zA-Z]*\b)/;

function pushesToProtectedBranch(segment: string): boolean {
  const targets = segment
    .split(/\s+/)
    .map((word) => word.replace(/^\+/, '').split(':').pop() ?? '');
  return targets.some((target) =>
    PROTECTED_BRANCHES.includes(target.replace(/^refs\/heads\//, '')),
  );
}

function isGitPush(segment: string): boolean {
  return /\bgit(\.exe)?\s+push\b/.test(segment);
}

const RULES: Rule[] = [
  {
    decision: 'deny',
    matches: (segment) =>
      /\bgit(\.exe)?\s+(commit|push|merge)\b/.test(segment) && /(^|\s)--no-verify\b/.test(segment),
    reason: 'Git hooks are never skipped.',
  },
  {
    decision: 'deny',
    matches: (segment) =>
      isGitPush(segment) &&
      (FORCE_FLAG.test(segment) || /\s\+\S/.test(segment)) &&
      pushesToProtectedBranch(segment),
    reason: `Force-pushing to ${PROTECTED_BRANCHES.join(' or ')} is never done; force-push only your own work branches.`,
  },
  {
    decision: 'deny',
    matches: (segment) => /\bgh(\.exe)?\s+auth\s+switch\b/.test(segment),
    reason: 'Never switch the active gh account; pass GH_TOKEN for this repo instead.',
  },
  {
    decision: 'deny',
    matches: (segment) =>
      /\bgit(\.exe)?\s+config\s+(--global|--system)\b/.test(segment) &&
      !/\s(--list|-l|--get|--get-all|--get-regexp|--show-origin)\b/.test(segment),
    reason: 'Never change the global git config; use git config --local.',
  },
  {
    decision: 'ask',
    matches: (segment) => /\bgh(\.exe)?\s+pr\s+merge\b/.test(segment),
    reason: "Merging is the owners' call.",
  },
  {
    decision: 'ask',
    matches: (segment) => /\bgh(\.exe)?\s+api\b/.test(segment) && /\/merges?\b/.test(segment),
    reason: 'This GitHub API call merges.',
  },
  {
    decision: 'ask',
    matches: (segment) =>
      /\bgh(\.exe)?\s+api\b/.test(segment) && /(-X|--method)\s*(DELETE|PATCH|PUT)\b/i.test(segment),
    reason: 'This GitHub API call changes or deletes something outside the repo.',
  },
  {
    decision: 'ask',
    matches: (segment) => /\bgh(\.exe)?\s+pr\s+close\b/.test(segment),
    reason: "Closing a PR is the owners' call.",
  },
  {
    decision: 'ask',
    matches: (segment) =>
      /\bgh(\.exe)?\s+(repo\s+(edit|delete|rename|archive)|release\s+(create|delete|edit))\b/.test(
        segment,
      ),
    reason: 'Changes the GitHub repository or its releases.',
  },
  {
    decision: 'ask',
    matches: (segment) =>
      isGitPush(segment) && (/\s--delete\b/.test(segment) || /\s:\S/.test(segment)),
    reason: 'Deletes a remote branch; a PR stacked on it would close.',
  },
];

function commandText(words: string[]): string {
  const commandAt = words.findIndex((word) => !VARIABLE_ASSIGNMENT.test(word));
  return words
    .map((word, index) => (index === commandAt ? baseName(word) : word))
    .map((word) => (/\s/.test(word) ? QUOTED_TEXT : word))
    .join(' ');
}

function hasBase(words: string[]): boolean {
  return words.some(
    (word, index) =>
      BASE_FLAG_WITH_VALUE.test(word) || (BASE_FLAG.test(word) && words[index + 1] !== undefined),
  );
}

function titleOf(words: string[]): string | undefined {
  const flagAt = words.findIndex((word) => TITLE_FLAG.test(word));
  const joined = words.map((word) => TITLE_FLAG_WITH_VALUE.exec(word)?.[1]).find(Boolean);
  return flagAt === -1 ? joined : words[flagAt + 1];
}

function prCreateProblem(words: string[]): string | undefined {
  if (!PR_CREATE.test(commandText(words))) {
    return undefined;
  }
  if (!hasBase(words)) {
    return 'Name the base branch with --base: the development branch, or the branch this PR is stacked on.';
  }
  const title = titleOf(words);
  if (title === undefined || SHELL_EXPANSION.test(title) || isValidTitle(title)) {
    return undefined;
  }
  return `The PR title "${title}" doesn't follow the format. ${TITLE_RULES.join('. ')}.`;
}

function progressFilesWithPlaceholder(): string[] {
  try {
    return readdirSync(PROGRESS_DIR)
      .filter((file) => file.endsWith('.md'))
      .filter((file) => ENTRY_WITHOUT_PR.test(readFileSync(`${PROGRESS_DIR}/${file}`, 'utf8')));
  } catch {
    return [];
  }
}

function mergeWarning(texts: string[]): string {
  const files = texts.some((text) => PR_MERGE.test(text)) ? progressFilesWithPlaceholder() : [];
  return files.length > 0
    ? ` Warning: ${files.join(', ')} still has "${PR_PLACEHOLDER}" on this branch; replace it with the PR number first.`
    : '';
}

interface ToolCall {
  command: string;
  dialect: Dialect;
}

function readToolCall(): ToolCall {
  try {
    const input = JSON.parse(readFileSync(0, 'utf8')) as {
      tool_name?: unknown;
      tool_input?: { command?: unknown };
    };
    const command = input.tool_input?.command;
    return {
      command: typeof command === 'string' ? command : '',
      dialect: input.tool_name === 'PowerShell' ? 'powershell' : 'bash',
    };
  } catch {
    return { command: '', dialect: 'bash' };
  }
}

function decide({ command, dialect }: ToolCall): Verdict | undefined {
  const commands = shellCommands(command, dialect);
  const texts = commands.map(commandText);
  const matched = RULES.filter((rule) => texts.some((text) => rule.matches(text)));
  const refused = matched.find((rule) => rule.decision === 'deny');
  if (refused) {
    return refused;
  }
  const problem = commands.map(prCreateProblem).find(Boolean);
  if (problem) {
    return { decision: 'deny', reason: problem };
  }
  const asked = matched[0];
  return asked ? { decision: 'ask', reason: asked.reason + mergeWarning(texts) } : undefined;
}

const rule = decide(readToolCall());

if (rule) {
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: 'PreToolUse',
        permissionDecision: rule.decision,
        permissionDecisionReason: rule.reason,
      },
    }),
  );
}
