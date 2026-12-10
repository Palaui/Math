# Playtest: <Scope> (<YYYY-MM-DD>)

Status: **Planned** · Copy this file as `PLAYTEST_<Scope>_<date>.md`.

## Goals

1. **Completable.** <The scope> can be finished, in every mode, without anyone forcing a step from outside.
2. **Understandable.** At every moment a user knows what to do next, or can find out inside the project.
3. **Worth it.** The pacing holds and nothing feels like waiting. An agent can't feel fun, but it can report what fun is made of: dead time, repetition, surprises, choices that mattered or didn't.
4. **<This season's additions> work in real use.**

## What is not tested here

- What automated tests and simulations already answer (run them first; note only where something *feels* off).
- Rules already covered by Vitest: the session checks that they show and make sense, not every case.

## Preparation

| Step | Who | Why |
|---|---|---|
| Merge what the session should test | The owners | The session tests what will be released |
| Run the scripted walkthrough and the simulations | Claude | A stuck step or a broken case is found for free |
| Checkpoint saves at the start of each segment | Claude | Each segment can start fresh; a stall in one doesn't cost the rest |
| A report template in the scratchpad | Claude | Reports come back comparable |

## Runs

| Run | Mode | Who plays | Scope | Time-box |
|---|---|---|---|---|
| A | | | | |

- Browser agents report progress every few actions and stop as soon as the same state repeats or an action has no visible effect; they're time-boxed.
- Agents play like real users (sensible choices); results from absurd choices are not conclusions.

## Personas

| Who | Persona |
|---|---|
| | Careful: reads everything, wants to know the plan |
| | Explorer: wanders off, opens everything, tests limits |
| | Rusher: skips text, acts first |

## What to look for

- **Blockers and bugs**: anything that stops the scope or needs outside help.
- **Clarity**, at every new screen or step, rated 3 (obvious), 2 (found it after a look) or 1 (lost).
- **Pacing**: dead time, waiting, repetition.

## Report

Per run: what was done, the blockers with the state they happened in, clarity ratings, and the gaps the project must close on its own. Findings become design questions and PRs, citing this playtest.

## Findings

<Filled in after the session.>
