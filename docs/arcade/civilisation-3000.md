# Civilisation 3000

[Arcade index](README.md) · [Code baseline](https://github.com/Honey-Badger-Labs/tg-civilisation-3000/tree/87e8f396de0448f45fa6102d22ca6412e4953f1a)

## Vision

Lead Earth through a millennium and recognise your own choices in the lives of people who inherit it. A high score should be something you can explain.

**Playtest question** — After finishing, can a player name an earlier choice that changed the ending?

## Playable baseline · 16 December 2026

Twenty 50-year turns, four systems, research, nations, cargo, Council votes and Vera’s reports. V8 adds timeline forks. V9 adds four optional diplomatic rounds and two returning allies.

**Start in** dist/world.js (simulate, embassy), dist/timeline.js (replayTo), dist/cinema.js (report, showFinal), dist/soundscape.js (transmission)

## Proposed roadmap

### First contribution · Give Vera a memory

When the second deal with an ally is signed, reference the first deal’s year and a specific human consequence. Start with the hospital ship and orbital lift.

**Acceptance checks** — A repeat deal calls back to the correct year. Neutrality invents no deal. Switching allies and restoring a split timeline never leak memories across histories. Scores and old saves stay unchanged.

### Next

Turn the existing first-contact hearing into a two-way negotiation. Let the visitors respond to the message the player actually sent.

### Later

Add rival civilisations with visible objectives and a peace ending earned through repeated cooperation.

See the [shared contributor guide](README.md#how-to-contribute) for branching, builds, tests and handoff. No owner has been assigned in this brief.
