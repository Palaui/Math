# Progress: P 2 · A clearer website

The Progress entries of season 2 (P 0.2.x, released as P 0.3.0 on 2026-12-10), one section per area, newest first. What the season brought: [VERSIONS.md](../../../VERSIONS.md).

## General

- **2026-12-10 · General · Decided** · #22
  - Decision: CONCEPT_WebsiteLook is accepted: all its questions (17–23) are answered, its decisions are in the SDD and built; it moves to `Concepts/done/`
  - Reason: answer 23 A closed its last open question

## Modules

- **2026-12-10 · Modules 1 · Done** · #18
  - Changes: Pick's interactive page lets the reader drag a vertex to another free lattice point, with a mouse or a finger, and draw a nearly regular polygon of 3 to 12 vertices on the lattice points nearest a circle
  - Reason: answers 22 A and 23 A; Marc: «no cal que sigui aleatori, podem posar els vertex en el punt més proper a un cercle per exemple, fent una mena de poligon regular (QUe per motius obvis no serà 100% regular)»
  - Observations: the formula is checked by a test for every vertex count from 3 to 12

- **2026-12-10 · Modules 1 · Decided** · #16
  - Decision: Pick's interactive page follows the theme and lets the reader drag vertices
  - Reason: answer 22 A, Marc: «crec que la interactivitat és molt específica per a cada projecte, hem de millorar-la lleugerament per al teorema de Pick (2D), estaria bé poder escollir número de polígons i arrossegar vertexs i prou»

## Platforms

- **2026-12-10 · Platforms 3.4 · Done** · #21
  - Changes: each project has its own page, its README with a panel of links to its theory pages, its interactive page, its Lean files and its source; the home page cards lead there and the path in the header goes through it. Each Lean file is a page of the site, highlighted (Shiki, light and dark) with line numbers and a link to GitHub, and the theory pages' Lean links lead to it. On a phone the path keeps the step above the current page
  - Reason: answer 21 A; Marc: «afegim el lean també a la web en cada projecte»

- **2026-12-10 · Platforms 3.4 · Done** · #20
  - Changes: theory pages have a table of contents of their sections and steps. On wide screens it sits beside the text and marks the section being read; on a phone it is a bar under the header showing *Contents* and the current section, which unfolds the list and folds again once a section is chosen. Every section heading has its own link
  - Reason: answer 19 A; Marc: «pensem que ha de funcionar en mòbil també!!»

- **2026-12-10 · Platforms 3.5 · Done** · #19
  - Changes: on the site, each definition sits in a tinted box and each lemma, proposition and theorem in another, with its own link (`#lemma-7`) shown on hover and highlighted when followed; each proof has a thin rule at its left
  - Reason: answer 20 A
  - Observations: the boxes come from the labels the theory pages already use (`**Lemma 7.**`, `*Proof.*`), so the Markdown stays as it reads on GitHub; the square ending a proof stays in the text

- **2026-12-10 · Platforms 3.3–3.4 · Done** · #17
  - Changes: light and dark themes, following the device, with an *Auto*, *Light*, *Dark* switch in a header that stays at the top with the page's path; a serif reading face, a narrower measure, quieter tables and code; the interactive page shares the header and its lattice follows the theme
  - Reason: answers 17 A, 18 A, 19 A, 22 A
  - Observations: the table of contents, the result boxes and the project and Lean pages come in the next PRs

- **2026-12-10 · Platforms 3.3–3.5 · Decided** · #16
  - Decision: light and dark themes following the device with an *Auto*, *Light*, *Dark* switch; a simple, clean reading style; a header with the path, a table of contents that works on phones; results in boxes; a page per project with its Lean files on the site
  - Reason: answers 17 A, 18 A, 19 A, 20 A, 21 A; Marc: «m'agrada, però no facis paper i tinta exagerats, ja que semblarà més un gimmick que res, fem que sigui molt facil de navegar i llegir, ha de ser com fan els bons dissenyadors, ben simple, però net i claríssim»
