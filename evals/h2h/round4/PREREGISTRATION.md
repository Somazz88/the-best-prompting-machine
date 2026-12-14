# Round 4: pre-registration

Written before the upgrader answered any request in the new set. Nothing below changes after the results are in.

**Why this round exists.** After round 3 the guides were changed to fix the items lost there (see `../round3/` and `evals/README.md`). Those 20 requests became tuning data, so whether the changes help can only be checked on requests written after them. This round is that check.

- **Method under test:** commit `40f62a590cc61b009e285dde0948afaa84019846`; its `skills/upgrader` tree is `1733e86d24f69c32ced5d1c3a730940aafbee39b`.
- **New set:** `newset.json`, 20 requests, one per domain, 14 in Chinese and 6 in English. Written on 2026-12-15 by a separate agent that had not read this repository. It was given the 20 domain names and descriptions and a list of all 141 requests used before (rounds 1–3, the early self-check and both routing sets), and told not to reuse them or write close variants. sha256 `c4e96e469cedbedcd5cc68ee95cb63e73cc9f440fd66b4ea5ba69e2b2480abdb`. Its contents were not read before this file was written. It runs once.
- **Arms:** ours (SKILL.md + the routed guides, `upgrade_only`), Lyra (DETAIL mode), bolt.new's enhancer. Same wrappers as round 3.
- **Routing:** whatever the keyword router picks, as in round 3. Requests it sends to no guide are scored like any other and reported.
- **Answering:** one agent per batch, each case treated as a fresh conversation, inputs built by `build-run.mjs`. Answering agents are told to read every input in full.
- **Judging:** the round-2 neutral rubric, unchanged (sha256 `d12458be1cacdca807c174a30a98c8831505b2a66bd6dae8568f1fedb78d2769`). For each rival, two judges, each a fresh agent that sees all 20 items: judge 1 gets A/B positions drawn at random per item (seed 20261216), judge 2 gets every position swapped.
- **Scoring:** an item is a win only if both judges pick ours, a loss only if both pick the rival; any disagreement or tie is a tie. Reported per rival as wins / losses / ties, with how often judges picked A versus B.
- **Compared with round 3:** reported side by side, with the caveat that the requests differ.
- **Also reported, whatever they show:** the code checker (`mcp/check.js`) run over every arm's answers, keyword routing accuracy on the new set, and each judge's reasons for every loss and tie.
- **Not claimed from this round:** anything about media quality (no images or videos were generated) or about other model vendors (all arms and judges are the same model family). The pre-registration is self-attested: it rests on this repository's own commit order.
