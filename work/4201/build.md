# 4201 What happened, and how do we know: build

Built 2026-11-29 from `work/4201/research.md` and the new `archive` kit (`AR`).

## Files written
- `src/pages/4200/4201.js` (4 scenes `box`, `wall`, `table`, `shelf`; 11 cards; 3 practice; sources; outro)
- `src/pages/4200/4201.check.py`
- `work/4201/assets.md`, `work/4201/build.md`; four rows (4201-7 to 4201-10) added to `work/UNVERIFIED.md`

## Results
- `python build.py --check`: no errors ("59 families, 757 nodes").
- `python tests.py answers 4201`: 124 of 124 pass.
- 17 mutations of the page (dates, ages, rates of copying, a card number, a readout, a scene label, a hedge removed, a wrong-guess note) were each caught by the check file; the page was restored after each.
- Not run, as instructed: the full build, web, pages, split, scale, shots.
- I looked at every scene at 340 x 270, 390 x 420 and 650 x 520 in a scratch HTML page outside the repo (blueprint sheet only; paper sheet and the real phone layout not seen).

## For `tests.py shots`
- Guess card index: **1** (0-indexed; card 0 is the hook). Right option `check`.
- Wrong value to lock: **`letter`** (the tempting 3 m answer). `python tests.py shots 4201 --lock '{"1":"letter"}'`. The reveal scene (card 2) also writes a note on the wall for a wrong guess: `letter` gives "Your 3 m: one letter is one witness."; `memoir` gives "Your 6 m: more detail is not more proof."

## How the numbers are kept honest
- One source: constants at the top of the page (flood: 3 m, 2 days, 6 m, 30 years, 4 days, 60 years; Vesuvius: 79, 17, 25, 1508, 2018; calendar: the calends is "October counting" day 32, so day 16 is 32 - 15 = 17; Thucydides 431, 411, 404; Ranke 1824, 1825). Derived: 104, 1,404 (shown as "about 1,400"), 510, 27, 7, 17 October. Cards, scenes, readouts, aria labels, guess texts and practice answers all use them.
- One setup: the same made-up flood in every card (letter day 2 at 3 m, newspaper day 4 at 3 m, memoir 30 years at 6 m, toll book same week, town history 60 years). Cards reread in order.
- The check file runs the page in node and compares every number token in every card, the practice text, every readout cell, the drawn text of every scene at phone and laptop width, and the aria labels. It re-derives dates with `datetime` (walking back from 1 November to day 16) and tests model properties: a copying newspaper leaves one witness, not two; the toll book is the closest record.

