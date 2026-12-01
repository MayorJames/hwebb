# Theme for 3201 (How to learn a language)

Setting: **The Phrasebook** (family 32, World languages). A station ticket window: a traveler asks, a clerk answers through the glass, a phrasebook lies open on the counter, and a speech bubble carries the words.

Kit: `src/kits/phrasebook.js`, global `PH`, hatch `phhatch`. `families.json` has `"kit": "phrasebook"` on 3200.

Pieces for 3201: `PH.window`, `PH.clerk`, `PH.traveler`, `PH.phrasebook` (with `o.ribbon`), `PH.bubble` with `PH.bubbleBox`, `PH.tiles` (states array, 20 tiles, `o.rows`), `PH.grid` (100 states, `o.line = 95`), `PH.sign`, `PH.cards`, `PH.plainCount`, `PH.HATCH`.

Count rule: the page builds one `states` array (true = plain) and prints `PH.plainCount(states)`, so "9 of 20" and the drawing come from the same array. No real script, flag or emblem is drawn; words are bars with no letters.

Full design, API and checks: `work/theme-32/spec.md`.

Needs the user to decide: accent hue 322 is 2 degrees from County Fair (700, realm 0); the sign has no text, so card 2 (*casa*) needs a decision; green wash for plain words; coral coverage line.
