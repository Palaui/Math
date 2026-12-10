# Progress: Platforms

Tracks [SDD_Platforms](../SDD/SDD_Platforms.md). Entry format: [DESIGN_GUIDELINES.md](../DESIGN_GUIDELINES.md#progress). Older seasons are in the [archive](archive/README.md). Newest entries at the top.

- **2026-12-10 · Platforms 3 · Added** · #10
  - Changes: `npm run build:site` builds the website: a home page from each project's README, the theory pages rendered with KaTeX (links to theory pages stay on the site, every other link goes to GitHub on `main`), the interactive pages bundled by Vite, the version in small text; `.github/workflows/pages.yml` publishes it on every push to `main` and by hand from `main`; each written result links to its Lean file
  - Reason: answers 13 A, 14 A, 15 A
  - Observations: checked in Chromium: the home page and the theory page, all 38 formulas typeset; the site goes live with the first release to `main`

- **2026-12-10 · Platforms 3 · Decided** · #9
  - Decision: a GitHub Pages site with a home page, the theory pages typeset with KaTeX, links from results to their Lean files, and the interactive pages; published on every release to `main`
  - Reason: answers 13 A, 14 A, 15 A

- **2026-12-10 · Platforms 1 · Changed** · #8
  - Changes: the repository is public; a GitHub Pages site is explored in CONCEPT_Website
  - Reason: Marc: «el repo ja és públic, així que ja podem fer les pages»

- **2026-12-10 · Platforms 1, 2 · Decided** · #1
  - Decision: the work is read on GitHub, in the private repository; GitHub Pages maybe later
  - Reason: answer 9 A, Marc: «potser podem usar Github pages també, però no se com funciona encara!»
