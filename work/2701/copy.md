# 2701 copy edit (copy-editor)

Edited: `src/pages/2700/2701.js` (prose only). `2701.check.py`, the kit, the engine, catalog and other pages untouched.

## Changes by card

- **Remember:** last sentence rewritten to plain words ("It came from an agreement: ..."). "agreement" kept (checked).
- **00 Hook:** shorter sentences ("Stone steps climb to a hall...", "Some stop at the basin."). Question unchanged.
- **01 Three notes:** the notebook is now "three columns, one for each question"; grammar and repeated heading cut.
- **02 Guess:** why-box (WHYNO) trimmed ("the climb itself" and "on it" cut). Option labels and `ok` text unchanged (pinned by check).
- **03 Reveal:** first paragraph shortened to "Each voice answers its own question. Calling religion only opinion misses this." (it repeated the `ok` text). Ofsted sentence unchanged (pinned exactly by check).
- **04 Two voices:** "The people who keep the practice" became "A believer says why"; "A visitor" became "A scholar" (the outsider is the scholar everywhere else).
- **05 Tally:** body rewritten to avoid repeating its heading ("A count tells you how many, not what they mean. That is why the middle column is hatched.").
- **06 Parts:** shorter. "Ninian Smart did not start with one" cut (the "As it is described" sentence keeps the hedge). "This is our reading." added before the steps mapping, so the three-of-seven mapping is marked as ours. Eyebrow "A scheme of study" changed to "What to study" (real name no longer before the Names card).
- **07 Durkheim:** eyebrow changed from a repeat of the heading to "Durkheim". "which he took to mean" → "meaning".
- **08 Names:** eyebrow "Now the real names" → "Real names"; heading → "The words scholars use" (**this heading is longer**, see below). Body unchanged.
- **09 Breaks:** first paragraph tightened; in the Marx aside, "Laudanum ... then, and readers take ..." split into two sentences. Quote, dates, credit, hedges and "Smart also said" kept.
- **10 Try:** "Before you scroll:" removed (this is the last card). "group" → "town" to match the notebook column. "Often it is the middle one" kept (pinned), with its reason added.
- **Scene labels:** the insider label "a visitor sees" → "a scholar sees"; the reveal note "a visitor can describe it" → "a scholar".
- **Practice 3:** "group" → "town" in the question and the answer. Practice 1 and 2 unchanged.

Terms now used the same way: "town" (notebook column, card 01, card 04, Try, practice 3); "scholar" (outside account); "believer" (inside account); "climbers" (the crowd); "the basin / the steps / the hall" (picture).

## Cards that got longer

- **08 Names heading:** "The words scholars use" is 4 characters longer than "Now the real names" (heading only, not a phone card body). QA to re-check.
- No card body got longer. Phone cards 00, 03, 06 and 09 are shorter by a few words each. The Breaks card still overflows on a phone (QA item 2); the cut needed a new card, which I did not make (see questions).

## Questions for the author

1. **Ofsted sentence (card 03).** The check pins the sentence exactly, including "credibility" (uncommon; "believable" was the audit's suggestion) and "Its example is ...". I left it as it is. To change it, the check must change too.
2. **Guess `ok` text starts "Yes."** The check pins "Yes." and "neither has to decide whether the belief is true". "Yes." answers a question that is not yes or no. Change the check if you want "Right." Left as is.
3. **Header real name.** `PAGE.real` (and the catalog) is "The study of religion", but the Names card and the drawer call "The study of religion" the plain name and "religious studies" the real one. This is not an editable field for me. Choose: real = "Religious studies" (page and catalog), or keep and drop the drawer's plain/real split.
4. **"Smart set religious studies apart from theology" (card 08).** Not in the audit's source table. Please confirm against the Ninian Smart article before publishing. Left as is.
5. **Breaks card on phones.** The Marx note has to stay on this card (the check looks for it there), so the phone card is still long. A separate card would need the card list and check order to change.
6. **"Often it is the middle one" (Try).** Pinned by the check. It is still a generalisation with no source (UNVERIFIED 2701-8). Drop "Often" if the author wants no unsourced claim.
7. **Guess option labels.** "only opinion" and "nothing about it can be known" are pinned, so the tempting option cannot be shortened for phones. The guess card overflow on phones (QA item 1) is therefore a layout fix, not a copy fix.
8. **Marx translation credit and year (UNVERIFIED 2701-2)** and **Ofsted wording source (2701-1)** remain open as the audit left them. I did not change any hedge.

## Checks

- `python tools/factlock.py check 2701`: 2701: all locked facts unchanged.
- `python tests.py answers 2701`: 117 of 117 pass (one check failed after the first pass because a space was lost in an edit; fixed and rerun).
- `python build.py --check`: exit 0.
- Full build and full tests not run (per the brief).
