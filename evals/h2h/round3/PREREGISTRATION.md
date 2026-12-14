# Round 3: pre-registration

Written before the upgrader answered any request in the new set. Nothing below changes after the results are in.

- **Method under test:** commit `c26d3965da56a0a50e79f6f1ff5f2cf4254ff97f` (skills/upgrader as of that commit).
- **New set:** `newset.json`, 20 requests, one per domain, 14 in Chinese and 6 in English. Written on 2026-12-15 by a separate agent that had not read this repository and was told which old requests to avoid. sha256 `9a8287bc28ab7107b7777f6bf0477760ddcff3ef734231f230acaa59b67c6521`. Its contents were not read before this file was written. It runs once.
- **Arms:** ours (SKILL.md + the routed guides, `upgrade_only`), Lyra (DETAIL mode, same wrapper as rounds 1–2), bolt.new's enhancer. linshenkx and the plain "improve this" control are dropped: they lost every item in both earlier rounds.
- **Answering:** one agent per batch, each case treated as a fresh conversation, inputs built by `build-run.mjs`.
- **Judging:** the round-2 neutral rubric, unchanged (sha256 `d12458be1cacdca807c174a30a98c8831505b2a66bd6dae8568f1fedb78d2769`). For each rival, two judges, each a fresh agent that sees all 20 items: judge 1 gets A/B positions drawn at random per item (seed 20261215), judge 2 gets every position swapped.
- **Scoring:** an item is a win only if both judges pick ours, a loss only if both pick the rival; any disagreement or tie is a tie. Reported per rival as wins / losses / ties, with how often judges picked A versus B.
- **Also reported, whatever they show:** the code checker (`mcp/check.js`) run over every arm's answers, and each judge's reasons for every loss.
- **Not claimed from this round:** anything about media quality (no images or videos were generated) or about other model vendors (all arms and judges are the same model family).
