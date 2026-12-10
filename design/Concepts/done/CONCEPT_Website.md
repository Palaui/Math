# Concept: A website on GitHub Pages

Status: `Accepted` · Started: 2026-12-10 · Accepted: 2026-12-10 → [Platforms 3](../../SDD/SDD_Platforms.md#3-website), [Modules 1](../../SDD/SDD_Modules.md#1-picks-theorem)

## Idea
The repository is public now, so GitHub Pages can publish a site from it for free. Marc: «el repo ja és públic, així que ja podem fer les pages».

## How GitHub Pages works
- A GitHub Actions workflow in the repository builds the site (any static files: HTML, CSS, TypeScript bundled to the browser) and publishes it at `https://palaui.github.io/Math/`.
- It runs on GitHub's machines, free for a public repository, when chosen branches change; the site updates a minute or two later.
- The repository's Markdown is not shown as is: the site renders it to HTML, with the LaTeX math typeset by a library such as KaTeX.

## Why it fits us
The proofs read better typeset, the interactive visualizations ([Interfaces 4](../../SDD/SDD_Interfaces.md#4-visualizations)) need a browser anyway, and the repository already has Vite for building pages.

## Risks
- Two places to read the same proof (GitHub and the site) can drift if the site doesn't build from the same Markdown files.
- Whatever is on `main` or `dev` becomes public on the web at once.

## Answered
- **13 A, projects, typeset theory and interactive pages**: a home page listing the projects, each project's theory pages rendered from the same Markdown files with KaTeX, and the interactive pages of projects that have one.
- **14 A, updated on every release**: a merge into `main` publishes the site.
- **15 A, links to Lean on GitHub**: each theory page links each result to its Lean file.
- **16 A, an interactive page for Pick**: click lattice points to draw a polygon and see `I`, `B`, the area and the formula, with the points coloured.

All questions are answered.
