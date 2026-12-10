# Design Guidelines

How the design documents are organized, how to write them, and how **Concepts**, the **SDD** (Software Design Document) and **Progress** connect.

```
design/
├── DESIGN_GUIDELINES.md   This file
├── Concepts/              Ideas being explored, not decided yet (done/ keeps the accepted ones)
├── SDD/                   What the project should be
├── Playtests/             Plans for test sessions: what we look for and how, and what we found
└── Progress/              What is done, how, and what we decided (this season; archive/ for older ones)
```

- **Concepts** are sketches of ideas we're considering. Nothing in them is a commitment.
- **SDD** describes the project we want. It changes when the design changes.
- **Progress** records what actually happened: what was built, how, what changed along the way and why. It's append-only.
- **Playtests** are plans for a test session, one file per session (`PLAYTEST_<Scope>_<date>.md`): goals, runs, what to look for and the report template. Their outcome goes to Progress.

## Languages

**Every design document is in English only.** The project's own texts are in English; when the design quotes them, it quotes them as users see them, in italics (*Següent*). The owners' words, when an answer quotes them, stay in their own language: *(Marc: «…»)*.

## Design questions

Anything the owners (Marc) haven't decided about what users see and do, the rules, the scope or the data is asked before it is built, never assumed. Decisions are asked as **numbered questions**, each with at least three options and a ⭐ on the recommended one, all of a turn in one batch. Numbers never repeat in the project: before asking, `npm run next-question` prints the next free one. Answers are quoted by number wherever they land: *"…stops at every place (answer 412 A)"*.

## Concepts

### Files

One document per idea, named `CONCEPT_<Name>.md` (e.g. `CONCEPT_Travel.md`). `CONCEPTS_Index.md` lists every concept with its status: the open ones, and the accepted ones, which live in `done/`.

Concepts are free-form: no permanent numbering and no Progress entries. They can be rewritten as often as needed.

### Statuses

| Status | Meaning |
|---|---|
| `Exploring` | Being sketched and discussed |
| `Accepted` | Chosen: its content has moved to the SDD |
| `Parked` | Not now, maybe later |
| `Discarded` | Won't be done; keep the reason |

Concepts are never deleted, so we remember what we tried and why it was dropped.

### Template

See [Concepts/CONCEPT_Template.md](Concepts/CONCEPT_Template.md). Its open questions are numbered design questions; as they are answered, they move to an *Answered* list:

```markdown
- **412 A, travel on the world map** (Marc: «la gent ha de veure el temps abans de sortir»): tap a place, see the time, confirm.
```

### From concept to SDD

When a concept is chosen:

1. Move its content into the SDD documents, as numbered sections.
2. Set the concept's status to `Accepted`, link the SDD documents it went into, and move it to `design/Concepts/done/`, under *Done* in `CONCEPTS_Index.md`.
3. Add a `Decided` entry to `PROGRESS_General.md` with the decision and the reason.

## SDD

### Files

One document per area, all prefixed with `SDD_`. `SDD_Index.md` is the entry point and lists every other document. Each area has a **reference name** used to cite its sections (`Mechanics 1.2`) and a matching Progress file.

| Document | Reference name | Covers |
|---|---|---|
| `SDD_Index.md` | `Index` | Overview, document list, glossary |
| `SDD_Vision.md` | `Vision` | Pitch, pillars, audience, platforms, scope |
| `SDD_Modules.md` | `Modules` | The mathematical projects and what each contains |
| `SDD_Interfaces.md` | `Interfaces` | Formats for statements, proofs, code and data; cross-references |
| `SDD_Adoption.md` | `Adoption` | Getting started, project folder layout, first documents to read |
| `SDD_Integrations.md` | `Integrations` | Outside tools: proof assistants, typesetting, computation |
| `SDD_Platforms.md` | `Platforms` | Runtimes, browser, publishing |

New documents follow the same pattern, `SDD_<Name>.md`, and are added to `SDD_Index`, to this table and to Progress.

### Splitting documents

**Readable documents beat complete ones.** When a document or section gets long or hard to scan, split it. There's no fixed limit: if you have to scroll a lot to find something, it's time.

