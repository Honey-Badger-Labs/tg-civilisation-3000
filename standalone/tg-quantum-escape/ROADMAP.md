# Quantum Escape

[Arcade](https://tg-arcade.peppylace32.chatgpt.site/) · [Game source](dist/game.js)

## Vision

Let players discover a rule of symmetry through play. The second particle should gradually become a character in a mystery.

**Playtest question** — Can players predict what happens when just one particle hits a wall?

## Playable baseline · 16 December 2026

Four mirrored chambers. Left and right reverse for gold. Walls can hold one particle still. Both must occupy their coloured exits together.

**Start in** dist/game.js (chambers, quantumStep, quantum)

## Proposed roadmap

### First contribution · Preview a mirrored move

Add an optional ghost preview for one selected direction using quantumStep. Let the player dismiss it without spending a move.

**Acceptance checks** — Show a blocked particle and a moving partner correctly. Preview never changes history. Test overlap, undo, reset and all four existing solution paths.

### Next

Introduce one new rule per chamber and add a shortest-path solver to reject impossible boards.

### Later

Let the player decide whether to reunite the two particles or keep both timelines open.

Work in a feature branch. Include repeatable test evidence and ask another contributor to review. Update this document as changes ship.
