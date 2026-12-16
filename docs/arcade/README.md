# Tomorrow Gazette Arcade

The arcade lets players step inside a Tomorrow Gazette story. A vote, a headline or a signal should produce a consequence that players can see, understand and revisit. Keep short games enjoyable on their own. Treat cross-game unlocks as a future experiment.

## Where to start · 16 December 2026

The [Arcade directory](https://github.com/Honey-Badger-Labs/tg-arcade#game-directory) links all eight independent releases and their source repositories. For the five standalone games use the repositories below. [PR #4](https://github.com/Honey-Badger-Labs/tg-civilisation-3000/pull/4) replaces the old bundled entry points with redirects. The historical bundle is [Civilisation V9](https://github.com/Honey-Badger-Labs/tg-civilisation-3000/tree/87e8f396de0448f45fa6102d22ca6412e4953f1a). Signal Drift and The Last Editor have separate repositories. The public playable build is ahead of main. At this snapshot main contains V7, [PR #1](https://github.com/Honey-Badger-Labs/tg-civilisation-3000/pull/1) adds V8 and [PR #2](https://github.com/Honey-Badger-Labs/tg-civilisation-3000/pull/2) adds V9 on top of V8. Check both before branching. For Civilisation check the navigation PR before selecting the latest campaign branch. This documentation branch is based on main.

The briefs distinguish playable features from proposals. The first contributions are available for discussion, with no assignments, deadlines or approved budgets. Start by improving player understanding and replay value. Use the playtest questions to decide what deserves a larger investment.

| Game and brief | First proposed contribution |
| --- | --- |
| [Civilisation 3000](civilisation-3000.md) | Give Vera a memory |
| [Orbit Rescue](https://github.com/Honey-Badger-Labs/tg-orbit-rescue/blob/main/ROADMAP.md) | Make a miss understandable |
| [Blackout](https://github.com/Honey-Badger-Labs/tg-blackout/blob/main/ROADMAP.md) | Light the clinic |
| [Quantum Escape](https://github.com/Honey-Badger-Labs/tg-quantum-escape/blob/main/ROADMAP.md) | Preview a mirrored move |
| [The Council](https://github.com/Honey-Badger-Labs/tg-the-council/blob/main/ROADMAP.md) | Make the pilot remember |
| [D.O.T. Lost in Time](https://github.com/Honey-Badger-Labs/tg-dot-lost-in-time/blob/main/ROADMAP.md) | Find the fern |
| [Signal Drift](https://github.com/Honey-Badger-Labs/tg-signal-drift/blob/docs/arcade-visions/ROADMAP.md) | Explain a failed arrival |
| [The Last Editor](https://github.com/Honey-Badger-Labs/tg-the-last-editor/blob/docs/arcade-visions/ROADMAP.md) | Explain the morning edition |

### How to contribute

1. Check open issues and PRs for the game. Claim one task in GitHub with the game name, scope, base SHA and intended tests. If a matching task is active, coordinate there before editing.
2. Work on a feature branch. Start the game locally with `python3 -m http.server 8000 --directory dist --bind 127.0.0.1`. Open [localhost](http://127.0.0.1:8000/). For the V9 implementation, use the code reference above. Edit shell.html and the source modules in dist. Run `node bundle.cjs` before previewing and `sh check.sh` before submitting. Include the rebuilt dist/index.html. Coordinate changes to shared files, especially dist/futures.js and dist/arcade.js.
3. Play the changed path at a narrow phone width. Test restart, interrupted play, and relevant saved progress. Check muted and reduced-motion behaviour for audiovisual work. List anything you could not test.
4. Open a small PR with the player-visible change, test evidence, risks and rollback. Link the task and ask a different contributor for review. A roadmap entry does not grant publishing, spending or merging authority.
5. Update the relevant brief with the implementation link and what is still proposed. Record live deployment and merge status separately. Leave an explicit next step and any blockers for the next agent.

### Shared design decisions

Use Vera for the human consequences of decisions and D.O.T. for curiosity and humour. Keep the text readable when artwork is unavailable. Reserve larger scenes for turning points. Pair sound with visible feedback and keep audio opt-in. Preserve the ability to play a complete game without another game’s save data.

### Handoff template

- Game, goal and owner
- Base branch, commit and relevant issue
- What changed and why
- Tests performed, evidence and untested paths
- Review requested from and outstanding decisions
- Merge state, deployed version and next action
