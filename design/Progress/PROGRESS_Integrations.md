# Progress: Integrations

Tracks [SDD_Integrations](../SDD/SDD_Integrations.md). Entry format: [DESIGN_GUIDELINES.md](../DESIGN_GUIDELINES.md#progress). Older seasons are in the [archive](archive/README.md). Newest entries at the top.

- **2026-12-10 · Integrations 1 · Added** · #6
  - Changes: the Lean package (`lakefile.toml`, `lean-toolchain` v4.36.0, Mathlib v4.36.0, library `Pick` in `projects/pick/lean/`); `npm run typecheck` builds it, and lint rejects Lean comments and docstrings
  - Reason: answers 6 A and 12 A; Marc approved installing elan and Mathlib
  - Observations: on this computer elan and Lean take 3.3 GB and Mathlib 7.1 GB

- **2026-12-10 · Integrations 1, 2 · Decided** · #1
  - Decision: Lean 4 and Mathlib for the formal proofs; Python with the standard library first
  - Reason: answers 6 A, 7 B
