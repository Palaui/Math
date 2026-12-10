# Code Guidelines

Project rules for branches, commits, PRs and code. They apply equally to people and to Claude.

## Core rule: one PR, one thing

Each PR does **exactly one thing**. If you find something else to fix while working, it goes in a separate PR.

- ✅ `Added - Player jump` (just the jump)
- ❌ `Added - Player jump and fixed menu and bumped Vite`

Small PRs are easier to review, easier to revert and easier to find later.

## Language

Everything in the project is in **English**: code, commits, PRs and documentation. The only exception is the project's own text, which users read in **English**, kept in text files per language.

## Change types

Every change has exactly one type. The same six types are used for **branches, commits and PR titles**:

| Type | Branch prefix | When to use it | Changes behavior? |
|---|---|---|---|
| `Added` | `added/` | Something that didn't exist: feature, screen, asset, file, document | Yes (new) |
| `Changed` | `changed/` | Something existing now works, looks or reads differently, on purpose | Yes |
| `Fixed` | `fixed/` | Something existing didn't work as intended and now does | Yes (bug) |
| `Removed` | `removed/` | Code, assets, files or features deleted | Yes (gone) |
| `Refactored` | `refactored/` | Code restructured, renamed or cleaned up with **no** change in behavior | No |
| `Bumped` | `bumped/` | Version change of a dependency or tool, or the season's version | Only as a side effect |

How to pick when in doubt:
- Was it broken? → `Fixed`. Was it working and you want it different? → `Changed`.
- Would a user notice? If not, and it's not a version bump → `Refactored`.
- Docs follow the same rules: a new document is `Added`, editing one is `Changed`.

## Branches

| Branch | Purpose | Who writes to it |
|---|---|---|
| `dev` | **Main development branch.** Default branch on GitHub; always builds and runs | Only through PRs |
| `main` | **Release branch.** Each commit on `main` is a released version | Only through release PRs from `dev` |
| `<type>/<short-description>` | Work branch: one per PR | Its author |

### Work branches

Every change starts from `dev` in its own branch and goes back to `dev` through a PR: `<type>/<short-description>`, the type in lowercase and the description in `kebab-case`:

```
added/player-jump
changed/menu-layout
fixed/double-jump
removed/debug-text
refactored/input-handling
bumped/vite-8.4
```

### Stacked PRs

When a change depends on another PR that isn't merged yet, branch from that PR's branch and open the PR **against it** instead of `dev`:

```
dev ← added/level-loader ← added/first-level
```

- State it at the top of the PR description: `Stacked on #12`.
- A fix to a lower PR is committed on its branch, and the branches above are rebased onto it (`git rebase --update-refs`).
- A stack is merged in one go: the top PR is pointed at `dev` and merged with a merge commit, then the top commit is pushed to every branch below so their PRs show as merged. Never delete a branch another PR stands on: it closes that PR.

### Versions

A version is a **phase** letter plus `MAJOR.MINOR.PATCH`, written `<phase> <version>`:

| Phase | Letter | Versions | Example |
|---|---|---|---|
| Prerelease | `P` | `0.x.y` | `P 0.4.2` |
| Release | `R` | `1.x.y` | `R 1.0.0` |

- **Every PR bumps `y` once, inside the same PR** (`package.json` and `package-lock.json`, with `npm version patch --no-git-tag-version`): `P 0.1.0` → `P 0.1.1` → `P 0.1.2`. One PR, one bump, so the version in the project identifies each change.
- **When a season is released, bump `x` and reset `y`**: `P 0.1.7` → `P 0.2.0`. A season is a theme of work; [VERSIONS.md](VERSIONS.md) lists them all.
- Every version is `0.x.y` except the last phase (`R`), which is `1.x.y`.
- The version lives in `package.json` (`version`, and `phase` for the letter). The project shows it as `<phase> <version>` in small text.
- Git tags can't contain spaces, so tags use a dash: `P-0.1.0`.

### Releases

1. On `dev`, bump the version in a PR titled `Bumped - <phase> <version>` (e.g. `Bumped - P 0.2.0`). It also adds the season to [VERSIONS.md](VERSIONS.md) and moves the season's Progress entries to the archive ([DESIGN_GUIDELINES](design/DESIGN_GUIDELINES.md#files-2)).
2. Open a PR from `dev` to `main` titled `Release - <phase> <version>`, listing the PRs it includes.
3. Merge it with a **merge commit** (not squash), so `main` and `dev` share history.
4. Tag the merge commit on `main`: `P-0.2.0`.

## Commits

### Format

```
<Type> - <Short description>
```

