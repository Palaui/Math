# SDD Integrations

Reference name: `Integrations`. Progress: [PROGRESS_Integrations](../Progress/PROGRESS_Integrations.md).

The outside tools the projects work with: proof assistants, typesetting, computer algebra or plotting, if any.

## 1. Lean 4 and Mathlib
The proof assistant for the formal proofs ([Interfaces 2](SDD_Interfaces.md#2-formal-proofs)), installed with `elan`; Mathlib is a dependency of the repository's Lean package (answer 6 A).

- One Lean package for the whole repository (`lakefile.toml` at the root), with one library per project whose sources live in `projects/<name>/lean/`: `Pick` for Pick's theorem.
- Mathlib is pinned to a release tag (`v4.36.0`), and `lean-toolchain` to the Lean version that release uses; both move together, in a `Bumped` PR.
- Mathlib is downloaded already compiled (`lake exe cache get`), never built locally.

## 2. Python libraries
The computational code ([Interfaces 3](SDD_Interfaces.md#3-computational-code)) uses the standard library first; libraries such as NumPy or SymPy are added when a project needs them (answer 7 B).
