# SDD Adoption

Reference name: `Adoption`. Progress: [PROGRESS_Adoption](../Progress/PROGRESS_Adoption.md).

How someone gets started: setting up the repository, the folder layout of a project, and the documents a reader opens first.

## 1. Project layout

Every mathematical project has its own folder, `projects/<name>/` (answer 4 A):

```
projects/<name>/
  README.md     What the project is about, where it stands, what to read first
  theory/       Definitions, statements and proofs, in Markdown with LaTeX (Interfaces 1)
  lean/         The formal proofs in Lean (Interfaces 2)
  src/          The computational code, in Python (Interfaces 3)
  tests/        Tests of that code
  viz/          Optional: an interactive page or generated figures (Interfaces 4)
shared/         Code used by more than one project
```

- `<name>` is short, lowercase and kebab-case: `pick`.
- A project's `README.md` is where a reader of that project starts.
- Code moves to `shared/` only when a second project needs it.
