# Concept: A clearer website, light and dark

Status: `Accepted` · Started: 2026-12-10 · Accepted: 2026-12-10 → [Platforms 3.3–3.5](../../SDD/SDD_Platforms.md#33-look), [Modules 1](../../SDD/SDD_Modules.md#1-picks-theorem)

## Idea
The website works but looks plain. It needs a light and a dark theme, and clearer looks that make it much easier to move around and to read. Marc: «hem de tenir tema clar i fosc, millores molt clarees estèticament que facin molt més fàcil la navegació i lectura, etc. Pots basar-te en projectes que ja tenim si vols com el de escacs, no cal que copiis, però si que et pots fer una idea».

## Inspirations
- **Chess Training Facility**: two styles, cream and its dark counterpart, following the device by default, chosen in the settings (*Automatic*, *Cream*, *Dark*); every colour is a variable, rounded cards, space, nothing crowded.
- Mathematics books and lecture notes: a serif text face, results set apart from the prose, numbered and easy to find again.

## Already done
The website's styles live in one stylesheet with every colour as a variable (#14), so a theme only changes the variables.

## Open questions
None.

## Answered
- **17 A, the theme follows the device, with a switch**: *Auto*, *Light* or *Dark* in the header, remembered by the browser.
- **18 A, a quiet reading style** (Marc: «m'agrada, però no facis paper i tinta exagerats, ja que semblarà més un gimmick que res, fem que sigui molt facil de navegar i llegir, ha de ser com fan els bons dissenyadors, ben simple, però net i claríssim»): a calm light page and a dark one, a serif face for the reading text, one accent colour; nothing decorative.
- **19 A, a header with the path, and a table of contents** (Marc: «pensem que ha de funcionar en mòbil també!!»): the header stays at the top with the path and the theme switch; on wide screens the contents sit beside the text and mark the section being read; on a phone they fold into a button.
- **20 A, results in boxes**: definitions and results in tinted boxes, proofs with a thin rule at their left, each with its own link.
- **21 A, a page per project, with its Lean** (Marc: «afegim el lean també a la web en cada projecte»): what it is, where it stands, links to its theory, interactive page and code, and its Lean files readable on the site.
- **22 A, the interactive page follows the theme** (Marc: «crec que la interactivitat és molt específica per a cada projecte, hem de millorar-la lleugerament per al teorema de Pick (2D), estaria bé poder escollir número de polígons i arrossegar vertexs i prou»): it shares the header and keeps its layout; Pick's page lets the reader drag vertices; question 23 asks what "number" chooses.
- **23 A, a number of vertices, not random** (Marc: «no cal que sigui aleatori, podem posar els vertex en el punt més proper a un cercle per exemple, fent una mena de poligon regular (QUe per motius obvis no serà 100% regular)»): the vertices sit on the lattice points nearest a circle.
