# Fact audit: 3201 How to learn a language

Auditor: fact-auditor. Date: 2026-11-29. Page: `src/pages/3200/3201.js`, checks `src/pages/3200/3201.check.py`. Read-only on `src/`. Scratch scripts in the session scratchpad.

## Verdict

**fix before publishing.** No headline number is wrong. The practice answers, the 9 of 20 count, the 0.45 and 45 percent, the 95 of 100 grid, the 196 BC and 1822 dates all re-derive. The fixes are one wrong present-tense scene label, one core claim that drops the source's hedge, one reveal sentence with no source, and a source for *casa*. One source, the 2003 paper behind the 95 percent line, may be misattributed and could not be read (see Sources, row 4).

## Errors

1. **error** | stone / history scene (drawn text and aria label) | "not yet read" under *hieroglyphs* and *Demotic*, on the same sheet as "1822: Champollion announces his reading" | Date the state, e.g. "not read before 1822", or drop the bare present-tense label. The Egyptian bands are read today. | Wikipedia Rosetta Stone (curl): "Champollion announced the transliteration of the Egyptian scripts in Paris in 1822; it took longer still before scholars were able to read Ancient Egyptian inscriptions ... confidently." Scene text taken from running the page code at p=1.

2. **error** | intro "What counts is how much of what you hear you can follow"; card 4 and card 5 "The filled words are the ones you can learn from" | Presented as settled, with no "Krashen argues" and no mention of critics | Keep the source's hedges. Suggest: "Krashen argues that the words you can follow are the ones you learn from. Critics say the theory is hard to test and gives input too much weight." Name the dispute once, on the Breaks card. | Wikipedia Input hypothesis (curl): comprehensible input is "the crucial and necessary ingredient"; Butzkamm and Caldwell: "necessary ... but ... not sufficient"; critics: "untestable" and "exaggerates the role of 'comprehensible input'". Row 3201-6.

