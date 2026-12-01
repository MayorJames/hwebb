# Family 32 "World languages": The Phrasebook

Kit: `src/kits/phrasebook.js`, global `PH`, hatch id `phhatch`, every pattern id starts `ph`. `src/catalog/families.json` has `"kit": "phrasebook"` on 3200. Accent: hue 322, unchanged (see For the user).

## Setting

A station ticket window. A traveler asks, a clerk answers through the glass, a phrasebook lies open on the counter, and a speech bubble carries the words. Each object stands for one step in learning a language: asking, being answered, carrying set phrases, counting the words that get through, and reviewing words. Words are bars with no letters, and no real script, flag or emblem is drawn.

## Recurring objects

| Object | Stands for | Piece |
| --- | --- | --- |
| Ticket window with glass and counter | a place to ask and get an answer | `PH.window` |
| Clerk behind the glass | the speaker who answers | `PH.clerk` |
| Traveler with a bag | the learner who asks | `PH.traveler` |
| Phrasebook open, ribbon | set phrases carried around, and where you are in them | `PH.phrasebook` |
| Speech bubble of word tiles | the words that come through | `PH.bubble`, `PH.bubbleBox` |
| Word tiles, plain or hatched | words you can follow, and words that go past | `PH.tiles`, `PH.tilesH` |
| Station sign, word and empty slot | a word and its match | `PH.sign` |
| Ring of flash cards | words to review | `PH.cards` |
| Grid of 100 squares with a line | the share of words you know, and the line to aim for | `PH.grid`, `PH.gridH` |

Nine objects, inside the 8 to 12 range. The hatch (`PH.HATCH`) is the mark for the unknown, not an object.

## Movement

The first page (3201) opens on the window: the traveler, the clerk, the phrasebook and the bubble with 20 tiles. The tile row and the grid carry the counting (9 of 20, then 95 of 100). Later pages use the sign for word pairs, the flash-card ring for vocabulary, and the bubble for short samples of speech. The window is the family's home scene.

## Accent

Hue 322 (*Orchid*, the name for the accent column). It is 15 degrees from 3100 (307), the same spacing the realm's other families use in realm 6 (278, 293, 307, 322), so it keeps its place in the realm. It is 2 degrees from 700 (County Fair, hue 320), which is in realm 0; the rule for this family only checks its own realm, so it is kept. See For the user.

## Kit API

Every piece returns an SVG string in sheet pixels. `PH.HATCH` is a `<defs>` block: a page must put it in the same SVG as any piece that uses `url(#phhatch)` (the tiles, the grid, and the hatch pattern).

Common options: `o.op` opacity, `o.col` colour, `o.label` text above the piece, `o.hi` highlight in coral, `o.k` draw-in 0..1 (default 1). Colours come only from the sheet variables.

Positions: `window`, `bubble`, `sign`, `phrasebook`, `tiles` and `grid` take the top left corner. `clerk` takes the middle of its base on the counter line. `traveler` takes the middle of its feet. `cards` takes the centre of its ring.

| Piece | Signature | Own options |
| --- | --- | --- |
| `PH.window` | `(x, y, w, h, o)` | counter at `PH.counterY(y, h)` (0.7 h down); draw the clerk first so the glass sits over her |
| `PH.clerk` | `(x, y, s, o)` s is head top to base | `o.talk` 0..1 raises the arm toward the counter and opens the mouth |
| `PH.traveler` | `(x, y, s, o)` s is the height | `o.face -1` turns left; `o.ph` sways the legs (only the part after the decimal point counts) |
| `PH.phrasebook` | `(x, y, w, o)` height 0.62 w | `o.ribbon` 0..1 how far the ribbon hangs out |
| `PH.bubble` | `(x, y, w, h, tailX, tailY, o)` tail on the bottom edge, tail point below the bubble | `o.k` pops it in |
| `PH.bubbleBox` | `(x, y, w, h)` returns `{x, y, w, h}` | the inside of a bubble, with a 10% margin |
| `PH.tiles` | `(x, y, w, states, o)` | `o.rows` (default 1), `o.lit` 0..1 (default 1) washes plain tiles green from the left |
| `PH.tilesH` | `(w, n, o)` returns the height | layout helper for `tiles` |
| `PH.grid` | `(x, y, w, states, o)` | `o.cols` (default 10); `o.line = n` draws a coral stepped line after the first n squares |
| `PH.gridH` | `(w, n, o)` returns the height | layout helper for `grid` |
| `PH.sign` | `(x, y, w, o)` 0.4 w high, bar 0.14 w above | `o.n` neutral bars in row one (default 4, up to 8); `o.fill2` fills the slot with bars |
| `PH.cards` | `(x, y, s, n, o)` n default 8, up to 12 | reaches about 1.3 s from its centre |
| `PH.plainCount` | `(states)` returns the number of plain (true) entries | the page prints this and draws the same array |

