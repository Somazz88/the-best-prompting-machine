# Round 6: pre-registration

Written before any arm answered a request in the new sets. Nothing below changes after the results are in.

**Why this round exists.** Versions 0.3.0 and 0.3.1 changed the storyboard, learning, video and UI guides, the any-tone rules in the method, and the keyword router. None of it has been blind-tested: the README says so. Round 5 left Lyra at 14 wins, 2 losses, 4 ties. `/sharpen` (20/0/0) and linshenkx (18/0/2) are not re-run: another round against them would tell us nothing new. Lyra is the only rival whose result is in doubt.

Two questions, answered separately:

1. **Headline:** on 20 new requests, one per domain, how does 0.3.1 do against Lyra? Same design as rounds 4 and 5, so the numbers sit next to theirs. Different request sets are not a trend: no claim of "better than round 5" is made from this number alone.
2. **Did 0.3.x help where it changed things?** On 16 requests in the four changed domains (video, storyboard, ui-ux, learning), 0.3.1 is judged directly against 0.2.1, the version tested in round 5.

- **Method under test:** commit `c6af4b8bfe34e55faf9ab662f12b463769abc35b` (version 0.3.1); its `skills/upgrader` tree is `3b5423a47867f622c899ed59490f617d5a5fd823`.
- **Old version:** commit `30e1e4ada9098362361e493b5b63450f46b21f3b` (version 0.2.1, the round-5 method); its `skills/upgrader` tree is `d632573a9c74cd6c673772c90a6aa8d38f52c6b4`. Its inputs are built by today's `build-run.mjs` pointed at a checkout of that commit, so it uses that commit's own guides and its own router.
- **New sets**, written on 2026-12-15 by a separate agent that had not read this repository. It had the 20 domain names and descriptions and a list of 240 requests used before: rounds 1–5, the self-checks, the routing sets and tests, the auto-trigger, tone and multi-turn cases, and the quote probes. It was told not to reuse them or write close variants. Contents were not read before this file was committed: only checked by script for item count, domains, languages, and exact duplicates against that list (none). Each set runs once. The hashes below are of the files as written, with CRLF line endings; git stores them with LF, and the LF hashes are given after each.
  - `newset.json`: S01–S20, one per domain, 14 Chinese and 6 English, the same brief as round 5. sha256 `fa6c9f2c6d8fc0144770a83696e323f416031d10f382bed5fa5cc8f9c47e0bb4` (LF: `2faf6446a9346bd3f452a7c73060a7ddebe4dcc3cd66d265d5e5ee5c988dacd7`).
  - `block.json`: T01–T12, three each in video, storyboard, ui-ux and learning, 2 Chinese and 1 English per domain. The writer was told only that these domains "need more coverage", not what changed. sha256 `bb10c6efee3b98f3e796a81a536aeadb60356ea2a310d967b1ea889389afcd4f` (LF: `250e9a7fe881bc1983060e0c2e34489d2826ebf789d3feab85eaf8c0e05916d2`).
- **Arms**, all built by `build-run.mjs`:
  - ours: 0.3.1, SKILL.md + the routed guides, `upgrade_only`, on S01–S20 and T01–T12;
  - old: 0.2.1, built the same way from its own commit, on the four S items in the changed domains and T01–T12 (16 items);
  - lyra: DETAIL mode, unchanged from rounds 3–5, on S01–S20.
- **Routing:** whatever each version's keyword router picks. Misroutes are scored like any other item and reported.
- **Answering:** one agent per batch, each case a fresh conversation, told to read every input in full. Ours and old are answered by separate agents. All arms use the same model family.
- **Judging:** the round-2 neutral rubric, unchanged (sha256 `d12458be1cacdca807c174a30a98c8831505b2a66bd6dae8568f1fedb78d2769`). Two judges per comparison, each a fresh agent that sees all items of that comparison: judge 1 gets A/B positions drawn at random per item, judge 2 gets every position swapped. Seeds: Lyra 20261218, old 20261219.
- **Scoring:** a win only if both judges pick that side; any disagreement or tie is a tie. Reported as wins / losses / ties, with how often judges picked A versus B, and per domain.
- **What the README may say, fixed now.** Over the 16 new-versus-old items, let W be the items both judges gave to 0.3.1 and L the items both gave to 0.2.1.
  - If a one-sided sign test on W against L gives p < 0.05 (for example W ≥ 7 with L = 0, or W ≥ 9 with L ≤ 2), the README may say 0.3.x measurably improved these four domains.
  - If the same test favours 0.2.1, the README says 0.3.x made them worse, and the regression is the next thing fixed.
  - Anything else: the README says no measurable difference was found on these 16 requests. The 0.3.x changes then stay described as "self-checked only".
  - The headline against Lyra is reported as it comes out, next to rounds 4 and 5, with no trend claim.
- **Also reported, whatever they show:** the code checker over every arm's answers, keyword routing accuracy on both new sets, and each judge's reasons for every loss and tie.
- **Frozen until published:** nothing under `skills/` or `mcp/` changes until the round-6 report is in the README, whatever the result.
- **Caveats stated now:**
  - The rubric asks which upgrade a user would rather receive. It does not run the prompts.
  - Nothing is claimed about media quality (no images or videos are generated) or other model vendors (all arms and judges are one model family).
  - The pre-registration is self-attested. This file is pushed to GitHub before any arm answers, so the commit's push time is the public record.
