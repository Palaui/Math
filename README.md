# Math

A home for mathematical projects, each one exploring a theorem with its proofs, computations and generalizations, starting with Pick's theorem.

**New here? Read [START_HERE.md](START_HERE.md) first**: what the project is, where it stands, the order to read the docs in and how the work flows. What each season brought: [VERSIONS.md](VERSIONS.md).

## Tech stack

| Tool | What it's for |
|---|---|
| [Node.js](https://nodejs.org) (LTS) | Runs the development tools; ships with `npm` |
| [TypeScript](https://www.typescriptlang.org) | JavaScript with types; used instead of JavaScript everywhere |
| [Vite](https://vite.dev) | Dev server and production build |
| [Biome](https://biomejs.dev) | Linter and formatter |
| [Vitest](https://vitest.dev) | Tests |
| [Python](https://www.python.org) 3.12+ with [uv](https://docs.astral.sh/uv/) | The computational code of the projects; `uv` installs Python and its packages |
| [Ruff](https://docs.astral.sh/ruff/) | Python linter and formatter |
| [Pyright](https://github.com/microsoft/pyright) | Python type checking, strict |
| [pytest](https://pytest.org) | Python tests |
| [Lean 4](https://lean-lang.org) with [elan](https://github.com/leanprover/elan) | The formal proofs; `elan` installs the Lean version in `lean-toolchain` |
| [Mathlib](https://leanprover-community.github.io) | The Lean mathematics library, pinned in `lakefile.toml` |
| [oxc-parser](https://oxc.rs) | Parses TypeScript to detect code comments (not allowed) |
| [lint-staged](https://github.com/lint-staged/lint-staged) + [simple-git-hooks](https://github.com/toplenboren/simple-git-hooks) | Run checks before each commit and push, and keep `dev` and `main` PR-only |

Exact versions are pinned in `package-lock.json`, `uv.lock`, `lean-toolchain` and `lake-manifest.json`. Lean is installed once per computer with [elan](https://github.com/leanprover/elan#installation) (about 3 GB per Lean version; `elan toolchain gc` removes the unused ones).

## Getting started

```bash
npm install        # dependencies and git hooks (first time, or when they change)
uv sync            # Python and its packages, in .venv/
lake exe cache get # Mathlib, already compiled, in .lake/ (about 7 GB; needs elan installed)
npm run dev        # interactive pages at http://localhost:5173/Math/projects/<name>/viz/ with live reload
```

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Dev server for the interactive pages, with instant reload |
| `npm run build` | Type-checks everything, then builds the website into `dist/` |
| `npm run build:site` | Builds the website only (what the Pages workflow runs) |
| `npm run preview` | Serves the built website at http://localhost:4173/Math/ |
| `npm test` | Runs all tests once (Vitest and pytest) |
| `npm run test:watch` | Reruns tests on every change |
| `npm run typecheck` | Type-checks the TypeScript (tsc) and the Python (Pyright), and builds the Lean proofs (`lake build`) |
| `npm run lint` | Checks lint and formatting with Biome and Ruff, and that there are no code comments in TypeScript, Python or Lean |
| `npm run lint:fix` | Fixes what Biome and Ruff can fix automatically |
| `npm run next-question` | Prints the next free design question number |
| `npm run check:workflow` | Checks that the workflow is fully installed in this clone |

## Project structure

```
projects/         The mathematical projects: theory, Lean, Python, interactive pages
scripts/site/     The website generator (Markdown with KaTeX to HTML)
tests/            Vitest tests (see tests/README.md)
design/           Concepts (ideas), SDD (what the project is), Progress (what's done and decided), Playtests
scripts/          Development scripts and git hook checks, run directly by Node
.claude/skills/   Skills for Claude Code
.local/           Personal files that are never committed
```

## Git hooks

**Required on every clone, for people and agents alike:** the hooks must be installed before the first commit, so every computer enforces the same rules.

```bash
npm install            # installs dependencies (and usually the hooks)
npx simple-git-hooks   # installs the hooks; run it if any of the four below is missing
```

Check that `.git/hooks/` contains `pre-commit`, `commit-msg`, `pre-merge-commit` and `pre-push`. What each one enforces: [CODE_GUIDELINES.md](CODE_GUIDELINES.md#lint-and-git-hooks). Never skip them (`--no-verify`).

## Git setup (accounts)

If your computer also has a work account, set your identity **for this repo only**, without touching the global config:

```bash
git config --local user.name "Your Name"
git config --local user.email "your-id+username@users.noreply.github.com"
```

## Claude Code

- `CLAUDE.md`: how Claude works in this repo.
- `.claude/skills/`: project skills (read `CODE_GUIDELINES.md` before committing).
- `.mcp.json`: MCP servers, approved the first time Claude Code starts in the repo: [Playwright](https://github.com/microsoft/playwright-mcp) to open the project in a browser and take screenshots, and [Context7](https://github.com/upstash/context7) for up-to-date library docs. Playwright needs its Chromium once per computer: `npx -y -p @playwright/mcp@0.0.83 playwright install chromium`.
- `.claude/settings.json`: shared permissions, and a guard hook (`scripts/claude-guard.ts`) that asks before merges and actions outside the repo and refuses skipping hooks or force-pushing protected branches.
- Personal settings go in `.claude/settings.local.json` and personal instructions in `CLAUDE.local.md`; both are ignored by git.

## Contributing

`dev` is the development branch: every change goes into it through a PR. `main` only holds released versions. Before any branch, commit or PR, read [CODE_GUIDELINES.md](CODE_GUIDELINES.md).
