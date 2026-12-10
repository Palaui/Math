# SDD Integrations

Reference name: `Integrations`. Progress: [PROGRESS_Integrations](../Progress/PROGRESS_Integrations.md).

The outside tools the projects work with: proof assistants, typesetting, computer algebra or plotting, if any.

## 1. Lean 4 and Mathlib
The proof assistant for the formal proofs ([Interfaces 2](SDD_Interfaces.md#2-formal-proofs)), installed with `elan`; Mathlib is a dependency of the repository's Lean package (answer 6 A).

## 2. Python libraries
The computational code ([Interfaces 3](SDD_Interfaces.md#3-computational-code)) uses the standard library first; libraries such as NumPy or SymPy are added when a project needs them (answer 7 B).
