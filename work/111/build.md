# 111 Prices and interest: build

Built 2026-11-28 from `work/111/research.md` with the conductor's decisions: keep the three guess options (including $2,000); word the misconception as "studies find a tendency" and leave out the 59% figure; label the 5% and 3% rates as illustrations.

## Files written
- `src/pages/100/111.js`
- `src/pages/100/111.check.py`
- `work/111/assets.md`, `work/111/build.md`

## Results
- `python build.py --check`: no errors, no warnings for 111 ("59 families, 757 nodes").
- `python tests.py answers 111`: 132 of 132 pass.
- Not run (as instructed): shots, web, pages, split, scale, the full build.

## For `tests.py shots`
- Guess card index: **1** (cards are 0-indexed; card 0 is the hook). Right option is `1629`.
- Wrong value to lock: **`1500`** (the $50-a-year answer). Command: `python tests.py shots 111 --lock '{"1":"1500"}'`.
- The reveal scene (card 2) also shows a red note for a wrong guess: `1500` gives "Your $1,500: the same $50 every year."; `2000` gives "Doubling takes 14.2 years, so 10 is too soon."

## How the numbers are kept honest
- One source: every figure comes from the constants and exact-fraction helpers at the top of the page (BigInt fractions, rounded half-up to cents only when shown). The scenes, readouts, aria labels, cards, guess texts and practice answers all use them. Half-cent ties (1157.625, 842.375) show as $1,157.63 and $842.38.
- One setup: the box is $1,000 at 5%, year-end, in every card; the loan is $1,000 at the same 5% with $100 a year; prices rise 3%. Cards were reread in order.
- The check file simulates the box, loan and prices year by year with `Fraction`, rounds with `Decimal` half-up, then runs the page's own code in node (needs `node` on the path) and compares every number token in every card, the practice text, every readout cell, the drawn text of every scene at laptop and phone width, and the aria labels. It also tests properties on the model (compound beats the flat way and the gap keeps growing; doubling at 14.2 years, first whole year over $2,000 is 15; $50 a year doubles at 20; up-then-down always ends lower).
- Mutation tests (13 changes, restored afterwards) were all caught: rate 5 to 6, floor rounding, a readout using year 9, a card-only typo ($1,550), a wrong-direction inflation, a hedge removed, a scene-only typo, tax order, loan order, doubling formula, wrong tempting option, swing net, and a "59%" added.

## Departures from the research note
- **History card (8)** carries Babylon (hedged "may be") and the rule of 72 only, to stay near six lines on a phone. Pegolotti (about 1340) and Bernoulli (1683, "is credited with introducing the number e") are in the history scene's timeline. The Roman-law usury line was dropped (it was optional).
- **No Chen and Rao 59%**, and no unsourced frequency claim: the Try card calls adding 20% + 10% "the tempting slip" and nothing more. The only misconception claim is "Studies find a tendency to guess too low here" on card 2, backed by the Wikipedia Exponential growth page. Stango and Zinman is not cited (unconfirmed).
- **"Not 20" on the years card**: the research wording was ambiguous. The card says the box doubles in about 14.2 years and adding $50 a year takes 20 years (both computed).
- **Inflation card**: gives 1.05 ÷ 1.03 = 1.0194 and "a little under 2%"; it does not print "5% − 3%".
- **Rate of 72** is defined on the history card before the practice answer uses it. In the page it is given as "divide 72 by the rate".
- **Exponent**: 111 builds on 104 and 106 only, so the Names card defines 1.05^10 as 10 copies of 1.05 multiplied together.
- **Illustration labels**: 5% is labelled as made up in the hook scene caption, the Breaks card, and card 7 ("made up, like the 5%"); the 3% in card 7, the inflation scene caption and the Breaks card.
- **Scenes**: no `MK.seller`, till or turned-over box (see assets.md); notes and chips carry the "times" strip. The loan scene uses bars only.
- **Names card** says interest is added once a year in the Breaks card ("real accounts may add interest more often"), not on the Names card, to keep the Names card short.
- The research plan's table of "ten year-ends" is shown as ten bars with the amount reading up each bar, against the dashed $50-a-year line.

## Unsure
- **Layout was not looked at.** I did not run the shots tests, and my own attempt to screenshot was blocked, so there is no visual check. I ran a bounds-and-overlap lint on the text of every scene at 340x270 and 650x520 (clean), but shapes against text, the rotated bar labels and the phone line counts are unverified. The QA step should look hardest at: `jar/reveal` and `debt/loan` (rotated labels in the bars at phone width), `debt/inflation` (three panels stacked in a short phone sheet), `hist/history` (four rows plus a three-line row on a short phone), and `tags/mult`.
- **Phone card length.** Card text runs 131 to 283 characters; cards 7 (263), 9 (264) and 10 (283, with a formula line) may run seven lines on a 390 px phone, not six. Easy to trim in a fix round if QA shows scrolling in the card.
- The check file depends on `node` to run the page code. If a machine lacks it the check fails on purpose rather than skip.
- Kit candidates for the theme-designer (not edited): the savings box (`box`), the bell, the year-bar row (`yearBars`) and a till. 3301 and 3401 would reuse the first and last.
