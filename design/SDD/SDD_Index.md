# SDD Index

Software Design Document for **Math**. How to write and reference these documents: [DESIGN_GUIDELINES.md](../DESIGN_GUIDELINES.md).

## 1. Overview

### 1.1 One-line pitch
A home for mathematical projects, each one exploring a theorem with its proofs, computations and generalizations, starting with Pick's theorem ([Vision 1.1](SDD_Vision.md#11-one-line-pitch)).

### 1.2 Current state
Season 3, *Beyond the plane*, is under way: the generalizations of Pick's theorem, with the website's polish alongside (answer 25 A). Season 2 (*A clearer website*) was released as P 0.3.0 on 2026-12-10: the website has light and dark themes, a path and a table of contents on every page, results in boxes, a page per project with its Lean files, and Pick's interactive page lets the reader drag vertices. Season 1 (*The beginning*, P 0.2.0) proved Pick's theorem in 2D on paper, checked it in Python and stated it in Lean. What each season brought: [VERSIONS.md](../../VERSIONS.md). Where to start reading: [START_HERE.md](../../START_HERE.md).

## 2. Documents

| Document | Covers | Progress |
|---|---|---|
| [Vision](SDD_Vision.md) | Pitch, pillars, audience, platforms, scope | [PROGRESS_Vision](../Progress/PROGRESS_Vision.md) |
| [Modules](SDD_Modules.md) | The mathematical projects and what each contains | [PROGRESS_Modules](../Progress/PROGRESS_Modules.md) |
| [Interfaces](SDD_Interfaces.md) | Formats for statements, proofs, code and data; cross-references | [PROGRESS_Interfaces](../Progress/PROGRESS_Interfaces.md) |
| [Adoption](SDD_Adoption.md) | Getting started, project folder layout, first documents to read | [PROGRESS_Adoption](../Progress/PROGRESS_Adoption.md) |
| [Integrations](SDD_Integrations.md) | Outside tools: proof assistants, typesetting, computation | [PROGRESS_Integrations](../Progress/PROGRESS_Integrations.md) |
| [Platforms](SDD_Platforms.md) | Runtimes, browser, publishing | [PROGRESS_Platforms](../Progress/PROGRESS_Platforms.md) |

Cross-cutting decisions and milestones: [PROGRESS_General](../Progress/PROGRESS_General.md).

Ideas not decided yet: [CONCEPTS_Index](../Concepts/CONCEPTS_Index.md).

When a document is split, its parts are listed right below it, e.g. `↳ [Content › Characters](SDD_Content_Characters.md)`. See [Splitting documents](../DESIGN_GUIDELINES.md#splitting-documents).

## 3. Glossary

| Term | Meaning |
|---|---|
