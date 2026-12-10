import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { BASE_BRANCH } from './protected-branches.ts';

interface Check {
  name: string;
  problem: string | undefined;
}

const REQUIRED_FILES = [
  'CLAUDE.md',
  'START_HERE.md',
  'CODE_GUIDELINES.md',
  'ARCHITECTURE.md',
  'VERSIONS.md',
  'README.md',
  '.gitignore',
  '.claude/settings.json',
  '.claude/skills/project-guidelines/SKILL.md',
  '.github/pull_request_template.md',
  'scripts/claude-guard.ts',
  'scripts/shell-commands.ts',
  'scripts/protected-branches.ts',
  'scripts/change-types.ts',
  'scripts/next-question.ts',
  'scripts/agent-progress.ts',
  'design/DESIGN_GUIDELINES.md',
  'design/Concepts/CONCEPTS_Index.md',
  'design/Progress/PROGRESS_General.md',
];
const PERSONAL_FILES = ['CLAUDE.local.md', '.claude/settings.local.json'];
const DESIGN_KINDS = ['GDD', 'ADD', 'WDD', 'SDD'];
const CLAUDE_SECTIONS = ['## How you work', '## Design questions', '## Adapted here'];
const GIT_HOOKS = ['pre-commit', 'commit-msg', 'pre-merge-commit', 'pre-push'];
const TEXT_FILES = /\.(md|ts|json|ya?ml|html|css)$/;
const PLACEHOLDER = /\{\{[A-Z_]+\}\}/;
const UNFILLED_NAME = /XDD|<Area>/;
const NOT_CHECKED_HERE = [
  "Claude's memory is seeded from templates/memory/ (it lives outside the repository)",
  'The project folder is trusted in Claude Code, so the guard hook runs',
  'The first product questions were asked in the install report (ADOPT 3.6)',
];

function git(args: string[]): string | undefined {
  try {
    return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  } catch {
    return undefined;
  }
}

function read(file: string): string {
  try {
    return readFileSync(file, 'utf8');
  } catch {
    return '';
  }
}

function projectFiles(): string[] {
  const output = git(['ls-files', '--cached', '--others', '--exclude-standard']) ?? '';
  return output.split(/\r?\n/).filter((file) => file !== '' && existsSync(file));
}

function missing(files: string[]): string | undefined {
  const absent = files.filter((file) => !existsSync(file));
  return absent.length > 0 ? `missing: ${absent.join(', ')}` : undefined;
}

function designDocument(): string | undefined {
  const kinds = DESIGN_KINDS.filter((kind) => existsSync(`design/${kind}`));
  if (kinds.length !== 1) {
    return `design/ must hold exactly one of ${DESIGN_KINDS.join(', ')}; found ${kinds.join(', ') || 'none'}`;
  }
  const kind = kinds[0];
  return missing([`design/${kind}/${kind}_Index.md`, `design/${kind}/${kind}_Vision.md`]);
}

function leftovers(files: string[]): string | undefined {
  const names = files.filter((file) => UNFILLED_NAME.test(file));
  const contents = files
    .filter((file) => TEXT_FILES.test(file))
    .filter((file) => PLACEHOLDER.test(read(file)));
  const found = [...names, ...contents];
  return found.length > 0 ? `unfilled placeholders in: ${found.join(', ')}` : undefined;
}

