# Build notes: 3201 How to learn a language

## Files written
- `src/pages/3200/3201.js` (page: three sheets `window`, `tiles`, `stone`; ten cards)
- `src/pages/3200/3201.check.py` (400 checks)
- `work/3201/assets.md` (rewritten), `work/3201/build.md` (this file)
- `work/UNVERIFIED.md`: appended rows 3201-6 and 3201-7 (new). Rows 3201-1 to 3201-5 untouched; the 95 percent line is still row 3201-2.

## Results
- `python build.py --check`: no errors (59 families, 757 nodes; 62 built).
- `python tests.py answers 3201`: 400 of 400 pass. I also broke the page five ways to see the checks fail (8 plain tiles, line 90, practice 3 known 25, floor instead of ceil, decree 197): they failed 41, 29, 2, 1 and 9 checks.
- Not run (as asked): full build, web, pages, split, scale, shots. I did preview all ten cards in my own scratch HTML (scratchpad, not the shared outputs) at 1280x800 and 390x844, both sheets, no script errors, no sideways scroll.

## Guess lock for `tests.py shots`
Guess card index 3, wrong value `hear`: `python tests.py shots 3201 --lock '{"3":"hear"}'`.

## Departures from the research note
1. **Card 1 heading** "Words through the glass" (note: "A sign you half read"). The scene has a clerk and a bubble, no sign, so the note's heading did not match.
2. **Card 6 heading** "One decree, three scripts" (note: "Two texts, one decree"). The source says three versions.
3. **Card 7 (Try)** says "exactly 20 words" (note: "about twenty"), so that the aim, 95 percent of 20 = 19 known words, is exact.
4. **Guess "why" texts.** The engine has one `ok` and one `no` string, not one per option. `no` is generic ("You learn from the parts you can follow; the rest goes past you. Some people may think hearing it all day is enough. It is no guarantee. Classes can help too: a balance is needed."). The per-option lines (hear / classes / follow) are short notes drawn in the scene after you lock. I dropped "it teaches little" from the note's hear text (not in a source).
5. **Card 2 sign.** As told: *casa* and *house* are plain SVG text on the sign (the kit's neutral bars on row one are covered with a sheet-coloured rect; the dashed slot holds *house*), with "Spanish" and "English" beside. This relies on the kit's current sign geometry (bars at 0.27 h, slot 0.6 to 0.86 h). If the kit sign changes, card 2 needs a look.
6. **Card 9 (Breaks)** is shorter than the note so it fits a phone: the line "That debate has its own branch" is dropped (the Inside this theme list names the branch), and "Pronunciation is where starting young helps most" became "Starting young is said to help most with sounds" (hedged, source's own word is "exception"). Krashen "argues more input is the more reasonable plan" (source: "more reasonable strategy"); Swain "says speaking may help".
7. **Card 6 (history)** drops "It took longer still before scholars could read them" (kept: "announced his reading", not "solved"). The scene labels the two Egyptian bands "not yet read" and the Greek band "could be read": from the source ("first complete translation of the Greek text published in 1803", the newspaper's hope of "deciphering hieroglyphs"). I did not claim the Greek did the work.
8. **Card 5 (number)** says "the 3,000 most common words, each with its close forms", not "word families", because the real name *word family* comes on the names card (note section 10). The scene says "3,000 common words, with close forms". Hedge kept: "For English, one study".
9. **Card 3 text** shows the division: "Divide 9 by 20 and you get 0.45".
10. No flash-card ring: no card needs it.

## Engine / kit issue for the conductor (not mine to fix)
Every sheet is its own `<svg>` in one document, and a kit's `HATCH` pattern has a fixed id (`phhatch`, also `arhatch`, `mshatch` ...). `url(#phhatch)` resolves to the first sheet's copy, and that sheet is `visibility:hidden` when another sheet shows, so hatched shapes on the second and third sheets drew as empty outlines (I saw it in my preview). My page works around it: a wrapper at the end of `3201.js` renames `phhatch` to `phhatch-<scene>` in each scene's SVG, and the check asserts it. Other pages with hatching on a non-first sheet (for example 4201's `wall` and `table`, 811 on its `laws` sheet if it hatches) may show the same fault; worth a look. A real fix is in the engine (unique ids per sheet) or the kits.

## Checks I did on the sources (re-opened 2026-11-29 with `tools/fetch.py`)
- Rosetta Stone (Wikipedia): "three versions of a decree issued in 196 BC", top and middle Egyptian (hieroglyphic, Demotic), bottom Ancient Greek; the newspaper "anonymous reporter expressed a hope that the stone might one day be the key to deciphering hieroglyphs"; "Champollion announced the transliteration of the Egyptian scripts in Paris in 1822; it took longer still..." All matched.
- Vocabulary size (Wikipedia): "The knowledge of the 3000 most frequent English word families ... provides 95% vocabulary coverage of spoken discourse." Matched. The 2003 paper behind it is not opened (row 3201-2).
- Input hypothesis (Wikipedia): "just any input is not sufficient; the input received must be comprehensible" matched (the fetch tool cuts lines at 400 characters, so I read the page with curl). Same page: a note that comprehensible input is necessary but "not sufficient" (Butzkamm and Caldwell), and critics. Row 3201-6.
- Misconceptions list (Wikipedia): "Merely being immersed ... is no guarantee of receiving comprehensible input"; grammar "A balance ... is necessary"; "The only exception to this rule is in pronunciation". Matched. Row 3201-7.
- Comprehensible output (Wikipedia): Swain "may be able to modify their output"; Krashen "output is rare". Matched. Row 3201-3.
- All secondary. No primary paper was opened.

## Unsure
- Phone card text: cards 0, 4, 5, 6 and 8 run to seven or eight lines on a 390x844 phone and fit; on shorter phones they scroll inside the card (the card has overflow:auto), as on existing pages.
- The guess `no` text is hedged but generic; the per-option notes in the scene are the only per-choice feedback.
- Tile scenes leave empty space below on a tall laptop sheet (content is centred, sizes fixed by width).
- The `phrasebook` label sits on the counter front; readable in both sheets but small.
- Whether the user wants the English 95 percent line on a general-language tour is still their call (note, open question 4; row 3201-2).

## Fix pass (round 1)
Applied `work/3201/audit.md` and `work/3201/qa.md`. Files: `src/pages/3200/3201.js`, `src/pages/3200/3201.check.py`. `python build.py --check`: no errors. `python tests.py answers 3201`: 490 of 490 pass. Not run: full build, web/pages/split/scale/shots, and no screenshot of the card 03 fit (see below).

### Errors fixed
1. **Stone "not yet read".** The Egyptian bands now read "unread before 1822" (a dated state, built from `CHAMP`); the aria label says "unread before 1822". The decree caption and card say "issued" (not "cut"), in the label too.
2. **Krashen hedge.** Intro: "Krashen argues that what counts is...". Watch card text: "Krashen argues that the filled words are the ones you can learn from, and the hatched ones go past. Critics say this gives input too much weight." (the dispute is named once here). Scene caption: "Krashen: the filled words are the ones you learn from". Guess `ok`: "Right. Krashen argues that input helps when you can follow it: just any input is not sufficient." Card 8 (Breaks) already had "Krashen argues" and is unchanged. The check allows Krashen on cards 4, 6, 8, 9 only.
3. **Unsourced.** Guess `no`: "Classes can help too" replaced by "Grammar study helps too, but a balance is needed" (source: misconceptions list, grammar section). *casa* means *house* is kept as plain vocabulary and marked as a given teaching example, not a sourced claim (comment at the top of `3201.js`; this note). It is not in `PAGE.sources`. The user may add a dictionary entry when one can be read; `work/UNVERIFIED.md` was not touched. "Cut" became "issued" for the 196 BC decree.

### QA fixes
- **Guess card 03 fit.** One short paragraph instead of two ("A year in a town where everyone speaks the language: you hear it all day and take no classes. What is most likely true after that?"). Option labels are one line each (about 40 characters). Reveals are shorter: `ok` 98 characters, `no` 131. The check asserts these lengths. I could not render the page to see the result (a build to a scratch file was refused), so the fit is estimated, not seen. The QA re-check must look at card 03 locked at 1280x800 and 390x844. QA measured about 156 px of overflow on the laptop; I removed about 3 lines of question, 3 lines of options and 2 to 3 lines of reveal.
- **Card 06 and 07 captions** now complete by p 0.75 (stone: `fade(p, .6, .15)`; Try: the "19 − your count" line the same). The check samples p 0.8 and asserts full opacity.
- **Card 01 "means"** now sits 12 px to the right of the dashed leader at its own height (computed from the leader's ends); the check parses the leader and the word to assert it.
- **Card 04 sub-caption** is `--ink` instead of `--quiet`. **Spanish / English** labels are 12 px phone, 14 px laptop, `--ink`.

### Audit improve items also applied
- 7: "That share is how much of this bubble you can follow."
- 8: the mechanism "from the words around them or from what you see" is dropped (no source).
- Check weak spots from the audit: the stone check now asserts the dated wording; label numbers updated.

### Left alone, with reasons
- **Audit 6** "announced his reading" stays (plain-words rendering of the source's "transliteration"). The card still does not say "solved"; the user may prefer "announced his work on".
- **Audit 9** outro line on 3202: not confirmed against a plan; the conductor should check.
- **Audit 10** (sharper guess question): a design call, not changed.
- The 95 percent line stays hedged ("For English, one study"), the 2003 paper is still marked "was not read" (row 3201-2).
- QA: the "sheet 3201A" stamp touching the tile block on the phone, the last-line padding on cards 00 and 05 to 09, the "phrasebook" label size and the readout wraps are not changed (engine or layout padding, or optional).
- The audit's extra check ideas (outro codes, "filled so far: 6", hook green counts at p 0.6/0.7/0.8, line 20 self-compare) were not added; `grid_plain = line` is still a self-compare, with the real drawn-count check at the grid test.
- Engine/kit issue (shared hatch id) is unchanged; the page's workaround holds.
