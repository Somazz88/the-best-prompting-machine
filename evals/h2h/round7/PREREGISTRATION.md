# Round 7: pre-registration

Written before any arm answered a request in the new sets. Nothing below changes after the results are in.

**Why this round exists.** Round 6 found no measurable difference between 0.3.1 and 0.2.1 in the domains 0.3.x changed (6 wins, 6 losses, 4 ties). Most of the losses there, against Lyra and against the old version, had one cause. The reply handed back a prompt asking another AI to produce something the upgrader could have written itself: a slide framework, a storyboard table, phone photo settings. Also, three of the four UI requests were routed to the app-building guide. Version 0.3.2 changes exactly these things:

- The method's "ready to use" section now covers any finished piece that needs no fact only the user knows. Before, it covered only jobs a few sentences long. Images, video, music, code and long pieces still stay out of upgrade-only mode.
- The guides change as follows:
  - storyboard: the board itself goes in the reply;
  - slides: the reply gives a page-by-page framework table;
  - image-edit: the reply gives manual adjustments for a phone's photo editor or Lightroom;
  - learning: no URLs.
- The keyword router gains UI page words (首页, 下单页, 设置页, onboarding, screen, …).

Two questions, answered separately:

1. **Primary.** On 20 new requests in the five domains these changes target, is 0.3.2 better than 0.3.1? The domains are storyboard, slides, image-edit, learning and ui-ux, with 4 requests each.
2. **Regression check.** The method change reaches every domain. On 10 new requests in ten text-heavy domains whose guides did not change, is 0.3.2 worse than 0.3.1? The ten are writing, marketing, story, agent-prompt, research, data, coding, app-build, graphic-design and product-ad. The media domains (video, animation, image, audio, 3D) are left out because upgrade-only mode still produces no media there.

- **Method under test:** commit `bb29626ebbbf984073328b39832fb761b7555d71` (version 0.3.2); its `skills/upgrader` tree is `5e0c613136da62f318dcb6b580b66d27892c9b3c`.
- **Old version:** commit `9b161346299d40b29f321cfa7a69180527144f5d` (version 0.3.1); its `skills/upgrader` tree is `3b5423a47867f622c899ed59490f617d5a5fd823`, the same tree round 6 tested. Its inputs are built by today's `build-run.mjs` pointed at a checkout of that commit, so it uses that commit's own guides and its own router.
- **New sets**, written on 2026-12-15 by a separate agent that had not read this repository.
  - **What the writer had:** the domain names and descriptions, and the 272 requests used before (the 240 listed in round 6 plus round 6's 32). It was told not to reuse them or write close variants. It was told the five domains "need more coverage", not what changed. Its brief is committed verbatim beside this file as `WRITER-BRIEF.md`. Two lines in it touch what 0.3.2 changed and are disclosed here: it listed "a framework" among example slide asks, and it said requests about "their photo, their page, their thesis, their data" are fine.
  - **What was checked:** its reply gave counts only. The contents were not read before this file was committed. A script checked only the item count, domains, languages, and exact duplicates against that list.
  - **Runs and hashes:** each set runs once. The hashes are of the files as written. They use LF line endings, so git stores the same bytes.
  - `block.json`: U01–U20, four each in storyboard, slides, image-edit, learning and ui-ux, 3 Chinese and 1 English per domain. sha256 `bfc81cb337cde6b1cac113ed4277c75cd3eec93196d32f45ba17791e74fa4136`.
  - `regress.json`: V01–V10, one per domain in the ten domains above, 7 Chinese and 3 English. sha256 `1164bd0f0a46f0759649da169efdb8d53c33e8e37f030260f14007685a581e26`.
- **Arms**, both built by `build-run.mjs`, `upgrade_only`, on all 30 items:
  - **new:** 0.3.2, SKILL.md plus the guides its router picks;
  - **old:** 0.3.1, built the same way from its own commit.
- **Routing:** whatever each version's keyword router picks. Misroutes are scored like any other item and reported.
- **Answering:** one agent per batch, each case a fresh conversation, told to read every input in full. Both arms use the same three batches: U01–U10, U11–U20 and V01–V10. New and old are answered by separate agents. Both arms use the same model family.
- **Judging:**
  - The rubric is the round-2 neutral rubric, unchanged (sha256 `d12458be1cacdca807c174a30a98c8831505b2a66bd6dae8568f1fedb78d2769`).
  - Three separate comparisons, so no judge file gets too long to read: U01–U10 (seed 20261220), U11–U20 (seed 20261221) and V01–V10 (seed 20261222).
  - Each comparison gets two judges, each a fresh agent that sees that comparison's 10 items. Judge 1 gets A/B positions drawn at random per item from the seed; judge 2 gets every position swapped.
  - **Incomplete reads:** before the key is opened, each judge's transcript is checked to have read its file to the last line. A pass that did not is discarded and rerun by a fresh judge.
- **Scoring:** a win only if both judges pick that side; any disagreement or tie counts as a tie. Results are reported as wins / losses / ties, with how often judges picked A versus B, and per domain.
- **What the README may say, fixed now.**
  - **Primary set (U01–U20).** Let W be the items both judges gave to 0.3.2 and L the items both gave to 0.3.1.
    - If a one-sided sign test on W against L gives p < 0.05, the README may say 0.3.2 measurably improved these five domains. That means W ≥ 5 with L = 0, W ≥ 7 with L = 1, W ≥ 9 with L = 2, or W ≥ 10 with L = 3.
    - If the same test favours 0.3.1, the README says 0.3.2 made these domains worse, and the regression is the next thing fixed.
    - Anything else: the README says no measurable difference was found on these 20 requests, and the 0.3.2 changes stay described as "self-checked only".
  - **Regression set (V01–V10).**
    - If a one-sided sign test favours 0.3.1 at p < 0.05, the README says 0.3.2 made the other domains worse, and that is fixed next.
    - Otherwise it says no regression was detected on 10 requests, and that 10 requests can only catch a large one.
    - No improvement claim is made from this set.
- **Also reported, whatever they show:**
  - the code checker over both arms;
  - keyword routing accuracy on both sets for both versions;
  - each judge's reasons for every loss and tie;
  - the median reply length per arm, because 0.3.2 hands over more and judges may favour longer replies.
- **Frozen until published:** nothing under `skills/` or `mcp/` changes until the round-7 report is in the README, whatever the result.
- **Caveats stated now:**
  - The rubric asks which upgrade a user would rather receive. It does not run the prompts.
  - A judge cannot check whether a handed-over framework or adjustment is actually right.
  - Nothing is claimed about other model vendors, because both arms and both judges are one model family.
  - The pre-registration is self-attested. This file is pushed to GitHub before any arm answers, so the commit's push time is the public record.
