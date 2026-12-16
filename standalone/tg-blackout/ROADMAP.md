# Blackout

[Arcade](https://tg-arcade.peppylace32.chatgpt.site/) · [Game source](dist/game.js)

## Vision

Make restoring electricity feel like reconnecting a neighbourhood. Every solved circuit should bring a piece of Johannesburg back to life.

**Playtest question** — Do players notice which service they restored without reading a tooltip?

## Playable baseline · 16 December 2026

Rotate tiles to connect all homes to a generator. Three generated districts grow from 3×3 to 5×5. The lowest total turns wins.

**Start in** dist/game.js (district, wired, turnWire, powerGrid)

## Proposed roadmap

### First contribution · Light the clinic

Show a compact clinic silhouette beside the first grid. Switch its windows on when the whole district connects, then reveal the existing clinic story.

**Acceptance checks** — A partial grid stays dark. The final connection lights the clinic exactly once. New layout clears the scene. No added turns, clipped controls or reliance on colour alone.

### Next

Add a pump station and railway scene to districts two and three, using the existing ending text as the brief.

### Later

Build a replayable city map with seeded puzzles, a move target and an optional step-by-step hint.

Work in a feature branch. Include repeatable test evidence and ask another contributor to review. Update this document as changes ship.
