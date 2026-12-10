# Architecture

How the code is organized and why. Design lives in [design/](design/DESIGN_GUIDELINES.md); code conventions in [CODE_GUIDELINES.md](CODE_GUIDELINES.md).

The mathematical projects live in `projects/<name>/`, each with its written proofs, Lean and Python ([Adoption 1](design/SDD/SDD_Adoption.md#1-project-layout)). This page is about the TypeScript code: the repository's tooling and the interactive pages of projects that have one.

Goal: **easy to extend and change.** The project's logic doesn't depend on the view or the device, so it can be tested in Node in milliseconds, and new systems are new modules instead of edits to existing ones.

## Layers

```
content/   Data and translated text                                no view code
   ↓ read by
core/      Pure logic: state, actions, rules, save                 pure TS, no view, no device,
                                                                   tested with Node
   ↓ state          ↑ actions
view/      Rendering: scenes, canvas or components                 only renders state
ui/        HTML/CSS overlay: menus, panels, dialogs                and dispatches actions
   ↓
platform/  Storage, audio, network, lifecycle, SDKs                one adapter per platform
app/       Wiring: creates the store and connects the layers
```

| Layer | May import | Must not import |
|---|---|---|
| `core` | `core` | `view`, `ui`, `platform`, `app`, the view library, browser APIs |
| `content` | `core` (types and helpers) | `view`, `ui`, `platform`, `app` |
| `view` | `core`, `content`, `platform` | `ui` |
| `ui` | `core`, `content`, `platform` | `view` |
| `platform` | `core` (types only) | `view`, `ui` |
| `app` | everything | — |

Every layer's rules are enforced by lint (`biome.json`). Layers are created when the first code needs them; rename them to fit the project (`game/` for a game's scenes, `pages/` for a website) and update `biome.json` with them.

## State and actions

- **One immutable state.** The state is a plain, serializable object.
- **Every change is an action.** A pure function `reduce(state, action)` returns the new state (and the events to show).
- **Derived data is computed, never stored.** Anything that can be calculated from the state and the content is a pure function, not a field.
- **Observer.** A store notifies subscribers after each action. `view` and `ui` subscribe, redraw what changed, and send actions back. They never change the state directly.
- **No circles.** Modules never import each other in a circle, even through others; `tests/docs/importCycles.test.ts` checks it.

Consequences:
- Saving is serializing the state; loading is replacing it.
- A test scenario is a state written by hand, or a list of actions replayed from the start.
- Any bug can be reproduced as "this state plus this action".

## Systems

Code is organized by **systems** (accounts, inventory, travel…), each in its own folder or file inside its layer. A system owns its state slice, its actions and its tests. A new system is a new module; existing ones only change when their own behaviour changes.

**Systems listen to events, not to each other.** When one system needs to know what another did, it reads the events of the action instead of being called by it, so either can change or go without touching the other.

## Content

- Data that people edit by hand or with tools is JSON, checked when loading and in the tests with clear error paths.
- **Identifiers** are unique, internal and language-independent: `snake_case`, optionally with a type prefix (`item_sword_short`).
- **Text** lives in files per language; data only references text keys. A test checks that every language has the same keys.

## Testing and debugging

- **Vitest** runs tests on `core` and `content` in Node; `npm test` runs them all.
- A test reproduces every bug found, and stays if it guards something worth keeping.
- **Presenters** turn state into the exact strings shown on screen; the UI and the tests both use them.
- A **debug API** in dev builds (`window.__Math`, renamed to a valid identifier) lets Claude drive the running project from Playwright: load a state, dispatch actions, read the state.

## Folders

```
projects/<name>/viz/   an interactive page: index.html, core/ (pure logic), view/ (rendering)
projects/<name>/tests/ its Vitest tests, next to the project's pytest tests
site/                  the website shell shared by every page: style.css (light and dark colours as CSS variables), theme.ts and theme-boot.ts (the Auto, Light, Dark choice, applied before the page paints), site.ts and contents.ts (the theme switch, the table of contents marking the section being read)
scripts/               tooling, the git hook checks, the website generator (scripts/site/: links, layout, Markdown, result boxes, contents, Lean highlighting)
tests/                 Vitest tests of the tooling and of the documents (see tests/README.md)
```

The website ([Platforms 3](design/SDD/SDD_Platforms.md#3-website)) is built by `scripts/build-site.ts`: Vite bundles every `projects/*/viz/index.html`, and the theory Markdown is rendered with markdown-it and KaTeX. `.github/workflows/pages.yml` publishes it on every push to `main`.