## Departures from the research note
- **Card 2 tag** is "What to ask" (the note repeated the heading as the tag).
- **Calends** is defined as "the first day of a Roman month" (the note's name table said "the day before the first", which is wrong; Wikipedia says "calends (first) of November"). Counting the calends as day 1 gives 17 October, as on the page.
- **(a) and (b)** on the wall: (a) is the letter (3 m, solid), (b) the memoir (6 m, dashed), in the order of the guess options.
- **Newspaper** drawn with the kit's `AR.page` rather than as a one-off.
- **Thucydides "20 years in"** dropped; the card and scene say the account stops in 411 BCE and the last 7 years (411 - 404) are left out. Wikipedia says "final seven years". The war is 27 years (431 to 404 BCE, opened on the Peloponnesian War page; added to sources).
- **Vesuvius card** adds what the opened article says: the 24 August date "typically" appeared "until about 2018", the 1508 print came after hand-copying, and the 2018 writing "has been suggested as the most likely date" but "is still debated". It does not name the 2022 studies, or give a verdict. The minority-for-autumn line is not on the page (space). "Italian archaeologists" and "charcoal writing on a wall" are from the article; the page does not say Pompeii.
- **Wineburg** appears once, in card 2, as "In one small study, students judged old documents with confidence, while historians asked why each was written." No count or "most". The source list says it is known only from summaries, not read in full (4201-1).
- **Ranke**: "launched his career with a book" (Wikipedia's wording), not "first book".
- **"about 1,400 years"** is shown wherever the gap appears; the exact 1,404 is on the Practice 1 line, with the rounding.
- **Breaks card** softens Marwick's "usually fragmentary, ambiguous, very difficult" to "often torn, unclear and hard to read".
- **Readouts** use short values (e.g. "criticism", "2nd record") so they fit phone cells; the full names are drawn in the scene.
- No Pliny quotation; the Pliny claims are Wikipedia's.

## Unsure
- Phone layout (the real card plus sheet at 390 px) has not been seen. Check `shelf/pliny` (strip, two brackets, volume, plaster and a bottom line in a short sheet), `shelf/thucydides` (three strip labels over rows), `table/corroborate` (the tracing sheet over the newspaper) and `wall/reveal` (three question rows between the 6 m and 3 m labels).
- Card text lengths: cards 2, 5 and 10 are about six to nine lines on a phone; trim in a fix round if the card scrolls.
- On `AR.page` at small sizes the date ("day 4") touches the headline bar. The kit's drawing, not edited.
- "Which of the toll book or the town history is the closest record" is a made-up scenario; the toll book's wording ("over the mill step") is made up too.
- The Wineburg line and the Primary source cautions rest on weak sources (4201-1, 4201-9); the debate lines on the Vesuvius date (4201-4, 4201-10).

## Fix pass (round 1, QA items 2 to 9)

Results: `python build.py --check` no errors; `python tests.py answers 4201` 132 of 132 pass (was 124; new checks added). Mutations: putting back the old back-caption fade (`q2 = fl`) fails 2 checks; putting back the old (a)/(b) fade start (.75) fails 2 checks. Full build, web, shots not run (as instructed).

Changed (page `src/pages/4200/4201.js`, check `4201.check.py`):
- **Item 2, card 01 feedback.** Right answer: "Yes. One letter is one witness, however close. A second record that did not copy it makes the claim stronger." Wrong answer: "Not quite. One record is one witness. A writer may have a reason to bend it, and an eyewitness may misremember. More detail is not more proof." (about 60 words down to 25). Dropped the "3 m" from the wrong text (no number now). Same claims as before, nothing added; check asserts the key phrases and lengths (wrong under 160 characters, right under 130).
- **Item 3, card 01 lead and option 3.** Lead is now one paragraph ("Two records of one flood disagree. ... Which goes in the history book?"); option 3 is "Neither alone. Find a second record." The independence point stays in the right-answer feedback and in card 04. Numbers still 2, 3, 3, 30, 6 in that order; "m" is still defined as metres.
- **Item 4, card 00.** The front quote is gone by a quarter of the flip; the back caption waits for the last quarter. Check samples p from .6 to 1 and asserts the two are never both above .1 opacity (at both widths).
- **Item 5, card 04.** (a) and (b) lines now fade in from p .6 to .8 (was .75 to .95). Check asserts values at .6, .7, .8.
- **Item 6.** Card 04 on phone: text is `a made-up flood: day 2 is 2 days after it` (no quotes) and sits at 12% of the height (was 7%). Card 06 on phone: "he wanted to know "the exact truth"" at 14% (was 8%). Laptop unchanged. Checks assert the lower position on phone and the text in each width.
- **Items 7 and 8, readouts.** Card 05 "Copying" / "1,400 yrs"; card 02 "Letter by" / "1 person", "Written after" / "2 days", "A reason?" / "not known", "Next" / "record 2" (also changed on card 01's readout so the wall reads the same on both cards); card 04 label "Agree on"; card 07 "Sources" / "many".

Left alone:
- **Item 1** (hatching), as instructed; no ids touched. The kit/engine fix is the conductor's.
- **Item 9** (phone text clipped at the card edge on cards 02 to 10). Only card 01 was trimmed. The other cards need the engine's scroll cue or a copy-edit trim; every sentence there is tied to a source-backed claim and a check phrase, so I did not cut them in this pass. Card 05 (Vesuvius) is the longest.
- **Items 10 and 11** (not in the task): the wall on card 01 is still finished at about p .7; header theme wrap is the engine's.
- Not seen in a browser by me (no shots run); the laptop fit of the shortened feedback and the phone fit of card 01 should be confirmed by the QA re-check.
