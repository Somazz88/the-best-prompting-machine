# The Best Prompting Machine

**An open-source prompt upgrader: it turns whatever you blurt out into a prompt written the way an expert would.**

Say it however you want: slang, typos, a voice-to-text ramble, two languages in one line, "pls hurry!!". It turns that into a prompt written the way an expert would: where the light comes from, where the camera stops, what counts as done.

20 domains, one method. It starts when you ask it to ("upgrade this prompt") and never rewrites your messages on its own. It installs as a Claude Code plugin, an Agent Skill or an MCP server, or pastes into a custom GPT, a Gemini Gem or a Claude Project. Open source, no API key.

[中文](README.md)

> **The test results first (2026-12).** Judged on the prompt text alone, it won more than it lost in six rounds of blind tests against other upgraders, Lyra and linshenkx/prompt-optimizer among them. But when the raw request and the upgraded prompt each went to an AI (Opus) that built a code animation, and we compared what got built, the upgrade did not come out better in a single pair, and in several it did worse. So with a strong model such as Claude, it writes a more complete prompt, but that does not guarantee a better result. We have not compared what other upgraders' prompts build. Details under [Results](#results).

> **0.4.0 (2026-12-16) turns off automatic upgrading.** The Claude Code plugin in 0.3.2 and earlier upgraded every request you sent. We handed the raw words and the upgraded prompt to an AI to build animations and compared the results: the upgraded side did not come out better (see [Why automatic upgrading is off](#why-automatic-upgrading-is-off)). If you installed an earlier version, run `claude plugin marketplace update somazz88`, then `claude plugin update the-best-prompting-machine@somazz88` in a terminal, and restart Claude Code. If you are not updating yet, run `claude plugin disable the-best-prompting-machine@somazz88`.

```
You say:  im new to coding, i want an app that reminds me to drink water lol
```

```
Build a simple app that reminds me to drink water. I am new to coding, so explain things in plain
words and keep it small.
...
Core flow:
1. I open the app and set up once: my reminder times (default: every 60 minutes from 9:00 to 21:00,
   changeable in settings) and, only if I set one, a daily goal. Never suggest a health number.
2. At each reminder time, I get a reminder.
3. I tap "I drank water". The app adds it to today's count.
4. The home screen shows today's progress.
...
v1 does NOT: accounts or login, streaks, charts, sharing, syncing across devices, any health advice.

Reminders: for v1 it is fine if they only work while the app is open in a browser tab. Say so plainly
in the app, and tell me what it would take to get reminders when the app is closed. Do not pretend it
works if it can't.
...
Done when: I can set it up in under a minute, get a test reminder, tap "I drank water" and see my
count go up, and the count is still there after I refresh the page.

Build phase 1 only: the two pages working with sample data. Then stop and tell me exactly what to
click to check it.
```

It also lists what it decided for you (each one changeable, with the reason), any facts only you can supply, and how to check the result. Full output: [evals/outputs/24.md](evals/outputs/24.md).

## Why this one

Most prompt optimizers do the same thing: make your request longer, add "You are a world-class expert", "8k, masterpiece, best quality", "think step by step", and call it optimized. The model still has to guess everything that matters.

We don't do that.

**It doesn't make your prompt longer. It makes the decisions you left out.** Expert prompts win by stating what beginners don't think of: where the light comes from, where the camera ends, what counts as done, who the reader is. Words like "high-tech", "high quality" or "8k" leave the model guessing; the upgrader replaces them with concrete decisions.

**What you wrote stays. Facts aren't invented. The prompt works as-is.** Your nouns, lines, numbers, brand and business rules are kept as written. Facts only you know (prices, data, rules) become a [placeholder] and a question, three at most. Matters of taste and convention (aspect ratio, lighting, looks, structure, a budget range) are decided the way an expert would, written into the prompt, and listed so you can change them.

**One expert guide per domain.** "Make a logo" for Midjourney and "make a logo" for a designer are two different prompts. Each guide covers the slots experts fill in, what never to invent, a template, the vocabulary with plain-language glosses, common pitfalls, tool differences, worked examples, how to check the result, and links to official docs.

**Checked against each field's benchmarks.** Every guide was compared with the official prompting guides and best-known prompts we could open for its field (Veo, Sora, Kling, Seedance, GPT Image, Gemini, FLUX, Ideogram, ElevenLabs, Meshy, Lovable, v0, Google Ads and more), and outdated advice was replaced. Vendors whose pages would not open (Suno and Recraft, for example) drove no changes; all of it is logged in [docs/benchmarks/](docs/benchmarks/). We also compared 19 well-known upgraders and optimizers (mostly open-source GitHub projects, plus Anthropic's and OpenAI's official optimizers and the widely shared Lyra prompt), borrowed 8 ideas and wrote down why we skipped the rest: [docs/comparison.md](docs/comparison.md) (in Chinese).

**It knows when not to upgrade.** "Make the title blue" or "set the price to 99" are done literally. A prompt that is already good is checked for four kinds of real problems only (conflicting instructions, an unclear output format, examples that contradict the instructions, gaps that force the model to make things up), gets at most three fixes, and is otherwise left alone. Your own `{{variables}}` and JSON shapes stay exactly as they are.

**Ran it and it's off? Say what you saw.** Tell it what went wrong ("the cat's coat changes every take") and it patches that one thing instead of rewriting the whole prompt.

**Two modes.** Hand back an upgraded prompt to use elsewhere, or, inside an agent such as Claude Code or Cursor, upgrade the task and then do it.

## Say it however you want

You don't have to learn how to write prompts. The upgrader handled every one of these (measured with 0.3.2's automatic upgrading in Claude Code, one run each, in plan mode, so the right column is the plan it settled on, not a finished build):

| You type | What it does |
|---|---|
| yo can u make me a lil widget that shows how many days till my bday lol | Plans a one-file birthday countdown widget you open with a double-click |
| 嗯 那个 我想做个视频啊 就是 呃 我家猫 它每天早上都会 跳到我床上 踩我脸 ……大概十几秒吧 哦不对 二十秒 (a voice-to-text ramble about a cat) | Hands over a 20-second vertical storyboard with shooting notes; it's your real cat, so it plans a phone shoot instead of letting an AI invent one |
| 帮我搞個app 記數用嘅 要靚 我唔識寫code (Cantonese) | Answers in Cantonese throughout; plans a mobile-first tally counter that opens with a double-click and keeps its count after you close it |
| make me a logo for my bakery its called Sunny Crumbs idk anything about design pls 🙏🙏 | Keeps "Sunny Crumbs" letter for letter, decides colours, type and symbol, and plans to draw it as an SVG |
| 这破PPT老板明天就要 讲Q3销售的 帮我弄一下 快 ("my boss needs this Q3 sales deck tomorrow, hurry") | Settles an 8–10 slide, conclusion-first outline; no data, so it invents no numbers and asks for them |

At the time, all 10 requests phrased like this were upgraded automatically; of 5 messages phrased the same way that should be left alone ("lol thx bro", "牛逼 就这样", "what does this error mean"), none were. (That set ran before the 0.3.0 rename. The rename changed the skill name inside the note; on the re-test, 6 of 7 runs that should upgrade did, and neither of 2 that should not triggered.) Every message and result is in [evals/auto-trigger/](evals/auto-trigger/). Since 0.4.0 you ask for the upgrade first; this set was not re-run.

## Compared with other upgraders

- **A different approach.** Most upgraders are one generic template for everything. This is 20 domain guides written the way practitioners work: video, storyboards, images, apps, code, research, learning, slides, AI instructions, each with its own rules.
- **On the prompt text alone, it won more than it lost.** Six rounds of blind tests (the last four pre-registered: rules and request fingerprints committed before any answer), request by request, against [linshenkx/prompt-optimizer](https://github.com/linshenkx/prompt-optimizer) (40k+ GitHub stars), Lyra, bolt.new's enhancer and pstack's `/sharpen`. It won more than it lost against every one of them. Not every rival sat every round: Lyra was in all six, linshenkx in rounds 1, 2 and 5, bolt in rounds 1 to 4, `/sharpen` in round 5 only. Every lost request and every judge's reasoning is public in [evals/](evals/).
- **But those rounds compared prompt text, not what gets built.** The judges read two prompts and picked the better-written one. When we compared what got built, our own upgrade did not beat the raw words (see [Results](#results)), and we have not compared what other upgraders' prompts build. So "writes better prompts than the others" does not mean "install it and what you build gets better".

## The 20 domains

| | Domain | Example |
|---|---|---|
| 01 | Video generation (single shot) | slow-motion coffee pouring into a cup |
| 02 | Animation & motion graphics | a 3-second logo intro |
| 03 | Storyboard & full-film planning | a 20-second funny cat short |
| 04 | Image generation | an orange cat on a windowsill |
| 05 | Product photos & ad creatives | an e-commerce hero shot for a thermos |
| 06 | Image editing & reference-based generation | replace the background, keep the person |
| 07 | Graphic design: logos, posters, covers | a logo, a poster, a YouTube thumbnail |
| 08 | Music, voice-over & sound effects | a summer song in Suno |
| 09 | 3D models & game art | a low-poly sword |
| 10 | Coding in an existing codebase | the login page returns 500 |
| 11 | Building an app, site or tool from scratch (vibe coding) | a budgeting app |
| 12 | UI / UX design | a settings page that looks good |
| 13 | Data analysis, spreadsheets and charts | this month's sales |
| 14 | Writing, editing, translation and summarizing | an email telling my boss the project is late |
| 15 | Marketing copy and social content | an Instagram caption for a new product |
| 16 | Fiction, scripts and interactive storytelling | a bedtime story for a five-year-old |
| 17 | Research, fact-checking and deep research | which beginner drone to buy |
| 18 | Learning and tutoring | teach me compound interest |
| 19 | Slides, proposals and decks | a year-end review for my boss |
| 20 | Writing instructions for AI (system prompts, agents, automations) | a system prompt for a fitness Q&A bot |

Why these 20: [docs/sources.md](docs/sources.md) (in Chinese). Requests outside the table still get upgraded with the general method.

## Install

| You use | Install | When it upgrades |
|---|---|---|
| Claude Code | **the plugin** (option 1) | When you ask. Since 0.4.0 it no longer upgrades on its own; see below |
| Codex, Cursor, GitHub Copilot, Gemini CLI and other agents with Agent Skills | the skill (option 2) | When you ask |
| Claude Desktop, Windsurf and other MCP clients | the MCP server (option 3) | Depends on the client; not tested |
| ChatGPT, Gemini or Claude chat on the web | the system prompt (option 4) or the web page (option 5) | Every time, if you give it its own GPT, Gem or Project |

### 1. Claude Code plugin (recommended)

In Claude Code, type:

```
/plugin install the-best-prompting-machine --marketplace Somazz88/the-best-prompting-machine
```

The one-step install needs Claude Code 2.1.275 or later. On older versions, run `/plugin marketplace add Somazz88/the-best-prompting-machine`, then `/plugin install the-best-prompting-machine@somazz88`. Node.js is not needed. If you installed it before 0.3.0 under the old name `prompt-upgrader`, run `/plugin uninstall prompt-upgrader` and install it again as above to keep getting updates.

Then, when you want an upgrade, say "upgrade this prompt: ..." and it hands back the upgraded prompt for another tool. You can also type `/the-best-prompting-machine:upgrader` followed by something you want done (say, "make a beach sunset animation"): then it upgrades the request and goes on to do the work (that is what it did in one test run). For the prompt alone, use the first form.

#### Why automatic upgrading is off

The plugin in 0.3.2 and earlier carried a hook that reminded Claude, on every message you sent, to upgrade first and then act. In the seven earlier blind rounds the judges read the prompts themselves. In 2026-12 we changed what we compared: the same raw request and its upgrade each went to an AI that wrote a code animation, and we recorded and compared the results.

- **First time (a rocket, a rainy window, a kitten):** all three looked worse on the upgraded side (no judges that time). Part of that was the test: only the builder was told the clip plays in portrait, not the upgrader. Part was the upgrader: it wrote bans nobody asked for ("no text anywhere", "only these 7 colours"), fixed the canvas at 1920×1080 and kept the subject small.
- **Second time (fireworks, a beach sunset, a puppy wagging its tail, the solar system):** with the bans and the fixed canvas removed, two judges compared them blind, each seeing A and B the other way round: 0 better, 2 worse, 2 ties for the upgrade. In the two worse ones, the upgrade pinned down art details (pose, colours, the shape of the clouds); the builder followed them and did worse than on its own. That trial version was never released.
- Two earlier comparisons with Higgsfield video and images and a web page (not judged blind) did not show the upgrade doing better either.

So until we find a way of writing that reliably beats the raw words, 0.4.0 removes the hook: the plugin never rewrites your messages on its own. The upgrades, the builders' inputs, the finished HTML and the judges' words from both animation comparisons are in [evals/rendered/](evals/rendered/).

Checked in Claude Code before the 0.4.0 release (Sonnet, one run each): of 4 casual requests the old version upgraded on its own, 0 loaded the upgrader; both explicit requests to upgrade a prompt did; the slash-command run loaded it too, then went on to plan the animation build.

**Automatic triggering in 0.3.2 and earlier** (kept as a record. Claude Code 2.1.329, Sonnet, one run per request, personal settings not loaded; scripts and every run in [evals/auto-trigger/](evals/auto-trigger/)):
- 5 of 6 new requests never used while writing the reminder loaded the upgrader on their own.
- 8 messages that should not be upgraded: 0 false triggers. In eight multi-turn scenarios, all 7 turns that should be left alone were, and 4 of 5 that should be upgraded were.
- Skill only, no hook: 0 of 4 picked up the upgrader on their own.

### 2. Agent Skill (Codex, Cursor, GitHub Copilot, Gemini CLI and others)

```
npx skills add Somazz88/the-best-prompting-machine
```

Tested once (2026-12-15, Windows, Node 24) in its non-interactive form, `npx skills add Somazz88/the-best-prompting-machine -p -s upgrader -a codex cursor -y --copy`: it finds the upgrader on GitHub and installs it into `.agents/skills/upgrader/` in the current project, which the skills CLI says Codex and Cursor both read. The bare command above asks you step by step which tools to install for; we have not run that interactive path. Add `-g` to install globally. We have not used it inside Codex or Cursor themselves. If it fails, use the manual copy below. Needs Node.js 22.20 or later (a requirement of the [skills CLI](https://github.com/vercel-labs/skills)). Or copy the `skills/upgrader` folder into `~/.claude/skills/` (Claude Code) or wherever your agent reads skills.

Then say "upgrade this prompt: ...".

### 3. MCP server (Claude Desktop, Cursor, Windsurf and others)

Claude Code:

```
claude mcp add the-best-prompting-machine -- npx -y github:Somazz88/the-best-prompting-machine
```

Claude Desktop (`claude_desktop_config.json`), Cursor (`.cursor/mcp.json`) and others:

```json
{
  "mcpServers": {
    "the-best-prompting-machine": {
      "command": "npx",
      "args": ["-y", "github:Somazz88/the-best-prompting-machine"]
    }
  }
}
```

Needs Node.js 20 or later. The server calls no model, so there is no API key: it hands the method, the matching domain guide and your words to the AI you are already using, and that AI writes the upgrade.

| What it provides | |
|---|---|
| Tool `upgrade_prompt` | `prompt` (your words), `domain` (optional, auto-detected otherwise), `target_tool` (optional, e.g. Midjourney), `mode` (`upgrade_only` or `upgrade_and_do`) |
| Tool `list_domains` | the 20 domains |
| Tool `get_domain_guide` | one domain's full guide |
| Tool `check_upgrade` | checks a draft with code before delivery, no model involved: lost `{{variables}}`, tags, quoted lines or numbers; an either/or left for the user; too many blanks; filler like "masterpiece, 8k" |
| Prompt `upgrade` | for clients that support MCP prompts |
| Resources `upgrader://method`, `upgrader://domains/{id}` | the method and guides as text |

### 4. Custom GPTs, Gemini Gems, Claude Projects

- Paste [dist/system-prompt.md](dist/system-prompt.md) into the instructions (about 7,500 characters, under the 8,000 limit for GPTs).
- Upload [dist/upgrader-full.md](dist/upgrader-full.md) as a knowledge file.

Only have a plain chat window? Paste `dist/system-prompt.md`, then the one guide for your domain from [skills/upgrader/domains/](skills/upgrader/domains/) (8,000–16,000 characters), then your request. `dist/upgrader-full.md` is close to 200,000 characters: too long to paste into most chat windows, so upload it as a knowledge file instead. Or use the web page below, which picks the guide for you.

### 5. Web page

`web/index.html` is a single-file page with nothing to install: type a request, copy the full instruction, paste it into any AI chat. Opened inside Claude, it can upgrade directly.

## Results

Everything is in [evals/](evals/): the requests, every arm's inputs and outputs, the judges' reasons and the scoring scripts, so you can rerun it. There are two ways we compared, and they disagree.

### Comparing what gets built (2026-12 on)

- **The upgrader itself (code animations):** the raw words and the upgraded prompt each went to an AI (Opus) that built an animation, and we recorded and compared them. The first time, all three looked worse on the upgraded side (no judges that time); after removing the bans and the fixed canvas, the second time had four pairs judged blind by two judges: 0 better, 2 worse, 2 ties for the upgrade (the second time used a trial version without the bans, never released). That is why 0.4.0 turns off automatic upgrading. See [evals/rendered/](evals/rendered/).
- **Two earlier comparisons** (Higgsfield video and images, a web page; not judged blind): no sign of the upgrade doing better either, and in some pairs the raw words looked better.
- **Handing the prompt to an agent:** on a bug fix and a sales-data question, the raw request and the upgraded one both got it right, a tie. Both tasks were too easy for a strong agent to separate them.
- **Later trials, not the upgrader itself** (see [evals/rendered/](evals/rendered/)):
  - A 30-line minimal prompt that only adds what the model cannot guess, plus one line asking for a rich, watchable picture: better than the raw words on all 3 one-line requests; no wins on 3 requests carrying a list of requirements, and 1 of those was worse. The credit most likely goes to the "rich, watchable" line.
  - Keeping the prompt as is, looking at the finished result and fixing only problems: two rounds, 18 requests, 7 changed, 0 worse, 2 clearly better to both judges. By the bar set in advance, harmless but not proven.
- **Not tested:** blind judging of images, video or music; what other upgraders' prompts build; weaker models. Building and judging all used Opus-family models.

### Prompt text only (rounds 1 to 7)

The judges read two prompts and picked the better-written one, without seeing anything built from them.

- **Latest round (round 7: pre-registered and pushed to GitHub before any answer): 0.3.2 against 0.3.1.** 0.3.2 hands over finished pieces it can write itself: the storyboard table, a slide-by-slide framework, phone settings for a photo fix. On 20 new requests in the five domains these changes target it had 11 wins, 5 losses and 4 ties, sign test p = 0.105, so by the rule fixed in advance no measurable difference was found on these 20 requests, and the 0.3.2 changes still count as self-checked only. On 10 requests in ten other domains it had 0 wins, 1 loss and 9 ties: no regression found. Split by domain (looked at afterwards, not a test): storyboard, image edit and slides together 10 wins, 1 loss, 1 tie, and every judge reason on the four storyboard requests says the new version handed over the full shot table while the old one still had to be run; UI and learning together 1 win, 4 losses, 3 ties. The new replies are also longer, and a judge preference for longer answers cannot be separated out.
- **Round 6 (pre-registered and pushed to GitHub before any answer, 20 new requests, each pair judged twice with A and B swapped):** 17 wins, 2 losses, 1 tie against Lyra (rounds 4 and 5 had 15 and 14 wins). The same round also put 0.3.1 against round 5's 0.2.1 on 16 requests in the four domains that changed (video, storyboard, UI, learning): 6 wins, 6 losses, 4 ties, which by the rule fixed in advance is no measurable improvement. So the extra wins against Lyra more likely come from a different set of requests than from 0.3.x. The new version won where "explain X" got a full explanation and the user's own school or product was planned as a real shoot; it lost where something it could have handed over directly came back as a prompt asking an AI to make it. Both losses to Lyra were like that: a too-dark dog photo got no ready phone or Lightroom settings, and a thesis-defense deck asked for the thesis before giving any outline, where Lyra gave a 15-page framework table.
- **Round 5:** 14 wins, 2 losses, 4 ties against Lyra; 18 wins, 0 losses, 2 ties against linshenkx; 20 wins, 0 losses against pstack's `/sharpen`. `/sharpen` is a 12-line general command, not an upgrader with domain guides: the judges said it mostly returns process prompts ("research first, prototype and compare") that cannot be pasted straight into an image or writing tool. So 20-0 says our prompts are more usable for everyday requests, not that we work better than its author. Its 2 losses (a school graduation storyboard assumed to be an AI-generated vertical film; "explain inflation to me" turned into a quiz-first tutoring flow) led to the 0.3.0 changes; see the round-6 line above.
- **Blind comparison with other upgraders (round 3: pre-registered, 20 new requests, each pair judged twice with A and B swapped):** 18 wins, 0 losses, 2 ties against bolt.new's enhancer; 12 wins, 5 losses, 3 ties against Lyra. Of the 5 losses, 4 trace to our method: a portrait 9:16 film for a classroom, design mockups for a "how do I fix it" question, a study plan detailed only for week 1, and no ready-to-send version of a one-line leave request. The fifth (a Ghibli-style image) got no guide from the router; whether that caused the loss was not tested. After the guides were fixed for these, **round 4** used another 20 newly written requests (also pre-registered, also judged both ways): 15 wins, 2 losses, 3 ties against Lyra; 17 wins, 2 losses, 1 tie against bolt. The 3 requests lost in round 4 (a script fix with no chat-window version, a web page for a non-coder with no word on how to open it, an Etsy description without title and tags) were fixed in 0.2.1; see the round-5 line above.
- **Code checker:** on the round-3 requests, our answers had 0 hard errors; Lyra's had 2, each leaving an either-or for the user. The checker encodes our own rules, so this only shows we kept them.

### Other measurements

- **Say it however you want (0.3.2's automatic upgrading, Claude Code plugin):** 10 requests written in slang, voice-to-text, Cantonese, emoji and typos were all upgraded automatically; 5 messages in the same tone that should be left alone triggered nothing. One run each, a small sample. That set ran before the rename; after it, 6 of 7 runs that should upgrade did and 0 of 2 false triggers. See [evals/auto-trigger/](evals/auto-trigger/).
- **Domain detection:** on unseen phrasings, 25 of 32 (78%) in the first batch, 17 of 20 (85%) in round 3 only 12 of 20 (60%) in round 4 and 13 of 20 (65%) in round 5 and 14 of 20 (70%) in round 6; in round 7, 15 of 20 (75%) in the changed domains and only 4 of 10 elsewhere. UI design requests are the ones most often taken for app building, and photo-fix requests ("帮我修", "修复") get taken for coding. Keyword routing is not reliable. So the MCP server lets the host AI choose the domain and uses keywords only as a fallback; the web page lets you override it.
- **Did the plugin upgrade on its own? (0.3.2 and earlier; 0.4.0 removed the hook)** On 6 new requests never used to write the reminder, 5 loaded the upgrader without being asked; 8 messages that should not be upgraded gave 0 false triggers, and so did all 7 such turns in multi-turn runs; with the skill alone and no hook, 0 of 4. Auto mode upgrades and then does the work; for how that work compared, see "Comparing what gets built" above. Details in [evals/auto-trigger/](evals/auto-trigger/).

## Notes

- The method and guides are written in Chinese. The upgrader replies in your language, and prompts for image and video models are written in the language those tools respond to best (usually English).
- Tool notes (durations, length limits, parameters) come from each vendor's official docs, linked under "参考" (references) in each guide. Tools change fast; their latest docs win.
- The upgrader rewrites prompts. It doesn't fact-check. Research and data prompts ask the downstream AI for sources and reconciliation, but you still need to look.

## Development

```
npm install
npm test          # routing, the checker, the plugin files and an end-to-end MCP test
npm run build     # regenerates dist/ and web/index.html from skills/
```

Adding a domain or improving a guide: [CONTRIBUTING.md](CONTRIBUTING.md) (in Chinese).

## Credits

- The core rules come from the author's own, unpublished upgrader for making videos, and from testing it: never invent facts only you know; keep jokes and endings tied to your own words; add nothing you didn't ask for; keep your subject nouns as written; write only the clip length the model can actually make, and cut the steps to fit.
- Step 5, "sharpen", is inspired by `/sharpen` in [pstack](https://github.com/cursor/plugins/tree/main/pstack), open-sourced by Lauren Tan ([@poteto](https://x.com/poteto)): before acting, ask what an expert would do beyond the obvious and what would prove it worked. No pstack content is copied here.
- The second-round patch, keeping your variables, looking before asking and the audit checklist for good prompts borrow from [linshenkx/prompt-optimizer](https://github.com/linshenkx/prompt-optimizer), [severity1/claude-code-prompt-improver](https://github.com/severity1/claude-code-prompt-improver), and OpenAI's GPT-5 prompting guide and prompt optimizer. Sources for each are in [docs/comparison.md](docs/comparison.md).
- Tool notes draw on official documentation from OpenAI, Anthropic, Google, Midjourney, Runway, Kling, Volcengine, ElevenLabs, Ideogram, Meshy, Lovable, Replit and others, cited in each guide.

## License

[MIT](LICENSE)
