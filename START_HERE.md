# Start here

The quickest way into **Math** for a new person or AI agent. Read this page first; it says what the project is, where it stands, how the work is done and where everything lives.

## What it is

A home for mathematical projects, each one exploring a theorem with its proofs, computations and generalizations, starting with Pick's theorem ([Vision](design/SDD/SDD_Vision.md)).

- Everything in the repo is in English: the mathematics (statements, proofs, notes), the code, the docs, commits and PRs.

## Where it stands

- The work goes in **seasons**: each one is a theme, released as a minor version (season 1, P 0.1.x, was released as P 0.2.0); every PR inside it bumps the patch version. What each season brought: [VERSIONS.md](VERSIONS.md).
- What the project is today, in detail: the SDD, from [SDD_Index](design/SDD/SDD_Index.md).
- What was done and decided this season: the Progress files in [design/Progress](design/Progress/); older seasons are in [design/Progress/archive](design/Progress/archive/).
- Ideas not decided yet: [CONCEPTS_Index](design/Concepts/CONCEPTS_Index.md).

## Read in this order

| # | Document | Why |
|---|---|---|
| 1 | This page | The map |
| 2 | [VERSIONS.md](VERSIONS.md) | How the project got here, season by season |
| 3 | [SDD Vision](design/SDD/SDD_Vision.md) and [SDD_Index](design/SDD/SDD_Index.md) | What the project should be, and the glossary |
| 4 | [README.md](README.md) | Tools, how to run it, the commands, the folders |
| 5 | [ARCHITECTURE.md](ARCHITECTURE.md) | The layers, the state and actions |
| 6 | [CODE_GUIDELINES.md](CODE_GUIDELINES.md) | Branches, versions, commits, PRs, code style — before any branch, commit or PR |
| 7 | [DESIGN_GUIDELINES.md](design/DESIGN_GUIDELINES.md) | How Concepts, the SDD and Progress are written |
| 8 | [tests/README.md](tests/README.md) | How the tests are laid out |

AI agents also read [CLAUDE.md](CLAUDE.md).

## How the work flows

1. **Design first.** An idea starts as a Concept, or as numbered design questions for the owners (Marc), each with at least three options and a recommended one, whose answers are quoted in the SDD as *answer 12 B*. The SDD always says what the project is now.
2. **One PR, one thing.** Each change is a `<type>/<kebab-description>` branch from `dev`, with its tests, a patch version bump, and, when it touches design, the SDD and a Progress entry. Several small PRs per task are stacked on each other and merged into `dev`.
3. **Releases.** A season ends with a minor version bump and a PR from `dev` into `main`.

## Tools worth knowing

| Command | What it gives |
|---|---|
| `npm run dev` | The interactive pages at localhost with live reload |
| `npm test` | Every Vitest test |
| `npm run lint` · `npm run typecheck` · `npm run build` | The checks every PR passes |

## Where things live

```
START_HERE.md        This page
VERSIONS.md          Every season, what it brought
README.md            Tools, commands, folders, git hooks
ARCHITECTURE.md      How the code is built
CODE_GUIDELINES.md   How changes are made
CLAUDE.md            Rules for AI agents
projects/            The mathematical projects (see design/SDD/SDD_Adoption.md)
tests/               Vitest tests, mirroring src/
scripts/             Development scripts and git hook checks
design/SDD/          What the project is
design/Progress/     What was done and decided (this season; archive/ for older ones)
design/Concepts/     Ideas (done/ holds the accepted ones)
design/Playtests/    Test session plans and notes
.local/              Personal files, never committed
```
