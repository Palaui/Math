# Tests

Vitest tests, run in Node. `npm test` runs them all; `npm run test:watch` reruns on changes.

## Folders

| Folder | What it tests |
|---|---|
| `core/` | Pure logic, one file per system |
| `content/` | Data and texts |
| `docs/` | The design docs keep their format (the Progress logs), and the code has no import cycles |

New folders follow the layers in [ARCHITECTURE.md](../ARCHITECTURE.md) and are added to this table when they appear.

## Rules

- One file per module or scenario: `tests/<area>/<name>.test.ts`.
- Write a test for every bug found and every new scenario worth guarding: it fails first, then the fix makes it pass.
- Before adding a test file, check the name isn't taken; a new file must never overwrite an existing one.
- Tests that the commit hook runs (`vitest related`) stay fast; long simulations get their own command with few workers.
