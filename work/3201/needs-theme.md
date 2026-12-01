# Needs theme: family 3200 (The Phrasebook), for node 3201

Family 3200 has `"kit": null` in `src/catalog/families.json`, and `src/kits/` has no phrasebook kit. The family has no recurring-objects table in `teaching-guide.md` either. Nothing for this page exists, so the page is not built. Kit prefix proposed: **PB** (taken: CF, FD, HB, MK, MS, WS, WX). Note that `src/pages/100/111.js` has a page-local `const PB`; that page never loads this kit, so there is no clash, but the theme-designer may prefer `PH`.

Kit name to set in `families.json`: `phrasebook` (file `src/kits/phrasebook.js`).

Look: blueprint line, same as the other kits. Hatching (`PB.HATCH`, pattern id `pbhatch`, amber `--amt` like `WX.HATCH`) marks the unknown, here the words that go past you. Plain tiles use `--rate` sky or `--grn` fill with ink outline; hatched tiles use `url(#pbhatch)`. Tiles are short bars with no letters (the page must show no symbols). Every piece takes an `o = {}` options object, and `f1`, `seg`, `txt`, `dot`, `cell` come from the engine as in the other kits.

## Pieces

| Name | What it draws, in the setting's words | Signature wanted | Pages that would reuse it |
| --- | --- | --- | --- |
| `PB.HATCH` | the hatch pattern for "words that go past" | string of SVG `<defs>` | all 3200s pages |
| `PB.window` | a station ticket window: a frame, a pane of glass, a counter shelf below with a slot | `window(x, y, w, h, o)`; returns SVG; o.counterY option exposed as `PB.counterY(x, y, w, h)` so other pieces sit on the counter | 3201, 3202 to 3204 (a traveler asks, a clerk answers) |
| `PB.clerk` | a stick figure behind the glass, head and shoulders, arm out when `o.talk` | `clerk(x, y, s, o)` (o.talk 0..1, mouth/arm moves with t) | 3201 and any dialogue page |
| `PB.traveler` | a stick figure with a small bag, in front of the window, facing it | `traveler(x, y, s, o)` (o.ph for a small sway) | 3201 and any dialogue page |
| `PB.phrasebook` | a small book lying open on the counter, two pages with plain bars for lines, a ribbon bookmark that can slip | `phrasebook(x, y, w, o)` (o.ribbon 0..1 sets how far the ribbon hangs or slips; o.tag a short label) | every 3200s page (the family's recurring object) |
| `PB.bubble` | a speech bubble with a tail pointing at a speaker, holding a row or block of word tiles | `bubble(x, y, w, h, tailX, tailY, o)`; inner area given back by `PB.bubbleBox(...)` so tiles can be placed inside | 3201, language-sample pages |
| `PB.tiles` row | a row of n word tiles, each plain or hatched, drawn as short bars of varying width with no letters; the first k plain ones may be lit by progress `o.lit` 0..1 | `tiles(x, y, w, n, plain, o)` where `plain` is an array of n booleans (or a function i => bool); o.rows to wrap into rows; returns SVG | 3201 (20 tiles), other pages that count words |
| `PB.grid` | the 100-tile grid version: 10 by 10 small squares, plain or hatched, with an optional line after the k-th square | `grid(x, y, w, plain, o)` where `plain(i)` gives the state of tile i from 0 to 99; o.line = k draws a marker after tile k | 3201 (95 of 100), coverage pages |
| `PB.readout` | a strip under the tiles: label and a value cell, with room for "9 of 20" | `readout(x, y, w, label, value, o)` (use the engine `cell` if it already does this; then drop this piece) | 3201 |
| `PB.sign` | a station sign hung from a post with two short lines (a word and a plain slot for a second) | `sign(x, y, w, l1, l2, o)` | 3201 card 2 (*casa*), later cards on words and names |
| `PB.cards` | an optional ring of flash cards fanned on the counter | `cards(x, y, s, n, o)` | later 3200s pages (vocabulary); optional for 3201 |

The tile states must be driven by a data array from the page, not by a random choice inside the kit, so the page can print one count (9 of 20 plain) from the same array it draws.

## What I will draw in the page (not requested)

- A plain house outline beside the sign (card 2).
- The 95 line across the grid (card 6), using `PB.grid` with `o.line`, or a `seg` if the kit has no line option.
- The Rosetta stele with three bands, and the folded newspaper (card 7).

## After the kit exists

Set `"kit": "phrasebook"` on family 3200 (conductor), then re-run the page-builder for 3201 with `work/3201/research.md` (10 cards, tour). Sources are all in the research note; the claims held at Wikipedia level are logged in `work/UNVERIFIED.md` as 3201-1 to 3201-5.
