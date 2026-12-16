# The Council

[Arcade index](README.md) · [Code baseline](https://github.com/Honey-Badger-Labs/tg-civilisation-3000/tree/87e8f396de0448f45fa6102d22ca6412e4953f1a)

## Vision

Put the player in the chair of a fragile lunar settlement. The best compromise should still leave someone with a convincing objection.

**Playtest question** — Can players explain why a faction walked out and name a decision that might have kept it?

## Playable baseline · 16 December 2026

Five oxygen-crisis votes, three factions, one recess. A faction reaching zero walks out. This is a standalone game, separate from the Civilisation Council.

**Start in** dist/futures.js (debates, assembly), future-test.cjs. Leave the campaign’s dist/council.js alone.

## Proposed roadmap

### First contribution · Make the pilot remember

Have the pilot respond in the final debate to the asylum vote. Write distinct callbacks for sanctuary, farming the hold, handing over the ship and a skipped vote.

**Acceptance checks** — Each second-vote route gets the matching line if the player reaches the final debate. Restart clears memory. Keep 108 surviving paths out of 243 without recess and test recess separately.

### Next

Give factions one promise they can call in later. Explain any trust changes before a vote.

### Later

Introduce a second settlement and treaty negotiations with competing versions of the same crisis.

See the [shared contributor guide](README.md#how-to-contribute) for branching, builds, tests and handoff. No owner has been assigned in this brief.
