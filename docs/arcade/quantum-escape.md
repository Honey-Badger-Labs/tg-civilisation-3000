# Quantum Escape

[Arcade index](README.md) · [Code baseline](https://github.com/Honey-Badger-Labs/tg-civilisation-3000/tree/87e8f396de0448f45fa6102d22ca6412e4953f1a)

## Vision

Let players discover a rule of symmetry through play. The second particle should gradually become a character in a mystery.

**Playtest question** — Can players predict what happens when just one particle hits a wall?

## Playable baseline · 16 December 2026

Four mirrored chambers. Left and right reverse for gold. Walls can hold one particle still. Both must occupy their coloured exits together.

**Start in** dist/futures.js (chambers, quantumStep, quantum), future-test.cjs

## Proposed roadmap

### First contribution · Preview a mirrored move

Add an optional ghost preview for one selected direction using quantumStep. Let the player dismiss it without spending a move.

**Acceptance checks** — Show a blocked particle and a moving partner correctly. Preview never changes history. Test overlap, undo, reset and all four existing solution paths.

### Next

Introduce one new rule per chamber and add a shortest-path solver to reject impossible boards.

### Later

Let the player decide whether to reunite the two particles or keep both timelines open.

See the [shared contributor guide](README.md#how-to-contribute) for branching, builds, tests and handoff. No owner has been assigned in this brief.