- **Type**: one of the six [change types](#change-types), capitalized.
- **Description**: short, starts with a capital letter, no trailing period. The whole first line is 72 characters max.
- Separate type and description with space, hyphen, space: ` - `.

The `commit-msg` git hook rejects messages that don't follow this format.

```
Added - README and code guidelines
Changed - Player moves faster while running
Fixed - Player could jump while in the air
Removed - Unused placeholder sprites
Refactored - Split input handling out of the game loop
Bumped - Vite to 8.4.0
```

If the *why* needs explaining, leave a blank line and write it below. Commits made with Claude's help end with the `Co-Authored-By` line that Claude adds.

## Pull Requests

### Title

Exactly the same format as commits: `<Type> - <Short description>`. The only exception is release PRs: `Release - <phase> <version>`.

### Target branch

- Normal PRs → `dev`
- Stacked PRs → the branch they're stacked on
- Release PRs → `main`

### Description

The description must let a person, or Claude, know **where** the changes are without opening the diff. The template is in `.github/pull_request_template.md`:

```markdown
## Summary
One or two sentences: what the PR does and why.

## Files
- `src/core/player.ts` — added `jump()` and the `JUMP_VELOCITY` constant
- `src/game/input.ts` — Space key dispatches the jump

## Key symbols
`jump`, `JUMP_VELOCITY`

## How to test
1. `npm run dev`
2. Press Space: the player jumps

## Notes
Decisions, limitations or follow-ups (optional).
```

- **Files**: full paths from the repo root, one per line, with what changed in each.
- **Key symbols**: exact names of classes, functions, constants or keys added or changed, so they can be searched directly in the code.
- **How to test**: concrete steps anyone can follow; for visible changes, what the browser check showed.
- Stacked PRs start with `Stacked on #<number>`.
- SDD references the PR works on (`Mechanics 1.2`) and the design answers it implements (`answer 12 B`).

### Before opening a PR

- [ ] `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` pass with no errors
- [ ] The project opens with `npm run dev` and the change works; visible changes are also checked in the browser with Playwright
- [ ] The patch version is bumped once (`package.json` and `package-lock.json`)
- [ ] Design changes update the SDD and add a Progress entry
- [ ] The PR does exactly one thing
- [ ] Title and commits follow the format
- [ ] The PR targets the right branch

### Merging

Merging is the owners' decision, made in the permission prompt: Claude runs each merge as its own command at the end of the turn and never ends a turn asking for it in chat.

- Work PRs into `dev`: **squash merge**. Each PR becomes a single commit titled with the PR title. Delete the work branch after merging, unless another PR is stacked on it.
- A stack: merge commit of the top PR, as described in [Stacked PRs](#stacked-prs).
- Release PRs into `main`: **merge commit**.

## Code style

### Naming

| What | Style | Example |
|---|---|---|
| Classes, types, interfaces | `PascalCase` | `CharacterSheet`, `PlayerState` |
| Variables, functions, methods | `camelCase` | `jumpVelocity`, `spawnEnemy()` |
| Global constants | `UPPER_SNAKE_CASE` | `MAX_LIVES` |
| Files containing one class | same as the class | `CharacterSheet.ts` |
| Other code files | `camelCase` | `mathUtils.ts` |
| Assets | `kebab-case` | `player-idle.png` |
| Data identifiers | `snake_case`, optionally with a type prefix | `item_sword_short` |

### No comments

Code has **no comments** of any kind (`//`, `/* */`, `/** */`). Code explains itself through clear names: extract a well-named function, variable or constant instead of writing a comment. Explanations that matter go in the PR description.

`npm run lint` and the pre-commit hook reject any comment in TypeScript files (`scripts/check-no-comments.ts`).

### TypeScript

- **No JavaScript.** No `.js`, `.mjs`, `.cjs` or `.jsx` files: code, scripts and config files that would be JavaScript are `.ts` (or JSON when a tool only supports JSON). The pre-commit hook rejects JavaScript files. Other languages are fine where the project needs them (Python, Lean), each with its own checks; the no-comments rule applies to them too.
- `strict` always on. Avoid `any`; if there's no way around it, explain why in the PR description.
- Prefer `const`; use `let` only when the value changes.
- Tunable values (speeds, limits, timers) go in named constants, not as magic numbers inside the code.
- Code is organized by systems: each system lives in its own folder or file, so a new system is a new module instead of edits all over the code (see `ARCHITECTURE.md`).

### Lint and git hooks

[Biome](https://biomejs.dev) lints and formats the code (config in `biome.json`): 2 spaces, single quotes, semicolons, line width 100, imports sorted.

| Command | What it does |
|---|---|
| `npm run lint` | Reports lint and formatting problems, and any code comment |
| `npm run lint:fix` | Fixes everything Biome can fix automatically (comments must be removed by hand) |
| `npm run typecheck` | Type-checks the app and tests (`tsconfig.json`) and the scripts (`scripts/tsconfig.json`) |

Git hooks run automatically, with no AI involved. They're installed by `npm install` (or `npx simple-git-hooks` for the hooks alone); check that `.git/hooks/` has all four:

| Hook | What it checks |
|---|---|
| `pre-commit` | Rejects commits on `dev` and `main`, and on a branch not named `<type>/<kebab-description>` (`scripts/check-branch-name.ts`). On staged files: rejects JavaScript files, rejects code comments, runs Biome with auto-fix and the related tests. Then type-checks the project |
| `pre-merge-commit` | Rejects local merges into `dev` and `main` |
| `commit-msg` | The first line follows `<Type> - <Short description>` (`scripts/check-commit-msg.ts`) |
| `pre-push` | Rejects pushing to `dev` and `main`, and pushing a branch whose version is still the one on `dev`: bump the patch first (`scripts/check-protected-branch.ts`) |

Claude Code's guard hook (`scripts/claude-guard.ts`) also refuses a `gh pr create` without `--base` or with a title out of format.

If a hook fails, the commit or push is cancelled: fix the problem and try again. Don't skip hooks. `dev` and `main` only change through PRs merged on GitHub; updating them with `git pull` still works.

## Assets and licenses

- Only use assets whose license allows the project's use (CC0, CC BY, CC BY-SA, or our own; for fonts, SIL OFL or Apache 2.0).
- Every third-party asset is listed in `CREDITS.md` with author, link and license, and shown where its license asks for it.
- Text copied from a source carries that source's license; write your own sentences from the facts instead of pasting them.
- Never load resources from the internet at runtime (CDNs, remote fonts) unless the project decides otherwise: everything ships inside the project.
