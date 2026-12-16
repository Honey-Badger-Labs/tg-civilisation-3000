# The Council

[Arcade](https://tg-arcade.peppylace32.chatgpt.site/) · [Game source](dist/game.js)

## Vision

Put the player in the chair of a fragile lunar settlement. The best compromise should still leave someone with a convincing objection.

**Playtest question** — Can players explain why a faction walked out and name a decision that might have kept it?

## Playable baseline · 16 December 2026

Five oxygen-crisis votes, three factions, one recess. A faction reaching zero walks out. This is a standalone game, separate from the Civilisation Council.

**Start in** dist/game.js (debates, assembly). Leave the campaign’s dist/council.js alone.

## Proposed roadmap

### First contribution · Make the pilot remember

Have the pilot respond in the final debate to the asylum vote. Write distinct callbacks for sanctuary, farming the hold, handing over the ship and a skipped vote.

**Acceptance checks** — Each second-vote route gets the matching line if the player reaches the final debate. Restart clears memory. Keep 108 surviving paths out of 243 without recess and test recess separately.

### Next

Give factions one promise they can call in later. Explain any trust changes before a vote.

### Later

Introduce a second settlement and treaty negotiations with competing versions of the same crisis.

Work in a feature branch. Include repeatable test evidence and ask another contributor to review. Update this document as changes ship.
