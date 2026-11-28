# Build notes: 008 How big, how long, how heavy

## Files written

- `/home/user/src/pages/000/008.js` (the page: 3 sheets, 14 cards)
- `/home/user/src/pages/000/008.check.py` (184 checks)
- `/home/user/work/008/assets.md`, `/home/user/work/008/build.md`

No kit, engine, catalog, doc or test file was touched. Nothing was published and `build.py` was not run without `--check`.

## Results

- `python build.py --check`: no errors (`catalog: 59 families, 757 nodes, 58 built (45 page files)`).
- `python tests.py answers 008`: 184 of 184 pass.
- I did not run the web, pages, split, scale or shots tests. To look at the cards I stitched the real CSS, engine, Harbor kit and page into one html file in my scratchpad (outside the repo) and screenshotted every card at 1280x800 and 390x844 with Playwright. No script errors, no sideways scroll. Contact sheets were read by eye; fallback fonts were used (Google Fonts are blocked), the same as in the tests.

## For `tests.py shots`

- Guess card index: **2** (0-based, the third card, "A longer step").
- Wrong value to lock: **"36"** (the tempting one). `python tests.py shots 008 --lock '{"2":"36"}'`. The note under the reveal then reads "36 of the mate's steps would reach 27 m. The pier is 12 m." (phone: two lines, "36 of his steps ..."). Locking "24" shows the 18 m note instead.

## How the checks work

`008.check.py` runs the page in node (engine DOM calls stubbed; falls back to the node driver Playwright ships if `node` is not on the path) and reads back the strings the learner sees: card text, readout cells, scene text, aria labels, and a few drawings. It renders every scene at 5 sizes x 6 progress points x the guess values (600 renders) and fails on any error, NaN or undefined. Every expected string is built from a recomputed value (pacing a pier, laying rods, a prefix table in Fractions, a tiny unit algebra for the fuel division, datetime for the clock, rounding to marks over 5,000 lengths, the Gimli chain from the 7,682 L aboard). Drawings are checked too: the clock's hour and minute hands are read from the drawn lines at 9:40 and 12:10, and the page must draw 24 and 16 step cells, 12 rods, 8 knots and 24 footprints. A scanner finds every `A x B = C` and `A / B = C` printed anywhere (card, scene, practice) and tests it to the digits shown (more than 40 found). I mutation-tested the file: 16 deliberately wrong copies of the page (wrong step, foot, km/h, start time, loaded fuel, rounding, minute hand, rod count, guess answer, litre, knots drawn, half mark, wall posts and others) were all caught.

## Departures from the research note