function claudeFile(): string | undefined {
  const text = read('CLAUDE.md');
  const absent = CLAUDE_SECTIONS.filter((section) => !text.includes(section));
  if (absent.length > 0) {
    return `CLAUDE.md lacks: ${absent.join(', ')}`;
  }
  const adapted =
    text
      .split('## Adapted here')[1]
      ?.split(/\n---|\n## /)[0]
      ?.trim() ?? '';
  if (adapted === '') {
    return 'CLAUDE.md: "Adapted here" is empty; write the adaptations, or "Nothing: the workflow applies as written."';
  }
  return /adopted \d{4}-\d{2}-\d{2}/.test(text)
    ? undefined
    : 'CLAUDE.md: the last line must say when the workflow was adopted';
}

function settings(): string | undefined {
  const text = read('.claude/settings.json');
  try {
    JSON.parse(text);
  } catch {
    return '.claude/settings.json is not valid JSON';
  }
  if (!text.includes('PreToolUse') || !text.includes('claude-guard')) {
    return '.claude/settings.json has no PreToolUse hook running scripts/claude-guard.ts';
  }
  return text.includes('gh pr merge')
    ? undefined
    : '.claude/settings.json has no "ask" rule for gh pr merge';
}

function guardAnswers(): string | undefined {
  try {
    const answer = execFileSync('node', ['scripts/claude-guard.ts'], {
      encoding: 'utf8',
      input: JSON.stringify({ tool_input: { command: 'gh pr merge 1' } }),
    });
    return answer.includes('"ask"') ? undefined : 'the guard does not ask for "gh pr merge 1"';
  } catch {
    return 'scripts/claude-guard.ts fails to run (Node 24 or newer is needed)';
  }
}

function gitHooks(): string | undefined {
  const folder = (git(['rev-parse', '--git-path', 'hooks']) ?? '').trim();
  const installed = folder !== '' && existsSync(folder) ? readdirSync(folder) : [];
  const absent = GIT_HOOKS.filter((hook) => !installed.includes(hook));
  return absent.length > 0
    ? `git hooks not installed: ${absent.join(', ')} (run: npx simple-git-hooks)`
    : undefined;
}

function personalFiles(): string | undefined {
  const absent = missing(PERSONAL_FILES);
  if (absent) {
    return absent;
  }
  const tracked = PERSONAL_FILES.filter((file) => git(['check-ignore', '-q', file]) === undefined);
  return tracked.length > 0 ? `not ignored by git: ${tracked.join(', ')}` : undefined;
}

function manifest(): string | undefined {
  if (!existsSync('package.json')) {
    return undefined;
  }
  const text = read('package.json');
  const data = JSON.parse(text) as { version?: unknown; phase?: unknown };
  if (typeof data.version !== 'string' || typeof data.phase !== 'string') {
    return 'package.json needs "version" and "phase"';
  }
  const wanted = ['check-branch-name.ts', 'check-commit-msg.ts', 'next-question'];
  const absent = wanted.filter((name) => !text.includes(name));
  return absent.length > 0 ? `package.json doesn't use: ${absent.join(', ')}` : undefined;
}

function baseBranch(): string | undefined {
  const exists = [BASE_BRANCH, `origin/${BASE_BRANCH}`].some(
    (ref) => git(['rev-parse', '--verify', '--quiet', ref]) !== undefined,
  );
  return exists ? undefined : `the base branch "${BASE_BRANCH}" doesn't exist yet`;
}

function firstConcept(): string | undefined {
  const folders = ['design/Concepts', 'design/Concepts/done'];
  const concepts = folders
    .flatMap((folder) => (existsSync(folder) ? readdirSync(folder) : []))
    .filter((file) => /^CONCEPT_.+\.md$/.test(file) && file !== 'CONCEPT_Template.md');
  return concepts.length > 0
    ? undefined
    : 'no Concept yet: what the spec leaves open goes in a first Concept with its questions (ADOPT 3.6)';
}

const files = projectFiles();
const checks: Check[] = [
  { name: 'The installed files are there', problem: missing(REQUIRED_FILES) },
  { name: 'The design document exists', problem: designDocument() },
  { name: 'No placeholder is left', problem: leftovers(files) },
  { name: 'CLAUDE.md has its sections', problem: claudeFile() },
  { name: 'Shared permissions and the guard hook are set', problem: settings() },
  { name: 'The guard hook answers', problem: guardAnswers() },
  { name: 'The four git hooks are installed', problem: gitHooks() },
  { name: 'The personal files exist and are ignored by git', problem: personalFiles() },
  { name: 'package.json has the version and the hooks', problem: manifest() },
  { name: 'The base branch exists', problem: baseBranch() },
  { name: 'A first Concept holds the open questions', problem: firstConcept() },
];

for (const check of checks) {
  console.log(check.problem ? `✖ ${check.name}: ${check.problem}` : `✔ ${check.name}`);
}
console.log('\nNot checked by this script; confirm each one yourself:');
for (const line of NOT_CHECKED_HERE) {
  console.log(`  ? ${line}`);
}

const failed = checks.filter((check) => check.problem);
if (failed.length > 0) {
  console.error(
    `\n✖ ${failed.length} of ${checks.length} checks failed: the install is not finished.\n`,
  );
  process.exit(1);
}
console.log(`\n✔ All ${checks.length} checks pass.\n`);
