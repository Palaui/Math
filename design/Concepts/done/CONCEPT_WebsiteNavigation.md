# Concept: Clearer buttons and a clearer way back

Status: `Accepted` · Started: 2026-12-10 · Accepted: 2026-12-10 → [Platforms 3.4–3.6](../../SDD/SDD_Platforms.md#34-navigation), [Interfaces 1](../../SDD/SDD_Interfaces.md#1-written-proofs), [Modules 1](../../SDD/SDD_Modules.md#1-picks-theorem)

## Idea
The website still needs work to be easy to use: clearer buttons and a clearer way to go back. Marc: «Crec que encara queda molta feina per millorar la web, però podem començar realment la temporada 2, millorant la web encara una mica més, botons més clars, un sistema per anar enrere (Back) més clar, etc.».

## Inspirations
- **Chess Training Facility**: a back button at the top left that says where it goes (*‹ Partides*, *‹ Menú*), the browser's back and *Escape* doing the same, icons with short labels, bigger buttons.
- Documentation sites: *Previous* and *Next* at the end of each page.

## Open questions

**26. How do the buttons look?**
- A ⭐ Each button has an icon and a short label and is at least 44 pixels tall; the main action of a group (*Draw*) is filled with the accent colour, the others are outlined; pressed and disabled states are clear.
- B Labels only, as now, but larger and with more contrast.
- C Icons only, with the label on hover.

**27. How does a reader go back?**
- A ⭐ A back button at the top left of the header that names the level above (*‹ Pick's theorem*, *‹ Math*) and leads there; on wide screens the path stays beside it, on a phone the back button takes the path's place.
- B Keep the path only, larger and easier to tap.
- C A back link at the bottom of each page instead.

**28. What else should the website get this season?** (several can be chosen)
- A ⭐ *Previous* and *Next* at the end of each theory page, within its project.
- B An index of all the results (definitions, lemmas, theorems) of a project, each linking to its box.
- C A search box.

## Answered

- **26 A**: buttons with an icon and a short label, at least 44 pixels tall; the main action filled with the accent colour, the others outlined; clear pressed and disabled states ([Platforms 3.6](../../SDD/SDD_Platforms.md#36-buttons)).
- **27 A**: a back button at the top left of the header naming the level above; on a phone it takes the path's place ([Platforms 3.4](../../SDD/SDD_Platforms.md#34-navigation)).
- **28 A**: *Previous* and *Next* at the end of each theory page, within its project ([Platforms 3.4](../../SDD/SDD_Platforms.md#34-navigation)).
- With the answers, Marc changed Pick's interactive page: «canviar el sistema interactiu per a que tingui un sol botó i faci una figura vàlida aleatòria amb els vertexs demanats per l'usuari» ([Modules 1](../../SDD/SDD_Modules.md#1-picks-theorem)).
