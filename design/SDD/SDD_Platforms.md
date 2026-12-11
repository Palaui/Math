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
- Each result that has a Lean formalization links to its Lean file (answer 15 A), shown on the site itself ([3.4](#34-navigation)).
- The interactive pages of the projects that have one (answer 13 A).
- The version, in small text.

### 3.2 When it updates
On every release: a merge into `main` builds the site and publishes it, so the site shows finished seasons (answer 14 A). It can also be published by hand from `main`.

A preview of `dev` lives beside it at `/Math/preview/`, rebuilt on every merge into `dev` (answer 32 A, Marc: «32 A ara mateix»). Each run builds both: `main` at `/Math/`, `dev` at `/Math/preview/`. Preview pages say *Preview* next to the version at the bottom. The preview is public, like the repository.

### 3.3 Look
- **Themes**: light and dark; by default the site follows the device, and a switch in the header chooses *Auto*, *Light* or *Dark*, remembered by the browser (answer 17 A).
- **Style**: simple, clean and very clear: a calm page, a serif face for the reading text, one accent colour, nothing decorative (answer 18 A, Marc: «m'agrada, però no facis paper i tinta exagerats, ja que semblarà més un gimmick que res, fem que sigui molt facil de navegar i llegir, ha de ser com fan els bons dissenyadors, ben simple, però net i claríssim»).
- **Phones**: every page works on a phone as well as on a computer (Marc: «pensem que ha de funcionar en mòbil també!!»).
- **Width on a computer**: the page uses the width of a computer screen without running edge to edge: up to about 74rem, the reading column about 53rem beside the table of contents, the interactive lattice up to 50rem (Marc: «La web en PC és massa estreta, no cal anar a sang horitzontalment, però clàrament no estem usant prou»).

### 3.4 Navigation
- A header stays at the top of every page with the path (*Math › Pick's theorem › Pick's theorem in the plane*) and the theme switch (answer 19 A).
- Theory pages have a table of contents: beside the text on wide screens, marking the section being read; behind a button on a phone (answer 19 A).
- Each project has its own page: what it is, its contents, its main results and how they are verified; the home page shows one card per project leading there (answer 21 A).
- **Navigation looks like a website, not a wiki** (Marc: «els links en les caixes de projectes queden molt estranys, preferiria que quedés més com una web, entenc que hi ha casos que necessitem fer links com a tal, però no sempre»):
  - under a project's introduction, a row of buttons: *Start reading* (the first theory page, the primary one), *Interactive page*, *Lean formalization* and *Source on GitHub*, marked as leaving the site;
  - the project's *Contents* are numbered cards, one per theory page in reading order, with its title and one line on what it holds; the whole card is the link;
  - each card on the home page ends in two buttons, *Read the project* and *Interactive page*;
  - underlined links stay inside the text, where a sentence refers to another page or a source.
- Each Lean file of a project is a page of the site, highlighted, with a link to the file on GitHub; written results link to these pages (answer 21 A, Marc: «afegim el lean també a la web en cada projecte»).
- On a Lean page every declaration line has its full name as an anchor (`lean/Pick/TrianglePick.html#Pick.pick_triangle`), so a written result can lead straight to its Lean; the line it lands on is highlighted. First step towards one Lean button per result (Marc: «que cada apartat (cada lema que demostrem nosaltres etc) tingui un botó que et porta al seu lean en web»).
- **Back**: every page but the home page has a back button at the top left of the header that names the level above and leads there (*‹ Pick's theorem*, *‹ Math*). On wide screens the path stays beside it; on a phone the back button takes the path's place (answer 27 A, Marc: «un sistema per anar enrere (Back) més clar»).
- **Previous and next**: each theory page ends with links to the previous and the next theory page of its project, in the order the project page lists them (answer 28 A).

### 3.5 Results
Definitions, lemmas, propositions and theorems sit in boxes, with one tint for definitions and another for results; each proof has a thin rule at its left and ends in its square, written in the text ($\square$) so it shows on GitHub too; each of them has its own link, such as `#lemma-7` (answer 20 A).

The computational parts of a proof sit in their own box, apart from the argument ([Interfaces 1](SDD_Interfaces.md#1-written-proofs)).

**Three views of each result** (answers 35 A, 36 A, 38 A; Marc: «cada petita secció té 3 apartats: formulació matemàtica, part pedagògica [...] i Lean»). A result or definition that has an explanation in plain words or a Lean counterpart is a block with its title and three tabs: *Mathematics* (the statement and its proof, as above), *In plain words* (a short explanation in natural but professional language, for a reader with less background) and *Lean*. The Mathematics view shows first. A view the result doesn't have yet is a greyed, disabled tab; *Lean* says *Not formalized in Lean yet*.
- In the source, the plain-words view starts with `*In plain words.*`, an optional note on the Lean side with `*In Lean.*`, and the declarations are listed on a line `Lean: [`Pick.name`](../lean/Pick/File.lean), ...`.
- The *Lean* view shows the code of each listed declaration inside the page, numbered as in its file, with a link to that line of the Lean page. Names in the code that are declarations of the project are links: to the result that lists them on a theory page, or else to their line on the Lean page, so the proofs read as short steps that call earlier ones.
- On the Lean pages, each declaration a result lists carries a link back to that result (*↩ Lemma 6*).
- A theory page with such blocks has a *Read as* switch under its introduction, *Mathematics · In plain words · Lean*, that sets every block of the page at once and is remembered across pages; a block without the chosen view shows *Mathematics*, and a block's own tabs still change that block alone (answer 39 A).

### 3.6 Buttons
Every button has an icon and a short label and is at least 44 pixels tall. The main action of a group is filled with the accent colour and the others are outlined; pressed, focused and disabled states are clearly different (answer 26 A, Marc: «botons més clars»).
