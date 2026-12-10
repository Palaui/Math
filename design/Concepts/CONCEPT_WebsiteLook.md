# Concept: A clearer website, light and dark

Status: `Exploring` · Started: 2026-12-10

## Idea
The website works but looks plain. It needs a light and a dark theme, and clearer looks that make it much easier to move around and to read. Marc: «hem de tenir tema clar i fosc, millores molt clarees estèticament que facin molt més fàcil la navegació i lectura, etc. Pots basar-te en projectes que ja tenim si vols com el de escacs, no cal que copiis, però si que et pots fer una idea».

## Inspirations
- **Chess Training Facility**: two styles, cream and its dark counterpart, following the device by default, chosen in the settings (*Automatic*, *Cream*, *Dark*); every colour is a variable, rounded cards, space, nothing crowded.
- Mathematics books and lecture notes: a serif text face, results set apart from the prose, numbered and easy to find again.

## Already done
The website's styles live in one stylesheet with every colour as a variable (#14), so a theme only changes the variables.

## Open questions

**17. How is the theme chosen?**
- A ⭐ It follows the device's light or dark mode by default, and a small switch in the header chooses *Auto*, *Light* or *Dark*; the browser remembers the choice.
- B A light/dark switch only, starting in light.
- C Only the device's mode, no switch.

**18. What style should the website have?**
- A ⭐ Paper and ink: a warm off-white page, dark ink, a serif face for the reading text (like a mathematics book), one accent colour; the dark theme is a warm dark slate with the same accent, softened.
- B The chess project's cream and wood tones, reused.
- C Cool and technical: white and grey, a blue accent, a sans-serif face throughout.

**19. How does a reader find their way on a theory page?**
- A ⭐ A header that stays at the top with the path (*Math › Pick's theorem › Pick's theorem in the plane*) and the theme switch, and on wide screens a table of contents beside the text that marks the section being read; on a phone the contents fold into a button.
- B A table of contents at the top of each page only.
- C The path in the header only.

**20. How are definitions, theorems, lemmas and proofs shown?**
- A ⭐ Each definition, lemma and theorem in its own box (a different tint for definitions and for results), each proof with a thin rule at its left ending in ∎, and each one with its own link (`#lemma-7`) to point at it.
- B As now: bold labels in the running text.
- C Boxes as in A, with each proof folded until the reader opens it.

**21. What does each project get on the website?**
- A ⭐ Its own page: what it is, where it stands (the table of its README), and links to its theory pages, its interactive page, its Lean files and its code; the home page shows one card per project leading there.
- B Only richer cards on the home page, as now.
- C Its README rendered as its page, as GitHub shows it.

**22. Does the interactive page change too?**
- A ⭐ It follows the theme (light and dark colours for the lattice and the points), shares the header and the path, and keeps its layout.
- B It also gets a new layout: the lattice filling the width, the counts below it.
- C It stays as it is.

## Answered
