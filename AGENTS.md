# Joshua Study Workspace

Verse-by-verse commentary for Joshua, in the same design, voice, and depth as the James and Corinthians studies.

## Writing a chapter

1. Read this file, then study the voice and depth of `/Users/samuel/Documents/GitHub/James/content/james/chapter-01.json` (detailedExplanation, wordNotes, and the chapter-level fields). The Old Testament studies follow the same voice; commentary reads the text in its own setting first, then traces how it points to Christ and is used in the New Testament, without forcing allegory.
2. Research with the private library (never copy wording):
   ```bash
   python3 scripts/search-library.py "Joshua 5:14 captain of the host worship"
   python3 scripts/search-library.py --list
   python3 scripts/search-library.py --pages SOURCE_ID 120-123
   ```
   The Seventh-day Adventist Bible Commentary volume in the list is the doctrinal anchor; consult at least two other works for exegesis and background on every passage.
3. Write drafts (JSON) under `.research/drafts/` and merge them with `node scripts/apply-notes.mjs .research/drafts/<file>.json`. Draft shape is documented at the top of `scripts/apply-notes.mjs`. Work in batches of 4–8 verses so each draft stays small.
4. Validate your chapter:
   ```bash
   node scripts/generate-reference-previews.mjs
   node scripts/validate-content.mjs 2>&1 | grep -F "<Book> <chapter>:"     # your verses only
   node scripts/validate-theology.mjs --allow-pending-review --only "<Book> <chapter>"
   python3 scripts/audit-copying.py --chapter "<Book> <chapter>"
   ```

## What each chapter needs

- **title** (3–7 words), **summary** (8–28 words), **historicalContext** and **literaryContext** (one rich paragraph each, 90–170 words), **themes** (5–6 short phrases), **outline** (3–6 sections whose ranges, written `c:v-v` (e.g. `3:1-7`, no book name), cover every verse exactly once in order), **crossReferences** (5–7 chapter-level references), **relatedConnections** (3 pairs: `sourceText` in this chapter, `relatedText` elsewhere), **teachingNotes** (openingQuestion, mainPoint, keyVerses 3–4, importantTerms 4–6, discussionQuestions 4–5, commonMisunderstandings 2–4, emphasis, closingAppeal), **evangelisticNotes** (mainDoctrinalTheme, keyBibleTexts 4, flow 4–5 steps, simpleIllustrations 2–3, appealQuestion, cautions 2–3), **reflectionQuestions** (4–5, first person).
- Every verse: **detailedExplanation** (2–5 paragraphs separated by a blank line), **crossReferences** (3–5, format `Romans 8:28` or `Romans 8:28-30`; single-chapter books are written `Jude 1:3`, `Philemon 1:10`, `2 John 1:7`), **wordNotes** (1–2; 12–180 words each; each with ≥1 scriptureReference; no repeated references within one note).
- Leave all other verse-level string fields blank and `sources`/`sourceAudit` empty. `apply-notes.mjs` sets `reviewStatus`.

## Commentary voice

- A blended pastoral-scholarly and formal voice: careful exegesis, historical and literary context, theological insight, and Christ-centered application woven together, not labelled.
- Work passage-by-passage so adjacent notes share context without repetition. Length follows the weight of the verse: roughly 150–450 words, average about 270, with real variation (no more than a fifth of notes in any 25-word band).
- Avoid stock openings, balanced disclaimer chains, generic endings ("For the reader, this verse…", "This verse invites…"), and filler (deeply, genuine, quietly, beautifully). Limit "not … but" contrasts. Never reuse a sentence.
- Quote the KJV wording of the verse where it helps; use “curly quotes”. Hebrew word notes show the Hebrew form (pointed) and transliteration, e.g. `בְּרֵאשִׁית (bereshit) — in the beginning`, explain the contextual sense, and avoid root or gloss fallacies; where the Greek Old Testament (Septuagint) or a New Testament quotation sheds light, say so briefly.

## Copyright and attribution (strict)

- Form independent synthesis in original wording. Never copy or closely paraphrase sentences from the library; the copying audit fails on any 12-word overlap.
- Never name commentators, books, series, page numbers, or the research process in public text. No "scholars say", "according to", "commentators note".
- Never use denominational labels ("Adventist", "SDA") in public text; express the theology directly from Scripture.
- Never place PDFs, extracted text, or research files inside `content/` or the app.

## Doctrinal safeguards (enforced by scripts/validate-theology.mjs)

The study follows a historic, Bible-only, Sabbath-keeping Protestant reading consistent with the Seventh-day Adventist Bible Commentary: salvation by grace through faith producing obedience; the continuing Ten Commandments including the seventh-day Sabbath; the unconscious sleep of the dead until the resurrection (conditional immortality); a literal, visible, personal Second Coming (no secret rapture); final destruction of the wicked (not eternal torment); Christ's heavenly high-priestly ministry; historicist prophetic interpretation; the clean/unclean food distinction; health and holy living; the great controversy between Christ and Satan. Present these from the text, charitably and without polemic.

- **Joshua 1:7–8** — meditating on and obeying God's law is the response of faith in the God who has already promised His presence (1:5, 9), never the price of His favor.
- **Joshua 2** — Rahab is saved by faith that acts (Hebrews 11:31; James 2:25) and becomes an ancestor of Christ (Matthew 1:5). Scripture commends her faith and her welcome of the spies, not her false statement (2:4–5).
- **Joshua 5:13–15** — the Captain of the LORD's host accepts Joshua's worship, so He is more than a created angel (Revelation 19:10); He is Christ before His incarnation.
- **The conquest (6; 8; 10–11)** — explain it as God's own judgment in a unique theocratic setting, after long probation had been given and refused (Genesis 15:16), with mercy open to all who turned to Him (Rahab, 11:19). It gives no license for violence, conquest or ethnic hatred today. Do not soften the text or delight in the killing.
- **Joshua 7** — one man's hidden sin affected the covenant people; judgment followed exposure. Achan's death under the theocracy is not a pattern for church discipline today. Burning (7:15, 25) is complete destruction, not endless torment.
- **Joshua 10:12–14** — a real miracle in answer to prayer, described in ordinary observers' language; do not explain it away and do not promote speculative astronomy or "missing day" claims.
- **Joshua 11:20** — God's hardening confirmed a settled refusal of mercy; He does not arbitrarily override the human will.
- **Joshua 20** — the cities of refuge illustrate fleeing to Christ for refuge (Hebrews 6:18); protection did not excuse deliberate murder. Treat the high priest's death (20:6) carefully and do not force details.
- **Joshua 21:43–45; 23:14–16** — God kept every promise; Israel's continued enjoyment of the land depended on covenant faithfulness.
- **Rest (1:13; 21:44; 22:4; 23:1)** — rest in Canaan was real but not final. Hebrews 4:8–11 says Joshua (called Jesus in the KJV of Hebrews 4:8) did not give the final rest; God's rest, with its Sabbath-keeping (Hebrews 4:9), remains for His people and is entered by faith. Hebrews 4 does not abolish or move the seventh-day Sabbath.
- **Joshua 24:14–24** — a real choice answered by faith; **24:19** warns against self-confident promises made without God's enabling grace.
- **Deaths (1:1–2; 23:14; 24:29–33)** — the dead sleep until the resurrection; write nothing that implies conscious life between death and resurrection.
- The name Joshua (Yehoshua, "the LORD saves") is the Hebrew form behind the name Jesus. Show how Joshua points to Christ without treating every detail as a type.
