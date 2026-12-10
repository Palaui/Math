# Concept: A website on GitHub Pages

Status: `Exploring` · Started: 2026-12-10

## Idea
The repository is public now, so GitHub Pages can publish a site from it for free. Marc: «el repo ja és públic, així que ja podem fer les pages».

## How GitHub Pages works
- A GitHub Actions workflow in the repository builds the site (any static files: HTML, CSS, TypeScript bundled to the browser) and publishes it at `https://palaui.github.io/Math/`.
- It runs on GitHub's machines, free for a public repository, when chosen branches change; the site updates a minute or two later.
- The repository's Markdown is not shown as is: the site renders it to HTML, with the LaTeX math typeset by a library such as KaTeX.

## Why it fits us
The proofs read better typeset, the interactive visualizations ([Interfaces 4](../SDD/SDD_Interfaces.md#4-visualizations)) need a browser anyway, and the repository already has Vite for building pages.

## Risks
- Two places to read the same proof (GitHub and the site) can drift if the site doesn't build from the same Markdown files.
- Whatever is on `main` or `dev` becomes public on the web at once.

## Open questions

**13. What does the site show?**
- A ⭐ A home page listing the projects, each project's theory pages rendered from the same Markdown files (LaTeX typeset with KaTeX), and the interactive pages of the projects that have one.
- B Only the interactive visualizations; the proofs are read on GitHub.
- C The repository's Markdown rendered by GitHub's default theme (Jekyll), with no build of our own: quickest, but with little control over the math and no interactive pages.

**14. When is the site updated?**
- A ⭐ On every release: a merge into `main` publishes it, so the site shows finished seasons.
- B On every merge into `dev`: the site always shows the latest work.
- C Only by hand, when Marc asks.

**15. How does the site show the Lean proofs?**
- A ⭐ Each theory page links each result to its Lean file on GitHub.
- B Full documentation generated from the Lean code (doc-gen4): browsable, but builds take long and the site gets much larger.
- C The site doesn't mention Lean.

**16. Does Pick's theorem get a visualization for the site now?**
- A ⭐ An interactive page: click lattice points to draw a polygon and see `I`, `B`, the area and the formula, with the points coloured.
- B Static figures in the proof: a triangulation into primitive triangles, the parallelogram of Lemma 7.
- C Both.
- D Neither for now.

## Answered
