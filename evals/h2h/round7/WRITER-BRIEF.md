# Round 7: the set writer's brief, verbatim

Sent to a fresh agent on 2026-12-15. Paths shortened to the file names. A follow-up message, sent while it worked, changed only its final reply: "do NOT list the prompts or any part of their text. Reply only with: the two file names, the item count in each, and the count of zh/en per file."

---

You are writing test requests for an evaluation. You have NOT seen the product being tested and must not look for it: read only the files named below, do not search the disk, do not use the internet.

Files you may read:
- domains-A.json: 5 domains (id, Chinese/English name, what it covers)
- domains-B.json: 10 other domains, same format
- avoid.json: 272 requests used in earlier rounds. Do not reuse any of them or write close variants (same subject + same ask with small wording changes). A request in the same domain on a different subject is fine.

Write two files in that same folder, UTF-8, valid JSON arrays of {"id","domain","lang","prompt"} where domain is the domain id from the briefs and lang is "zh" or "en":

1. block.json — U01–U20. The five domains in domains-A.json need more coverage: 4 requests each, 3 Chinese + 1 English per domain, grouped by domain in the order of domains-A.json.
2. regress.json — V01–V10. One request per domain in domains-B.json, in that file's order; 7 Chinese and 3 English (you choose which).

What a good request looks like:
- Something a real person would type to an AI chat assistant to get help with that kind of work: students, office workers, small-shop owners, parents, hobbyists, beginners. Mostly one sentence; some two or three. Natural tone, varied: casual, rushed, polite, a typo or voice-to-text style now and then.
- Concrete subject (a specific product, event, topic, page, photo, audience), but not over-specified: real people leave most details out.
- Some mention a tool or platform (e.g. a specific app, website, AI tool, social platform), most don't.
- Requests that refer to something the user has (their photo, their page, their thesis, their data) are fine; just describe it in words, as people do.
- Do not write instructions about how to write prompts, and do not ask for "a prompt": ask for the thing.
- Vary the asks within a domain (e.g. for slides: a framework, a pitch deck, a weekly report, a class presentation), not four versions of one ask.

When done, reply with one line per item: id, domain, lang, and the first 40 characters of the prompt. Nothing else.
