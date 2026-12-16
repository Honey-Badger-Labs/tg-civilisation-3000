# D.O.T. Lost in Time

[Arcade index](README.md) · [Code baseline](https://github.com/Honey-Badger-Labs/tg-civilisation-3000/tree/87e8f396de0448f45fa6102d22ca6412e4953f1a)

## Vision

Bring D.O.T. back to Vera before airtime. Each jump should reveal a place, a joke and a clue about why the broadcast broke.

**Playtest question** — Do players remember an object or joke from an earlier era when Vera returns?

## Playable baseline · 16 December 2026

Repeat growing light and tone patterns across five eras with three lives. The journey visits a fern forest, Giza, the Highveld, Luna and the studio.

**Start in** dist/futures.js (epochs, timeLost, bot), dist/cinema.css (.echoes), dist/game.js (tone)

## Proposed roadmap

### First contribution · Find the fern

After solving the first sequence, let the player inspect a fern or jump immediately. If collected, show it in later scenes and adapt the studio punchline.

**Acceptance checks** — Both paths reach the studio. The alternate ending makes sense without the fern. A retry keeps the item, a new run clears it, and muted play remains fully possible.

### Next

Add one optional discovery per era with a small illustrated inventory and a hint from Vera.

### Later

Build short explorable scenes around a broken broadcast mystery. Preserve the original memory game as a quick mode.

See the [shared contributor guide](README.md#how-to-contribute) for branching, builds, tests and handoff. No owner has been assigned in this brief.
