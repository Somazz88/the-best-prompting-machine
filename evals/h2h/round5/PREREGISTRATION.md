# Round 5: pre-registration

Written before any arm answered a request in the new set. Nothing below changes after the results are in.

**Why this round exists.** Round 4 left three losses (R10, R11, R15) and two rivals untested on the current method: Lauren Tan's `/sharpen` (from pstack) had never been blind-tested at all, and linshenkx/prompt-optimizer was last compared in rounds 1–2 with an older method. The fixes for the round-4 losses were written as general rules (commit below), so whether they help can only be checked on new requests.

- **Method under test:** commit `30e1e4ada9098362361e493b5b63450f46b21f3b` (version 0.2.1); its `skills/upgrader` tree is `d632573a9c74cd6c673772c90a6aa8d38f52c6b4`.
- **New set:** `newset.json`, 20 requests, one per domain, 14 in Chinese and 6 in English. Written on 2026-12-15 by a separate agent that had not read this repository, from the 20 domain names and descriptions and a list of all 161 requests used before (rounds 1–4, the early self-check and both routing sets), told not to reuse them or write close variants. sha256 `47ec3f4459dbee049bbdb61c81151c6f6ecbd391020005e22e3ef8431604ad66`. It was written while the round-4 fixes were being made, but its contents were not read before this file was committed. It runs once.
- **Arms**, all built by `build-run.mjs` with the wrappers used in earlier rounds:
  - ours: SKILL.md + the routed guides, `upgrade_only`;
  - sharpen: the body of pstack's `skills/sharpen/SKILL.md` at commit `aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb` (MIT), verbatim, followed by the request, as the slash command delivers it;
  - linshenkx: the "专业优化" template at the commit pinned in `rivals/README.md`, unchanged from rounds 1–2;
  - lyra: DETAIL mode, unchanged from rounds 3–4.
- **Routing:** whatever the keyword router picks. Requests it sends to no guide are scored like any other and reported.
- **Answering:** one agent per batch, each case treated as a fresh conversation. Answering agents are told to read every input in full. All arms use the same model family.
- **Judging:** the round-2 neutral rubric, unchanged (sha256 `d12458be1cacdca807c174a30a98c8831505b2a66bd6dae8568f1fedb78d2769`). For each rival, two judges, each a fresh agent that sees all 20 items: judge 1 gets A/B positions drawn at random per item (seed 20261217), judge 2 gets every position swapped.
- **Scoring:** a win only if both judges pick ours, a loss only if both pick the rival; any disagreement or tie is a tie. Reported per rival as wins / losses / ties, with how often judges picked A versus B, and per domain.
- **Also reported, whatever they show:** the code checker over every arm's answers, keyword routing accuracy on the new set, and each judge's reasons for every loss and tie.
- **Caveats stated now:**
  - `/sharpen` is a 12-line general command written for agent tasks, not a full prompt upgrader with domain guides; step 5 of our method was inspired by it. A win here says the full upgrader beats that command on these requests, not that it beats its author's way of working.
  - The rubric asks which upgrade a user would rather receive. It does not run the prompts.
  - Nothing is claimed about media quality (no images or videos are generated) or other model vendors (all arms and judges are one model family). The pre-registration is self-attested: it rests on this repository's own commit order.
