# Progress: Platforms

Tracks [SDD_Platforms](../SDD/SDD_Platforms.md). Entry format: [DESIGN_GUIDELINES.md](../DESIGN_GUIDELINES.md#progress). Older seasons are in the [archive](archive/README.md). Newest entries at the top.

- **2026-12-11 · Platforms 3.5 · Added** · #53
  - Changes: a *Read as* switch under the introduction of every theory page with three-view blocks sets all of them to *Mathematics*, *In plain words* or *Lean*, remembered in the browser across pages (`site/views.ts`, `site/blocks.ts`); a block without the chosen view shows *Mathematics*. Tested in `tests/site/views.test.ts` and `tests/scripts/threePartResults.test.ts`
  - Reason: answer 39 A

- **2026-12-11 · Platforms 3.5 · Added** · #51
  - Changes: a result with a plain-words or a Lean view becomes a block with its title and three tabs, *Mathematics*, *In plain words* and *Lean*; a missing view is a disabled tab. The *Lean* view shows each listed declaration's code in the page, numbered as in its file, its project names linked to the results that list them or to their Lean line; the Lean pages link each such declaration back to its result. `scripts/site/results.ts`, `lean.ts`, `leanReferences.ts`, `site/blocks.ts`; tested in `tests/scripts/threePartResults.test.ts` and `leanAnchors.test.ts`
  - Reason: answers 35 A, 36 A and 38 A; Marc: «cada petita secció té 3 apartats: formulació matemàtica [...], part pedagògica [...] i Lean (que ja sabem que no hi serà en el 100% dels casos)», «potser no sortim de la pàgina»

- **2026-12-11 · Platforms 3.4 · Added** · #50
  - Changes: `scripts/site/lean.ts` gives every declaration line of a Lean page an `id` with its full name, following `namespace` and `end` (`#Pick.pick_triangle`), and the line a link lands on is highlighted. Tested in `tests/scripts/leanAnchors.test.ts`
  - Reason: Marc: «que cada apartat (cada lema que demostrem nosaltres etc) tingui un botó que et porta al seu lean en web»; the buttons themselves wait for the answers to the design questions

- **2026-12-10 · Platforms 3.2 · Added** · #42
  - Changes: the Pages workflow runs on every push to `main` and to `dev`, builds `main` at `/Math/` and `dev` at `/Math/preview/`, and publishes both. `vite.config.ts` reads the base path from `SITE_BASE`; `VITE_SITE_PREVIEW` adds *Preview* to the version shown at the bottom of every page, the interactive one included
  - Reason: answer 32 A, Marc: «32 A ara mateix»

- **2026-12-10 · Platforms 3.4 · Changed** · #39
  - Changes: the boxes of underlined links on the project page and the home page are replaced. The project page now has a row of buttons under its introduction: *Start reading*, *Interactive page*, *Lean formalization*, *Source on GitHub*. Its *Contents* list becomes numbered cards, one per theory page, with the title and one line each; the whole card is the link. The home card ends in *Read the project* and *Interactive page*. `scripts/site/navigation.ts` builds both, with tests
  - Reason: Marc: «els links en les caixes de projectes queden molt estranys, preferiria que quedés més com una web, entenc que hi ha casos que necessitem fer links com a tal, però no sempre»

- **2026-12-10 · Platforms 3.3 · Changed** · #37
  - Changes: the page grows from 64rem to 74rem, the reading column from 42rem to 53rem (it now fills the space beside the table of contents), the Lean pages to 66rem, and the interactive lattice scales up to 50rem with its panel beside it
  - Reason: Marc: «La web en PC és massa estreta, no cal anar a sang horitzontalment, però clàrament no estem usant prou»

- **2026-12-10 · Platforms 3.4 · Added** · #31
  - Changes: each theory page ends with *Previous* and *Next*, two large buttons naming the neighbouring theory pages of its project; theory pages follow the order the project's README mentions them, on the project page and the home page too, so *Pick's theorem in the plane* now comes before *unit cubes*
  - Reason: answer 28 A

- **2026-12-10 · Platforms 3.4 · Added** · #30
  - Changes: every page but the home page has a back button at the top left of the header, with a chevron and the name of the level above (*Pick's theorem*, *Math*); on wide screens the path follows it, on a phone it replaces the path
  - Reason: answer 27 A; Marc: «un sistema per anar enrere (Back) més clar»

- **2026-12-10 · Platforms 3.6 · Completed** · #29
  - Changes: one button style for the whole site, 44 pixels tall with an icon and a label: outlined by default, filled with the accent colour for the main action (*New polygon*), with clear hover, pressed, focus and disabled states. The theme switch shows *Auto*, *Light* and *Dark* beside their icons; on a phone, where the header has no room, it shows the icons only and keeps the labels for screen readers
  - Reason: answer 26 A

- **2026-12-10 · Platforms 3.4–3.6 · Decided** · #27
  - Decision: buttons with an icon and a short label, the main action filled; a back button naming the level above; *Previous* and *Next* at the end of each theory page; the computational parts of proofs in their own box
  - Reason: answers 26 A, 27 A and 28 A; Marc: «botons més clars, un sistema per anar enrere (Back) més clar»
