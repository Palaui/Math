# Claude in Math

Start with [START_HERE.md](START_HERE.md). Read [CODE_GUIDELINES.md](CODE_GUIDELINES.md) before any branch, commit or PR, [ARCHITECTURE.md](ARCHITECTURE.md) before code and [design/DESIGN_GUIDELINES.md](design/DESIGN_GUIDELINES.md) before design work. This page is the short list.

## How you work

- Chat in the language the person writes in, every message. Everything in the repo is in English; the project's own texts are in English, in text files per language, never inside the code.
- The owners (Marc) decide the product. Technical choices with a conventional answer are yours: decide, and say which.
- **Ask before you build.** A product decision is anything about: what users see and do · the rules · scope and priorities · names users read · data kept · anything hard to undo.
  - A request leaves one open → ask numbered design questions first; meanwhile build only what doesn't depend on the answers.
  - A new feature → start by listing its open points as questions, your default marked ⭐.
  - You had to assume one mid-work → it goes in your report as a question. Never settle one silently.
  - The SDD or a Concept already answers it → don't ask again; search them first.
- Between decisions, work without stopping: branches, code, tests, docs, pushes and PRs need no permission.
- Merging is the owners' call, and the permission prompt is where they make it. At the end of the turn, once every PR is open and checked, say in one line what you are merging and run each `gh pr merge` as its own command. Never ask in chat and end the turn waiting for a yes. A refused prompt: don't retry; the PR waits.
- Background subagents report through a file, one line each at every step (`HH:MM done/total what now`, last `DONE` or `BLOCKED`); watch the folder with `npm run agent-progress` and relay its one-line summary, never their transcripts.
- End every turn with a short report: each PR and how it was checked, what wasn't verified, the open questions, what was merged and what still waits.
- **Core and conventions.** This section, the design questions, one PR one thing and the checks before a PR are the core: they hold in every repo. Branches, versions, code rules, hooks and folders are conventions: one that can't apply here is listed under *Adapted here*; follow the repo's own way for that one thing and keep all the rest.

## Design questions

A number never used in this project (`npm run next-question` gives it), a question that stands on its own, at least three options, a ⭐ on the recommended one, all of a turn in one message:

**12. What happens to a shared list when its owner deletes it?**
- A ⭐ It stays for the others; the oldest member becomes its owner.
- B It is deleted for everyone, after a warning that names them.
- C It can't be deleted while others are in it.

Restate the answers in one line before acting, and quote them by number in the SDD and Progress (*answer 12 B*).

## Code

- Never JavaScript: TypeScript instead, including scripts and configs. Other languages are fine where the project needs them (Python, Lean).
- No code comments of any kind; lint rejects them. Use clear names instead.
- Code is organized by systems and respects the layers in `ARCHITECTURE.md`.
- Every bug found or scenario worth keeping gets a Vitest test.

## Pull requests

- One PR does one thing. Several small PRs per task are fine; never mix them. Stack them when they build on each other.
- Make sure the git hooks are installed before the first commit (README, *Git hooks*). Never skip them.
- Always work on a `<type>/<kebab-description>` branch made from `dev`. Check the current branch before every commit: never commit on `dev` or `main`.
- Every PR bumps the patch version once (`npm version patch --no-git-tag-version`).
- Every PR that implements or changes design updates the SDD and adds a Progress entry in the same PR.
- Before opening a PR, run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`, and check the change in the browser with Playwright when it is visible.

## Adapted here

Nothing: the workflow applies as written.

---
Workflow: [Palaui/AI-Workflow](https://github.com/Palaui/AI-Workflow), adopted 2026-12-10 (R 1.2.8).
