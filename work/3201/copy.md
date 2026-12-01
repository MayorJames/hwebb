# Copy edit: 3201 How to learn a language

Copy editor pass after the audit and QA fix passes. Only prose in `src/pages/3200/3201.js` changed. Hedges kept: "Krashen argues", "For English, one study", "may", "said to", "disputed", "is credited" (none present). The `.check.py` file, the engine, kits, catalog and docs are untouched.

## What changed

- **Intro:** "shows a number to aim for" became "gives a number to aim for" (same length).
- **Card 1 (A word is a deal):** "Every language is a set of agreements like this one" became "Every language is made of deals like this one". Shorter, and it uses the same word "deals" as the next sentence.
- **Card 3 (guess question):** the colon after "the language" became two sentences. Same words, same length. The reveal `no` text: "It is no guarantee" became "That is no guarantee" (shorter by one character).
- **Card 8 (Breaks):** "Does speaking help you find your gaps? It is disputed." became "Whether speaking helps you find your gaps is disputed." The question-then-answer shape is gone. The hedge stays.
- **Practice 1:** "A message has" became "A text has", to match practice 2, 3 and the Try card.
- **Outro:** the 3202 line no longer says it "starts the tour of the world's language families". The catalog does not support a tour (see questions). It now says what 3202 is and that it builds on this page: "3202 Spanish and the Romance languages builds on this page, and looks at the languages that grew from Latin." The 2910 nearby line is unchanged, except that the sentence now ends with a full stop.

No em dashes were present. No stock phrases, lists of three or exclamation marks were found in the prose. Locked strings in the check file (card wording, scene labels, practice steps, names rows, the guess options and reveals) were kept as they are.

## Cards that got longer

None of the 10 cards got longer. The outro is not a card and got longer (about 25 characters). The intro is the same length.

## Questions for the author

1. **3202 in the outro.** Catalog `src/catalog/3200.json` says 3202 builds on 3201, and its blurb is "Latin's daughters: Spanish, French, Italian, Portuguese and more." No plan in the docs says the family is a "tour of the world's language families". The outro now says what 3202 is. If a tour is planned, please say so in the catalog or the plan and I can restore a "first stop" line.
2. **casa means house is unsourced.** The Remember card and card 1 state it as fact. `PAGE.sources` has no dictionary entry for it (audit row 3201-8). The rule needs a source. Add a dictionary source, or present casa as a teaching example. The check asserts the exact sentence "casa means house to a Spanish reader", so the check would need to change too.
3. **Card 1 repeats the Remember explanation.** "People agreed it" and "learning its deals" say what the Remember card's answer already said. The check asserts both phrases on card 1, so I could not cut them. If you want card 1 to add something new, change the check and the card together.
4. **Unhedged Krashen label on the watch sheet.** The label "Krashen: the filled words are the ones you learn from" has no "argues", and the card does. The check asserts the exact label. Suggest "Krashen argues: ..." once the check is updated.
5. **Unhedged reveal on the classes option.** The sheet note "The plain words still teach you." is a claim with no "argues" or "can". The check asserts this exact note. Suggest "can still teach you" with the check updated.
6. **Try sheet label.** "19 − your count = words to learn" is locked by the check. The card says "how many more known words you would need". Suggest "more known words needed" with the check updated.
7. **Two verbs for the same tiles.** The hook, watch and breaks cards use "follow" for a plain tile. The count, Try and practice use "know". The names card splits these into comprehensible input and vocabulary coverage. This is a possible mismatch in the concept, not only wording. Decide whether the count card should say "the words you can follow" or keep "know" and say why.
8. **Card 6 (history) has no bridge** from the number card. It opens on the decree. A one-line link would help, but the heading and body are checked, so the author should say if they want it.
9. **Guess option labels** are kept as they are. Audit item 10 (a sharper right answer) is still a design call and was not changed.

## Factlock

`python tools/factlock.py check 3201`: **3201: all locked facts unchanged** (exit 0).

## Checks run

- `python build.py --check`: passes.
- `python tests.py answers 3201`: 490 of 490 pass.
- Full build and full tests were not run, as asked.
