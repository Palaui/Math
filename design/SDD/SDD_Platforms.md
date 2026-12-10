# SDD Platforms

Reference name: `Platforms`. Progress: [PROGRESS_Platforms](../Progress/PROGRESS_Platforms.md).

Where the work runs and is read: Node versions, the browser for any visualizations, how results are published.

## 1. Where the work is read
- On GitHub, in the repository `Palaui/Math`: GitHub renders the Markdown and the LaTeX math (answer 9 A). The repository is public (Marc: «el repo ja és públic»).
- And on the website, `https://palaui.github.io/Math/` ([Platforms 3](#3-website)).

## 2. Where it runs
- Python code: on the owner's machine, with the versions the repository pins.
- Lean: on the owner's machine, with the toolchain the repository pins.
- Interactive pages, when a project has one: in the browser, served by the repository's dev server.

## 3. Website
Published with GitHub Pages at `https://palaui.github.io/Math/` ([CONCEPT_Website](../Concepts/done/CONCEPT_Website.md)).

### 3.1 What it shows
- A home page listing the projects (answer 13 A).
- Each project's theory pages, rendered from the same Markdown files that GitHub shows, with the LaTeX typeset by KaTeX; links to anything that isn't a page of the site go to the file on GitHub (answer 13 A).
- Each result that has a Lean formalization links to its Lean file on GitHub (answer 15 A).
- The interactive pages of the projects that have one (answer 13 A).
- The version, in small text.

### 3.2 When it updates
On every release: a merge into `main` builds the site and publishes it, so the site shows finished seasons (answer 14 A). It can also be published by hand from `main`.
