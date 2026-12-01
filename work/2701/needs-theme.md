# 2701 needs a theme (family 2700, The Temple Steps): no kit exists

Blocker: `src/catalog/families.json` has `"kit": null` for 2700, and `src/kits/` has no steps file. The family also has no recurring-objects table in `teaching-guide.md` ("Family themes"). The page-builder stopped before building. Nothing else is written for the page.

## Design rules for the kit (from the research note, section 14, items 1 and 7)

- No single faith as the example. The hall is a plain stone hall with an open door. No dome, spire, cross, crescent, star, wheel or other faith's emblem anywhere. Visitors are plain line figures with no clothing or headwear that marks a tradition.
- Blueprint line style, `var(--ink)`, `var(--wood)`, `var(--amt)`, `var(--rate)`, like `src/kits/harbor.js`. Every piece returns an SVG string; helpers `seg`, `txt`, `dot`, `cell`, `f1`.
- Proposed file `src/kits/steps.js`, global `TS`. Theme-designer to check the name does not clash with the other kits, and to set `"kit": "steps"` on 2700 and add the family row to "Family themes".
- Each piece takes an optional `o = {}` with `hi` (highlight in `var(--amt)`) and `op` (opacity), as the harbor kit does.

## Pieces needed

| Piece | What it draws, in the setting's words | Signature wanted | Pages that would reuse it |
| --- | --- | --- | --- |
| `steps` | A flight of broad stone steps climbing to the right or up the sheet; n treads, each tread a line with a short riser | `steps(x, y, w, h, n, o)` (x,y = foot of the flight; w,h = whole run and rise; returns tread top y values through a second helper `stepY(i, y, h, n)` so figures can stand on a tread) | 2701, 2702, 2703 to 2709 (any page that opens at the temple) |
| `hall` | A plain stone hall at the top of the steps: a front, a lintel, and a doorway standing open with a dark inside | `hall(x, y, w, h, o)` (o.open true by default) | all 27xx pages |
| `basin` | A low stone basin with a tap at the foot of the steps, a drip animated by `o.t` | `basin(x, y, s, o)` (o.t = time for the drip) | 2701, rites and customs pages (washing, 2706 to 2709) |
| `shoerack` | A small slatted rack with a few pairs of shoes beside the basin | `shoerack(x, y, s, o)` (o.n pairs, default 3) | 2701 and any page on entering a place |
| `bell` | A bell hung on a bracket at the top of the steps, can swing: `o.ph` in 0..1 | `bell(x, y, s, o)` | 2701 and sound or time-of-day pages |
| `board` | A notice board on two posts with a few ruled lines for the hours; optional text lines through `o.lines` | `board(x, y, w, h, o)` | 2701 (institutional part) and any page on the community |
| `visitor` | A line figure in three poses: `stand`, `sit`, `walk`; same head and body style as the harbor `dockhand` | `visitor(x, y, s, pose, o)` (pose = 'basin' leans over the basin, 'sit', 'walk'; o.ph walk phase; o.col) | all 27xx pages |
| `notebook` | A visitor's notebook page seen flat: ruled sheet, a binding on the left, and three ruled columns with a header cell each; `o.heads` array of three labels; `o.hi` marks one column | `notebook(x, y, w, h, o)` (returns the column x ranges through `notebookCols(x, w)`, so tally marks can be drawn over the first column) | 2701, and later field-study pages on what people do and say |

One-offs the page draws itself (not needed in the kit): two speech tags (believer, scholar); tally marks over the notebook; the seven stacked blocks of Smart's scheme.

## Scenes the page will make from them (for the designer's sense of layout)

- `steps` scene (cards 1, 4, 5, 10): the whole flight, hall at the top, basin and shoe rack at the foot, bell at the top, board at the foot, three visitors at the basin, halfway sitting, and going in. Must also read at 390 px wide: stack by height, not by width.
- `notes` scene (cards 2, 3, 6, 11): the notebook with three columns, a count strip below.
- `parts` scene (cards 7, 8, 9): seven blocks; three light up over the steps picture (ritual, material, institutional), four stay grey. Uses `steps`, `basin`, `board` at a small size.

## After the kit exists

Re-run the page-builder for 2701 with the revision 2 note: `work/2701/research.md`.
