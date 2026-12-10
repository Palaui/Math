# SDD Vision

Reference name: `Vision`. Progress: [PROGRESS_Vision](../Progress/PROGRESS_Vision.md).

## 1. Pitch

### 1.1 One-line pitch
A home for mathematical projects, each one exploring a theorem with its proofs, computations and generalizations, starting with Pick's theorem.

### 1.2 What it is
- A single repository for working on mathematics of different kinds. It holds several projects, all of them about mathematics (Marc: «Aquest projecte serveix per treballar en matemàtiques de diferents tipus, pot tenir diversos projectes a dins»).
- A **personal research notebook**: rigorous enough to trust and to share, written for Marc first (answer 2 A).
- The first project is **Pick's theorem**. It starts with the existing two-dimensional theorem, and later works towards a generalization of it.

### 1.3 What it is not
- Not a teaching resource: projects don't explain their topic from scratch for a newcomer (answer 2 A).
- Not a pipeline to publication: no project is shaped as a preprint or a paper by default (answer 2 A).

### 1.4 Language
Everything is written in English: statements, proofs, notes, code (answer 3 A).

## 2. Pillars
To be decided: the three to five ideas every decision is checked against.

## 3. Audience
Marc first. Others may read it when Marc shares it (answer 2 A).

## 4. Platforms
Read on GitHub, in the repository, which is public (answer 9 A). A public GitHub Pages site may come later (Marc: «potser podem usar Github pages també, però no se com funciona encara!»). Details: [Platforms](SDD_Platforms.md).

## 5. Scope

### 5.1 First project: Pick's theorem
1. **The known theorem in 2D** (answer 10 A): the statement with its definitions, one complete written proof (triangulation into primitive triangles), its formalization in Lean, and Python code that checks the formula on many random lattice polygons. This stage also settles how every project is organized ([Adoption 1](SDD_Adoption.md#1-project-layout)).
2. **A generalization**, later (answer 11 A): first a survey of the known generalizations (polygons with holes and non-simple polygons, other lattices, Reeve's theorem and Ehrhart polynomials in 3D and beyond) in a Concept; then a direction is chosen.

Where these decisions come from: [CONCEPT_PickTheorem](../Concepts/done/CONCEPT_PickTheorem.md).