1. **14 cards, not 12.** A phone card holds about 7 lines (roughly 245 characters of body text; measured at 390x844 with the real CSS), and the planned cards were two to four times that. I split research card 5 into "Whose foot?" (the rood) and "One metre for all" (1791, 1983, 2019), and research card 10 into "Let the units check you" (the tug) and "A real mix-up" (Gimli). The guess is still the third card. The units sheet has 5 steps (agree, defs, metric, convert, speed) and the check sheet has 5 (try, fuel, gimli, fuzz, names).
2. **Detail moved from card text to the sheets** to fit the phone: "through Paris", 1983 and 2019 wording, the 1,852 m nautical mile, 14.8 km/h, the 47 ft 3 in knot spacing, the 28 s glass and the 1/129 coincidence (speed scene); the pound conversion, "less than half" and "reports differ on who made the error" (gimli scene); the Sumer and Babylon line (clock scene); "the last rod never fits exactly" (fuzz scene); NIST's uncertainty policy (names scene). The sheet text carries the same hedges as the plan.
3. **Dropped for room:** "time is the odd one out" (card 6 of the plan), the "tidy 12 m pier was for the drawing" sentence (the scene still says the rope length is made up), the "no one knows for certain why 60" clause, the optional Mars Climate Orbiter line, and the 4,917 L figure (as the plan said). Temperature is left out of Breaks, as asked.
4. **Digits where the plan had words:** heading "24 what?" and "1.5 times as long", so the page has one source for each number.
5. **"neighboring"** in the Remember question (the plan's catalog form had "neighbouring"), to match harbor.
6. **Practice 2 ("finish it")** shows its steps inside the question, with the blank at the end, because the engine gives that card one question and one hidden answer.
7. **New "defs" sheet step** (Earth quarter-arc, light ray, kilogram cylinder icons) that the plan's scene list did not have; all one-offs.
8. **Plain-words glosses added by me, not in the research note:** "(sea miles)" after "nautical miles" in card 9. The auditor may want to confirm or cut it.
9. "the shaded half" of the rod is used instead of "coloured" (the project mixes colour and color).

## Unsure / for the auditor and copy editor

- Every source in `PAGE.sources` was read only as a search summary by the researcher (Wikipedia and NASA hosts were unreachable then). The 1983 line ("the speed of light fixes the metre (since 1983)") rests on one Physics World summary; the BIPM history-of-the-metre link is in the sources but was not summarised. If the auditor cannot confirm it, drop "(since 1983)" from card 6 and the 1983 row of the defs scene, and the check line that tests them. The Gimli 22,300 lb = 10,100 kg line rests on the Wikipedia summaries; the check cross-checks it from the 7,682 L aboard (gives about 10,117 kg).
- Terms used on a card before the sheet or a later card glosses them: "kilogram" (card 6, glossed in card 7), "pounds" (card 12, glossed on its sheet: a pound is about 0.45 kg), "tug". They are everyday words, so I left them; say if you want a gloss in the card text (there is no spare room on a phone).
- Phone fit (390x844): every card body fits except the last, which is 2 px over (one paragraph of 8 lines). The unlocked guess card fits its tall layout at 844 px high; on a shorter phone it will scroll inside the card, as 007's does.
- Scene wrap widths assume the real handwriting font (Architects Daughter), which is wider than the fallback serif, so lines look short when fonts are blocked.
- The check needs `node` or the Playwright node driver. If neither exists, `answers 008` reports one failure instead of passing silently.
- `PAGE.sources` also lists Cornell, CBC and Britannica knot pages (claims they support: "left feet", the Gimli date, the 28 s glass).
- Kit candidates for a later Harbor kit pass (not blocking): `rod()`, `ruler()`, the clock face, `glass()`.

## Fix round 1

(none: the conductor asked for the audit and QA fixes to be recorded as round 2, below)

## Fix round 2

Files touched: `src/pages/000/008.js`, `src/pages/000/008.check.py`, this file. Nothing else.

Results: `python build.py --check` reports no errors (`catalog: 59 families, 757 nodes, 58 built`). `python tests.py answers 008`: 221 of 221 pass (was 184). Guess card index and lock are unchanged: card 2, wrong value "36" (`python tests.py shots 008 --lock '{"2":"36"}'`). I did not run `shots`, `pages`, `web`, `split` or `scale`, because `learning-web.html` is stale until the conductor builds. I looked at every card instead in a stitched copy of the real CSS, engine, Harbor kit and page (scratchpad, outside the repo) at 390x781 (the size of the app's iframe, not 844) and 1280x800, with fallback fonts, locked "36" on card 2. At 390 px every card body is six lines or fewer, no readout cell wraps, nothing is clipped or scrolls, and the locked reveal on card 2 fits (last line 21 px inside the box) for "36" and "16". No script errors, no sideways scroll at either size.

### Errors (audit and QA)

| Finding | Fix | Check that now catches it |
| --- | --- | --- |
| Audit 1: phone note "36 of his steps would reach 27 m" | The phone note now splits as "36 of the mate's steps" / "would reach 27 m. The pier is 12 m." Also the guess `ok` text no longer says "His step" (it said it about the mate), the guess scene says "one mate's step = 1.5 dockhand steps", and the readout says "1.5 times" (no "his" is left that can mean the mate) | For both wrong locks at both widths: the joined scene text contains "N of the mate's steps would reach M m" and never "of his steps" (I mutation-tested by putting the old phone string back: 4 failures). Also the guess card and feedback may not contain "his", "he" or "times fewer", and a model line says 36 of the dockhand's steps reach 18 m, so "his" would be false |
| Audit 2: "It took on about 10,100 kg of the 22,300 kg" | Card: "It ended up with about 10,100 kg aboard, not the 22,300 kg it needed". Scene: "aboard: about 10,100 kg". Readout: "Aboard". Aria label: "had only about 10,100 kg aboard" | The Gimli chain now computes what was added (4,917 L x 0.803 = about 3,948 kg) and requires it to differ from the 10,100 kg total by over 6,000 kg; the card, scene, readout and aria label may not contain "took on", "take on", "loaded", "added" or "put on", and must say "aboard" (mutation test with the old wording: caught) |
| QA 1: reveal clipped on card 2 | Notes cut to two lines: `ok` "Yes, 16. A longer step means fewer steps: 24 ÷ 1.5 = 16." and `no` "Not quite. It's 16: a longer step means fewer steps. 24 ÷ 1.5 = 16." The question is two lines too ("Same pier. A mate's step is 1.5 times the dockhand's: how many mate steps?"). Measured: fits with "36" and with "16" | Texts compared exactly. Layout is measured by hand (see above), not in the check |
| QA 2: card 13 is 8 lines | Two short paragraphs, six lines (below) | The card-length guard (245 characters, from measured 6-line cards) |
| QA 3: "Mate 16 × 0.75 m" and "fewer copies" wrap | "Mate 16×0.75 m", "Dockhand 24×0.5 m", last cell "fewer" | Every readout cell over every size and progress: label 12 characters or fewer, value 10 or fewer |

### Improve items

- Audit 3 (litre of water against litre of fuel): card 11 now reads "A tug needs 2,000 kg of fuel at 0.8 kg per litre (made up)"; the scene line reads "a litre of this fuel weighs 0.8 kg, less than 1 kg"; readout label "Fuel litre". Checked by string.
- Audit 4 (the "so" after "many children"): sentence replaced by "A longer step feels like it should give a bigger number, so 36 is a fair guess." It claims nothing about children. The NAP source is gone (below). A check forbids "children", "most" and "common" in that card.
- Audit 5 ("Last object"): readout is now "Once metal | kilogram"; the 2019 row reads "the kilogram, once set by a metal cylinder, now set by a constant of nature". A check forbids "last" in the scene.
- Audit 6: the 1983 row now says "how far light goes in empty space in 1/299,792,458 of a second" (NIST's words: "empty space, or vacuum"; Physics World and Wikipedia say "in vacuum"). Checked by string.
- Audit 7: "(sea miles)" cut from card 9 (no source uses it); a check forbids it anywhere on the page. The speed readout label is now "Nautical | 12 miles" (it wrapped).
- Audit 8 (ship sailing stern first): fixed in the page, not the kit. The ship is mirrored with a local `scale(-1 1)` group, so the bridge is aft on the left, the bow points right, and the log line is paid out from the stern. A check reads the drawing: the log line starts at the hull's left end, trails left, and the bridge box sits in the left half of the mirrored hull (the unmirrored page fails it). The kit has no heading convention; a theme-designer may want one.
- Audit wording 1-5: "a length called a rood" (card 5; "rood" and "rod" kept apart, checked); "the kilogram (mass, since 2019)" so the word is glossed before card 7; practice 3 says "the posts trap again"; "times fewer" gone; names row and drawer say "the thing you count copies of", and NIST is glossed as "the US standards institute" with uncertainty glossed as "how far off it may be".
- QA 4: readout values and labels shortened: "one rod", "Nautical | 12 miles", "Pound/litre", "Kg/litre", "For you?", "the units".
- QA 5: every phone body is now six lines or fewer. Cuts: card 0 loses "A count needs the thing it counts" (the unit sentence stays, it is where "unit" is first defined); card 1 first paragraph shortened; card 4 loses "heel to toe" in the text (the scene still says it); card 6 loses the kilometre sentence (the scene's last line says "1 km = 1,000 m" and the readout shows it); card 7 loses "The same"; card 8 "Some units are two units" became "A speed is distance per time"; card 9 loses the "Teaching guides" sentence; card 10 loses the 1,600 (the scene shows it); card 11 loses the 1.77 and 0.803 (scene and readout show them); card 13 names six terms and leaves "metric system" and "SI" to the sheet and the names drawer.
- QA 6: the hourglass hangs lower (it sat on the "12 nautical miles" bracket line).
- QA 7: the hook scene names both figures under the deck ("dockhand" follows the walker, "harbor master" at the far end, on two rows). The bar across a head is the dockhand's cap in `HB.dockhand`, a kit drawing I left alone.
- QA 8: each dashed leader from the rope end now starts below the previous ruler's "off by up to" label. A geometric check at laptop and phone widths finds the leader lines and label boxes and requires no overlap (mutation test with the old leader: caught).
- QA 9: the "0" labels and the two zoom captions sit 8 px right of the dashed connector.
- QA 10: the Gimli hedge line appears at p = 0.7 (was 0.85) and is in the ink colour.
- QA 11: no animation finishes after p = 0.8 now (speed, Gimli, fuel, names, agree and metric windows shortened). Note: QA read these at scroll fractions, but the engine maps a card's scroll to p differently (u = 0.85 is p about 0.8 on a card that changes sheet). A new check requires every scene's picture and readout at p = 0.8 to equal p = 1 (water ripple left out); it fails on the old timings.
- QA 12: the clock says "shaded: 2 h 30 min" under the time; "2 h 50 min" and "2 h 30 min" use no-break spaces (checked in the raw text).
- QA 13: the tank now has a tug drawn and labelled "tug", with the hose running to it.
- QA 14: the build-date stamp is gone from the card ("Today the speed of light fixes the metre (since 1983)"). The date "read 2026-11-28" is in the BIPM source line, and a check requires it there.
- QA 15 (water path in `HB.water`, `src/kits/harbor.js` line 6): not mine. For the theme-designer: close the path at W + 20 and stroke only the wave.
- QA 16 (coral highlight on a rate): none needed, the engine highlight is always coral.

### Sources (opened with `tools/fetch.py` on 2026-11-28 unless noted)

- Read and kept or added: Wikipedia Foot (unit) (new; "Determination of the rod, using the length of the left foot of 16 randomly chosen people coming from church service. Woodcut ... Geometrey by Jakob Köbel (Frankfurt, c. 1535)" and Köbel's text: "a right and lawful rood to measure and survey the land with"), Wikipedia Metre (new, replaces Britannica and National Geographic: "In 1791 the French National Assembly declared the metre would be one ten-millionth of the distance from the equator to the North Pole along a great circle through Paris"; 1983 adopted), Wikipedia Litre (new, replaces Britannica litre: "10 cm x 10 cm x 10 cm", "almost exactly one kilogram"), Wikipedia Pound (mass) (new: exactly 0.45359237 kg), NIST TN 1297 Appendix C (replaces the Introduction: "A measurement result is complete only when accompanied by a quantitative statement of its uncertainty"), Physics World (1983 and 1/299,792,458 s, "in vacuum"), BIPM, NIST SI redefinition, NIST archives, BIPM prefixes, NIST foot, Wikipedia Nautical mile, Wikipedia Knot, Live Science, CBC, Wikipedia Gimli Glider.
- Could not be read from here, so removed (the claims they carried are either cut or now carried by a readable source): `nap.edu` (proxy refused the host: 403; claim cut), `learnalberta.ca` (status 000; it carried "a smaller unit gives a bigger number", which I kept in card 8 because the page's own 1,200 cm, 12,000 mm and 39.37 ft show it), `old.maa.org` (521, site down) and Cornell (empty 202) (both carried the Köbel woodcut, now Wikipedia Foot), Britannica (metre, litre, knot: 403), National Geographic (404 page), Royal Society of Chemistry (verification wall; its figures are on Wikipedia and CBC), NZMaths (the URL now serves the home page, and it never said "2.5 read as 2 h 50": the sentence is cut). If the conductor allows nap.edu and learnalberta.ca, a re-read could restore two links, but nothing now depends on them. A check fails if any of these hosts comes back into `sources` unread.
- Wording that follows the sources: 1791 is "France's National Assembly declared" (Wikipedia; the Academy is no longer named, because the only source for it was unreadable). "Rood" is described as a length (Köbel's own word). The 1983 and 2019 lines say "Today".

### Checks added or rewritten (184 to 221)

Pronoun and Gimli checks as above; hook labels; metric zoom captions and the 11 evenly spaced ticks on each ruler (read from the drawing); card 10 heading; sector label and its 75-degree sweep; ship heading; fuzz leader against label boxes; finished-by-0.8; sources (every claim has a link that carries it; no unread source listed; "2026-11-28" in a source line, not in card text); outro titles read from the catalog; readout size limits; the 245-character body guard. Weak checks replaced: the foot round trip (now 12 inches of 2.54 cm = 0.3048 m, independent of `FOOT`), the locked-note check (no longer restates the page's own wording), and the claims check (now keys on the link that carries the sentence). I mutation-tested 27 deliberately wrong copies of the page (the original errors, each restored wording, timings, leader, ship, sources): every one is caught.

### Still unsure

- Phone fit was measured with the fallback fonts (Google Fonts are blocked). The real body font is wider, so a six-line card could become seven and touch the edge (6 lines leave about 12 px). If the conductor's real-font shots show it, cut one more sentence on cards 4, 5 or 13.
- "Once metal | kilogram" is terse for a readout cell. Change it if the copy editor has a better short label.
- The dockhand and harbor master labels sit on the water below the deck (to clear the pier legs), a little far from the figures.