`states` is an array of booleans: `true` is a plain word (one the traveler can follow), `false` is hatched (one that goes past). The page owns the array, so a printed count (9 of 20) and the drawing cannot disagree. The kit makes no random choices.

Helpers on the object: `PH.op`, `PH.k`, `PH.ink`, `PH.fit`, `PH.frac`, `PH.geo`, `PH.lens` (the word-bar lengths).

## Colour

Only the sheet variables: `--ink --quiet --wood --sheet --rate --amt --yel --grn`. Plain words take a green wash (`--grn`). The coverage line and the hatch are coral (`--amt`): the line is an amount to aim for, and the hatch marks the unknown, as in every kit. The ribbon is yellow (`--yel`). The glass is a faint sky (`--rate`), as in the archive's lamp and glass.

## Pieces that exist

`PH.HATCH`, `window`, `counterY`, `clerk`, `traveler`, `phrasebook`, `bubble`, `bubbleBox`, `tiles`, `tilesH`, `grid`, `gridH`, `sign`, `cards`, `plainCount`, `geo`.

Not drawn, by choice: a readout strip (the engine's `cell` already does "9 of 20"); text in the kit (see For the user).

## Planned for later pages

- 3202 to 3213 (sign with a word and a slot; flash-card ring for vocabulary; grid for coverage). These are named in the setting and need no new pieces unless a page asks for one.
- A departure board for language families is not drawn; add it only if a page needs it.

## Checks run

- `node --check src/kits/phrasebook.js`: parses.
- `python tools/kitcheck.py`: `10 kits`, `kits fit together`. Const `PH` is unique; the engine does not use it; pattern id `phhatch` starts with `ph`; no `document`, `window.` or timers in the kit.
- `python build.py --check`: passes (59 families, 757 nodes). The one warning (4201 has no answer checks) was already there and is not from this kit.
- Gallery at `work/kit-phrasebook/gallery.html`: every piece once at default arguments on both sheets, plus option variants and a composed hook scene (gallery only). Screenshots at 390 px and 1280 px: scroll width equals the viewport (390 and 1280), no script errors. Zoomed at 390 px, the 20-tile bubble reads, but a single row of 20 at 390 px is small (about 11 px tiles), so the page should use `rows: 2` on phones.
- Compared with `work/kit-archive/gallery.html` at 1280 px: same caption format, same line weight (about 1.5), same label size (12 to 13). My pieces sit a little smaller inside their cells; the page sets the sizes, so this does not change the kit.
- Not run, as the user asked: the full `python build.py`, `tests.py`.

## Notes for builders

- Put `PH.HATCH` in the SVG before any piece that uses `url(#phhatch)`.
- Draw the clerk before the window. The traveler and the phrasebook come after it.
- `tiles` and `grid` need a state per entry. Build the array once, print `PH.plainCount(states)`, and draw from the same array.
- Use `rows: 2` for 20 tiles on a phone-width sheet. A bubble can be made shorter than the default to fit its tiles, using `PH.tilesH`.

## For the user

1. **Accent.** Hue 322 is 2 degrees from 700 (County Fair, 320), in realm 0. Both are magenta-pink. The same-realm rule passes, so it is kept. Say if you want it moved (for example to 330) so the two arms of the map read apart.
2. **Text in the kit.** The kit draws no text except `o.label`, which is the page's own English. The sign therefore cannot show a real word such as *casa* (3201 card 2). Options: the page writes its word as a plain `<text>` element (this breaks the "neutral marks" rule); or the sign shows a neutral mark and the page's words go in the text beside it. Please choose.
3. **Plain-word colour.** Plain words use the green wash `--grn`. Sky is for rates and coral for amounts, so green is the one new choice. Approve, or say another variable.
4. **Coverage line in coral.** The 95 line is coral because it is a target amount. This matches the guide's rule for amounts, but it sits near the coral hatch. Approve.
5. **Pages.** 3201 is ready to build with this kit, with the pieces listed above. The conductor sets nothing further: the `"kit"` field is already `phrasebook`.