3. **error** | guess reveal, `no` text: "Classes can help too: a balance is needed." | Not sourced. The misconceptions list speaks of grammar instruction, not classes. | "Grammar study helps too, but a balance is needed." (the source's own words: "A balance between these two extremes is necessary"). | Wikipedia misconceptions list, grammar section (curl). Row 3201-9.

4. **error** (sourcing, small) | Remember card and card 2: *casa* means *house* | No source in `PAGE.sources`. The rule requires one. | Add a dictionary entry (RAE or Wiktionary) once it can be read. Wikipedia Casa (disambiguation) gives only "Casa particular, 'private house'" for a Cuban term, which is not a dictionary definition. Wiktionary, RAE and es.wikipedia returned 000. | Row 3201-8.

5. **improve** | card 6 "One decree, cut in 196 BC"; scene "196 BC: the decree is cut" | Source says "a decree issued in 196 BC". "Cut" is not in the source. | "One decree, issued in 196 BC, is written three times ..." | Wikipedia Rosetta Stone (curl): "three versions of a decree issued in 196 BC".

6. **improve** | card 6 "Champollion announced his reading of the Egyptian scripts" | Source says "announced the transliteration of the Egyptian scripts". "Reading" goes further than the source. | "Champollion announced his system for the Egyptian scripts in Paris in 1822." | Wikipedia Rosetta Stone (curl).

7. **improve** | card 3 "That share is how much of the talk you can follow." | One 20-word bubble is presented as the share of all talk. Card 6 then uses a real coverage figure for talk. | "That share is how much of this bubble you can follow." | Arithmetic is correct; this is a scope problem.

8. **improve** | card 5 "Words you can follow fill in, from the words around them or from what you see." | The mechanism (filling in from context) is not in any source. | Keep "filled means you can follow it" and drop the mechanism, or source it. | Searched all five sources; none says this.

9. **improve** | outro "3202 Spanish and the Romance languages starts the tour of the world's language families" | Catalog 3202 is one family (Romance). No plan text found: `grep 3202` over the CURRICULUM files finds nothing. | Confirm the plan, or say what 3202 covers. Row 3201-10. | Catalog `src/catalog/3200.json`; plan docs.

10. **improve** (design, low) | guess right answer "You understand the parts you could follow. The rest went past you." | It restates the model, so a learner can pick it without weighing the year. | Consider a right answer a learner could check, e.g. "You understand more than before, but mostly the parts you could already follow." Only if the author wants a sharper question. | Judgement, not a source issue.

Practice answers, the three worked steps and the wrong-answer texts are correct (see Confirmed).

## Contradictions between cards

- **Stone sheet:** the scene says the Egyptian bands are "not yet read"; card 6 on the same sheet says Champollion announced his reading in 1822. (Error 1.)
- **Card 3 against card 6:** card 3 calls the 9 of 20 share "how much of the talk you can follow"; card 6 gives a language-wide coverage figure for talk. The word "share" means a sample in one place and a rate for all talk in the other. (Improve 7.)
- No numeric contradiction. 20, 9, 11, 0.45, 45, 95, 5, 100, 19, 3,000, 196, 1822, and the practice answers agree across cards, scenes, aria labels and practice.

## Unchecked numbers, with suggested `ok(...)`

- "For one year" (card 4 text) is not checked. `ok('For one year you hear it all day and take no classes' in plain(cards[3][5]), '3201 card 3: one year, no classes')`
- Outro codes and titles are not checked. `ok('2910 How children learn language' in PAGE['outro'] and '3202 Spanish and the Romance languages' in PAGE['outro'], '3201 outro: nearby codes and titles')`, and compare the two titles with `src/catalog/2900.json` and `3200.json` in the same check.
- "filled so far" at p=.5 is "6" (floor of 0.727 times 9). `ok('filled so far: 6' in texts_of(scene('tiles','watch',W,.5)['svg']))` for W in (340, 650).
- Hook green counts (fully or partly washed plain tiles): p=0.6 gives 2, p=0.7 gives 6, p=0.8 gives 9. `ok(green(scene('window','hook',W,.8)['svg']) == plain_n)`.
- After Error 1 is fixed: `ok('before 1822' in ''.join(texts_of(s1)))`.
- The sourced constants (196, 1822, 3,000, 95, three versions) are checked only against themselves. The check file cannot verify sources. The source part of this audit is the only check on them.

## Weak checks and replacements

- **Line 20** `grid_plain == 95` compares `line` with itself (`grid_plain = line`). It can never fail. Keep the drawn count at line 201 as the real check, and drop line 20 or label it as documentation.
- **Line 157** hook at p=.5 asserts `green < 9`. It passes at 0 because the hook is still blank at p=.5, so it would pass if the lighting broke. Replace with `green(hook, p=.8) == 9` and `green(hook, p=.6) == 2`.
- **Line 193** watch at p=.5 asserts `0 < filled < 9`. Replace with the exact `filled so far: 6`.
- **Line 202** coral line asserts `count >= 1`. Replace with `count == 1`.
- **Line 224** checks only that each text *starts* inside the sheet (`-1 <= x <= W`). It does not test the right edge, so a long label could run past a 390 px sheet. Add a width estimate, or measure the labels in the browser (`tests.py shots`). Unverified whether any label overruns today.
- **Line 219** checks that "not yet read" appears twice. It passes the error in Error 1. Replace with the dated wording once fixed.

## Sources

Each Wikipedia page in `PAGE.sources` returned STATUS 200 and was read (fetch.py, and curl for lines over 400 characters). fetch.py's `--grep` missed the phrase "just any input is not sufficient" in the Input hypothesis article; curl found it.

| # | claim | source | status | note |
| --- | --- | --- | --- | --- |
| 1 | 9 of 20, 0.45, 45 percent, 95 of 100, practice answers | none (arithmetic) | confirmed | recomputed; see Confirmed |
| 2 | "just any input is not sufficient; the input received must be comprehensible" (guess reveal, card 4) | Wikipedia Input hypothesis | confirmed | curl text matched |
| 3 | "comprehensible input" is Krashen's term (card 10) | Wikipedia Input hypothesis | confirmed | article: "Stephen Krashen's Comprehensible Input (CI) Hypothesis"; "the crucial and necessary ingredient" |
| 4 | 3,000 most common words, each with close forms, cover 95% of spoken talk, "one study" (card 6, number scene) | Wikipedia Vocabulary size, citing Adolphs and Schmitt 2003 | weaker (unverified) | Wikipedia says "the 3000 most frequent English word families or the 5000 most frequent words provides 95% vocabulary coverage of spoken discourse". The 2003 paper was not readable (doi.org, academic.oup.com, Semantic Scholar, ERIC, ResearchGate: all 000). Crossref (200) confirms title, Applied Linguistics 24(4) 425-438, 2003, but lists one author, S. Adolphs. A WebSearch summary, not the paper, says the 2003 abstract points to more than 2,000 families for everyday spoken English and that the 95 percent figure for 3,000 may come from van Zeeland and Schmitt 2012 (a listening study). Conflicting and unconfirmed. Row 3201-2, HIGH PRIORITY. |
| 5 | "Adolphs and Schmitt 2003" (source label) | Crossref record and Wikipedia | weaker | Wikipedia lists Adolphs and Schmitt; Crossref lists S. Adolphs only. Co-author not confirmed here. |
| 6 | word family = a word and its close forms (card 10) | Wikipedia Vocabulary size | confirmed | "all the words that can be derived from a ground word (e.g. effortless, effortlessly ... part of the word family effort)" |
| 7 | vocabulary coverage (card 10) | Wikipedia Vocabulary size | confirmed | "vocabulary coverage of spoken discourse" |
| 8 | Swain: "may be able to modify their output"; Krashen: "output is rare"; "a more reasonable strategy" (card 9) | Wikipedia Comprehensible output | confirmed (Wikipedia wording) | Swain and Lapkin 1995 exists (Crossref, Applied Linguistics 16:371-391, no abstract). Swain 1985 and 1995 chapters and Krashen 1985: no text reachable (search summaries and unofficial copies only; sdkrashen.com 000). Row 3201-3. |
| 9 | comprehensible output is Swain's term (card 10) | Wikipedia Comprehensible output | confirmed | "Developed by Merrill Swain, the comprehensible output (CO) hypothesis" |
| 10 | immersion is no guarantee of comprehensible input; "Some people may think" (guess reveal) | Wikipedia misconceptions list | confirmed | list says misconceptions are "implied rather than stated"; no prevalence. Page hedge is right. Row 3201-1. |
| 11 | grammar: "a balance ... is necessary" (guess reveal, card 9 scene) | Wikipedia misconceptions list | confirmed | "relying on grammar instruction as the primary means ... is also detrimental" |
| 12 | "Classes can help too" (guess reveal) | Wikipedia misconceptions list | none | the list says nothing about classes. Row 3201-9. Error 3. |
| 13 | starting young is said to help most with sounds (card 9) | Wikipedia misconceptions list; Bongaerts et al. 1997 (abstract via Crossref) | confirmed (list); primary partly read | list: "The only exception to this rule is in pronunciation. Young children invariably learn ..." Bongaerts 1997 abstract: "some learners" were rated within the native-speaker range, and "it is not impossible to achieve an authentic, nativelike pronunciation ... after a specified biological period". So "invariably" is contested; the page's hedge is not contradicted. Full text not read. Row 3201-7. |
| 14 | casa means house (remember card, card 2) | none | none | Error 4, row 3201-8 |
| 15 | decree issued 196 BC; three versions: hieroglyphs, Demotic, Greek (card 7) | Wikipedia Rosetta Stone | weaker (wording) | source says "issued"; page says "cut". Error 5. |
| 16 | a French-run newspaper hoped the stone might be the key to hieroglyphs (card 7) | Wikipedia Rosetta Stone | confirmed | Courrier de l'Égypte: "The anonymous reporter expressed a hope that the stone might one day be the key to deciphering hieroglyphs" |
| 17 | Champollion announced his reading, Paris, 1822 (card 7, scene) | Wikipedia Rosetta Stone | weaker (wording) | source: "announced the transliteration of the Egyptian scripts in Paris in 1822". Error 6. |
| 18 | "not yet read" (hieroglyphs, Demotic); "could be read" (Greek) (stone scene) | Wikipedia Rosetta Stone | mismatch (timeline) | Egyptian reading began with the 1822 announcement. Greek: first complete translation 1803 (source) supports "could be read". Error 1. |
| 19 | 2910 "How children learn language"; 3202 "Spanish and the Romance languages" (outro) | catalog `2900.json`, `3200.json` | confirmed (titles) | "starts the tour of the world's language families" has no plan source. Row 3201-10. |
| 20 | 001 "Marks that stand for things" (builds-on) | catalog `000.json` | confirmed | blurb: "agreed-on marks that carry meaning" |

Primary-source attempts (for work/UNVERIFIED.md rows 3201-1 to 3201-7):
- Adolphs and Schmitt 2003: not readable. Crossref metadata only. Unresolved.
- Swain 1985, Swain and Lapkin 1995, Swain 1995 chapter, Krashen 1985: not readable here. Crossref confirms Swain and Lapkin 1995 exists. Search summaries only.
- Bongaerts et al. 1997: Crossref abstract read (see row 13).
- Immersion study: one WebSearch returned a summary of Swain 1985 that is not the text. Not verified.

## Wording

1. "input" and "output" are used before the page defines them: the guess reveal ("Input helps when ...") and card 9 ("more input"). "Comprehensible input" is only defined on card 10. Define them at first use, e.g. "the words you can follow (input)".
2. "Demotic" (card 7, and the scene) is undefined jargon. Say "Demotic, a later Egyptian script" or drop the name.
3. "Krashen" and "Swain" (cards 7 to 9) are names without a line about who they are. Say "the language researcher Stephen Krashen" once.
4. Guess `no` text: "It is no guarantee." After "hearing it all day is enough", "It" is unclear. Use "Hearing it all day is no guarantee."
5. Card 6 heading and text: "About 95 in 100" and "one study" are fine, but "the 3,000 most common words" is the source's "3000 most frequent word families". Keep "one study" and the hedge. (No change needed if Row 3201-2 is resolved.)

## Confirmed

- Hook: 20 tiles, 9 plain, 11 hatched; readout "9 of 20"; drawn plain and hatched counts from the same array (run of the page code at three sizes, p=1).
- Card 3: 9 / 20 = 0.45; 45 percent; text and scene agree.
- Grid: 95 filled, 5 hatched of 100; the 95 line; card 5 heading "About 95 in 100"; scene readouts.
- Try card: 95% of 20 = 19 known; 19 − count.
- Practice 1: 36/40 = 0.90, 90%, 5 points short. Practice 2: 51/60 = 0.85; 0.95 × 60 = 57; 57 − 51 = 6. Practice 3: 24/30 = 0.80; 0.95 × 30 = 28.5, so 29 (28/30 = 93.3%, short); 29 − 24 = 5.
- Stone: 196 BC; 3 versions; 1822; Paris; hieroglyphs, Demotic, Greek.
- Guess: options hear / follow / classes; right answer follow; tempting wrong answer hear; the reveal texts match the scene notes.
- Check file: `python tests.py answers 3201` gives 400 of 400 pass. The checks recompute the arithmetic in node and in Fraction; they do not check sources.