1. Move the section to a new file named after its parent: `SDD_<Parent>_<Section>.md`.
2. **Keep the original numbers and reference name.** The moved sections keep their numbers, so every existing reference and Progress entry stays valid.
3. Leave the heading in the parent document with a link: `## 1. Characters` → `Moved to [SDD_Content_Characters](SDD_Content_Characters.md).`
4. Add the new document to `SDD_Index`, indented under its parent.

### Section numbering

Every section has a number. A section is referenced as `<Reference name> <number>`:

```markdown
## 1. Movement
### 1.1 Walk
### 1.2 Jump
```

→ `Mechanics 1.2` is the jump.

- **Numbers are permanent.** Once a section exists, its number never changes, even if sections around it are removed. New sections get the next free number.
- **Don't delete sections that have Progress entries.** Mark them instead: `### 1.3 Double jump ~~(dropped)~~` and add a `Dropped` entry in Progress.
- Two levels of numbering (`1.2`) are usually enough. Use a third (`1.2.1`) only for long sections.
- Write in present tense, describing the project as it should be: "The player jumps when tapping", not "We will add a jump".
- Keep it short: bullet points, tables and small sketches over long paragraphs.
- Cite the design answers a rule comes from: *(answer 412 A)*.

## Progress

### Files

Progress has one file per SDD document, with the same name and the `PROGRESS_` prefix, plus `PROGRESS_General.md` for decisions that affect more than one area.

These files hold the **current season** only. When a season is released, its entries move to `design/Progress/archive/PROGRESS_<phase><NN>.md` (`PROGRESS_S01.md`), one file per season with a section per area (newest first in each), listed in `archive/README.md` with the season's theme from [VERSIONS.md](../VERSIONS.md). An entry belongs to the season its PR shipped in.

### Entry format

Each entry is a short snippet. **Newest entries go at the top.**

```markdown
- **2026-10-20 · Mechanics 1.2 · Completed** · #14
  - Changes: jump height reduced from 3 to 2.5 tiles; coyote time of 0.1 s added
  - Reason: answer 41 A, Marc: «el salt es fa massa llarg al mòbil»
  - Observations: feels better on mobile with a short tap; long press still needs tuning
```

| Part | Required | Content |
|---|---|---|
| Date | Yes | `YYYY-MM-DD` |
| Reference | Yes | SDD reference (`Mechanics 1.2`), or `General` for cross-cutting entries |
| Status | Yes | One of the statuses below |
| PR | When there is one | `#<number>` of the PR that did the work; write `#PR` and replace it right after opening the PR |
| Changes | When the result differs from the SDD | What changed, and why if it isn't obvious |
| Reason | When there is one | The answer number and the owners' words, or the bug it fixes |
| Observations | Optional | Anything worth remembering: feelings from tests, known issues, ideas |

Keep each line to one sentence. If an entry needs more than a few lines, the details belong in the SDD or in the PR description.

### Statuses

| Status | Meaning |
|---|---|
| `Started` | Work on the section has begun |
| `Completed` | The section is implemented as described in the SDD (with the listed changes) |
| `Added` | Something new was added to an existing section |
| `Changed` | Something already completed was modified |
| `Fixed` | Something didn't work as the SDD says and now does |
| `Decided` | A design decision was made; write the decision and the reason |
| `Dropped` | The section won't be done; write the reason |
| `Blocked` | Can't continue; write what's blocking it |

### Decisions

Decisions use the `Decided` status. Put them in the area's Progress file, or in `PROGRESS_General.md` if they affect several areas:

```markdown
- **2026-10-15 · General · Decided**
  - Decision: portrait orientation only
  - Reason: answer 7 A; most sessions are one-handed
```

## How SDD and Progress stay in sync

1. **Before building:** the SDD section exists and has a number.
2. **While building:** the PR description lists the SDD references it works on.
3. **When merging:** the same PR adds the Progress entry. If the result differs from the SDD, the PR also updates the SDD section, and the Progress entry lists the changes.
4. **Searching:** a reference like `Mechanics 1.2`, or an answer number like `412`, finds the design, its Progress history and its PRs with a single search.

The SDD always reflects the current design; Progress explains how we got there.
