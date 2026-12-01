# Assets for 3201 (updated after the kit was built)

Family 3200 kit: `src/kits/phrasebook.js`, global `PH`. Nothing is missing.

| piece | where it comes from |
| --- | --- |
| station ticket window | kit: `PH.window` |
| clerk | kit: `PH.clerk` (`o.talk` animates) |
| traveler | kit: `PH.traveler` (`o.ph` sways while walking) |
| phrasebook with ribbon | kit: `PH.phrasebook` (`o.ribbon` slips with the scroll) |
| speech bubble | kit: `PH.bubble`, `PH.bubbleBox` |
| word tiles (20, 2 rows) | kit: `PH.tiles`, `PH.tilesH`, `PH.plainCount` |
| grid of 100 with the 95 line | kit: `PH.grid` (`o.line`), `PH.gridH` |
| station sign (card 2) | kit: `PH.sign`; its neutral bars are covered by a sheet-coloured rect so the page can write *casa* and *house* as plain SVG text |
| hatch pattern | kit: `PH.HATCH` (page renames the id per sheet, see build.md) |
| ring of flash cards | not used (optional in the plan, no card needs it) |
| house outline | drawn in page (`house()`) |
| Rosetta stele with three bands | drawn in page (path, three rects) |
| folded newspaper sheet | drawn in page (rect, fold line, bars) |
| 95 line | kit: `PH.grid` draws it (no page drawing needed) |
