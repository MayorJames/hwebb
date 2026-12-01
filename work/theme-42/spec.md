# Family 42 "Doing history": The Archive

Kit: `src/kits/archive.js`, global `AR`, hatch id `arhatch`, all pattern ids start `ar`. `families.json` has `"kit": "archive"` on 4200. Accent: hue 28 (Copper), unchanged.

## Setting

A reading room in an archive: a long table, document boxes, letters, a bound volume, a lamp and a magnifying glass. The learner is a reader who checks records. Every object stands for one step of the historian's work: what was kept, who made a record and when, whether two records agree, and how dates are counted.

## Recurring objects

| Object | Stands for | Piece |
| --- | --- | --- |
| Reading-room table | the place where records are read | `AR.table` |
| Document box, lid open | what was kept (and what was not) | `AR.box` |
| Letter, date line, signature | a record made at the time | `AR.letter` |
| Pencil note and date stamp on the back | later hands: who handled it and when | `AR.back` |
| Tracing paper over a second copy | checking one record against another | `AR.tracing` |
| Bound volume on a stand | a later book that can carry an old date | `AR.volume` |
| Printed page with a date line | a printed copy of something older | `AR.page` |
| Reading lamp | close reading, light on the words | `AR.lamp` |
| Magnifying glass | close reading of ink and paper | `AR.glass` |
| Dated strip | dates on one line: BCE to CE, and "about" dates | `AR.strip` (shared) |
| Wall with height bands in metres | measuring against marks on a wall | `AR.wallscale` (shared) |

Eleven objects, inside the 8 to 12 range. Pages 4202 to 4210 and the 47xx pages borrow from the same list.

## Movement

The first page (4201) opens on the table with a letter and a box. Later pages add the tracing paper (comparing copies), the volume and printed page (later copies), the strip (dating), and the wall (measuring). The lamp and glass appear wherever a learner reads closely.

## Kit API

Every piece returns an SVG string in sheet pixels. `AR.HATCH` is a `<defs>` block: a page must put it in the same SVG as any piece that uses `url(#arhatch)` (the strip's "about" bands and the wall's unknown bands).

Common options: `o.op` opacity, `o.col` colour (strip), `o.label` text, `o.hi` highlight in coral, `o.k` draw-in 0..1 (default 1, clamped).

| Piece | Signature | Own options |
| --- | --- | --- |
| `AR.table` | `(x, y, w, o)` y is the tabletop; legs run `h` (default 0.42 w) | `o.h` |
| `AR.box` | `(x, y, w, h, o)` lid 0 shut, 1 open; open lid rises up to 0.3 h above y | `o.lid` (default 1), `o.label` |
| `AR.letter` | `(x, y, w, h, o)` | `o.date`, `o.sign` (default true), `o.lines` (default 5), `o.rot` degrees, `o.tear` |
| `AR.back` | `(x, y, w, h, o)` | `o.note` (use `\n` for a second line; blank draws scribbles), `o.stamp`, `o.rot` |
| `AR.lamp` | `(x, y, h, on = true, o)` y is the base | cone grows with `o.k` |
| `AR.glass` | `(x, y, r, ang = 0, o)` lens centre; handle points along `ang` | rim draws in with `o.k` |
| `AR.tracing` | `(x, y, w, h, o)` | `o.dx` slides the sheet sideways |
| `AR.volume` | `(x, y, w, h, o)` standing on a stand | `o.open` (default false), `o.label` (spine title), `o.date` (open page) |
| `AR.page` | `(x, y, w, h, o)` | `o.date` |
| `AR.strip` | `(x0, x1, y, ticks = [], o)` | ticks `{t, label, about, hi}`; `about` true or a number of years; `o.range [tMin, tMax]`; `o.size` |
| `AR.wallscale` | `(x, yBase, yTop, marks = [], o)` | marks `{m, label, tag, dash, unknown, hi}`; `o.w` (default 90), `o.max` metres at yTop |

Helpers on the object: `AR.year(t)` (signed year to "431 BCE" / "79 CE"), `AR.yr(t)` (astronomical year, so 1 BCE sits next to 1 CE), `AR.fit`, `AR.ruled`, `AR.op`, `AR.k`.

Years are signed: -431 is 431 BCE. Lengths in metres. No people are drawn.

## Colour

Only the sheet variables: `--ink --quiet --wood --sheet --rate --amt --yel --red`. Rate (sky) for the lamp light, the glass lens, the tracing paper and the wall's painted bands. Coral (`--amt`) only for highlights and the strip's "about" bands. Red is used only for the date stamp, so it reads as a stamp and not as an amount.

## Checks run

- `node --check` on `src/kits/archive.js`: parses.
- Static: one top-level `const AR`; no `</script` or `<!--`; no `document`, `window`, storage, network or timers; only sheet variables used; no page or engine file uses `AR`; no existing pattern id starts with `ar`.
- `python build.py --check`: passes (59 families, 757 nodes, 59 built).
- Gallery at `work/kit-archive/gallery.html`: every piece at default arguments on both sheets, plus option variants. Screenshots at 390 px and 1280 px: nothing clipped, no sideways scroll (scrollWidth equals the viewport), no script errors. The strip's "about" label and the wall's (a) and (b) marks read at 390 px.

Not run, as the user asked: `tools/kitcheck.py`, the full `python build.py`, `tests.py`. The kit should be checked by the conductor with the full set.

## Notes for builders

- Put `AR.HATCH` in the SVG before any piece that uses `url(#arhatch)`.
- The strip places labels in up to three rows so close dates do not collide, but it cannot fix ticks that are less than a few pixels apart. Pages should use `o.range` to zoom, or drop a tick.
- The box's open lid extends above `y`; leave room.
- The research note asked for the hatch id `archivehatch`. `tools/kitcheck.py` derives the prefix from the const name, so the id is `arhatch`.

## Not drawn yet (planned)

- 4204 Digging needs a soil section (layers and a trench edge). That is not in this kit and needs a later piece.
- The card-index drawer from research section 7 was not requested. It can be added later if a page needs it.
- The newspaper sheet, the charcoal scratch and the tick where records agree stay one-off in the page, as the research note says.

## For the user to approve

1. The recurring-objects table above (research open question 1). It is now in `teaching-guide.md` "Family themes".
2. The accent: hue 28 (Copper). It is nine degrees from 4300 (hue 37), the same spacing the realm's other families use (about nine degrees apart), so it does not clash more than its siblings.
3. `teaching-guide.md` still says the newer families (10 to 58) have no recurring-objects table or kit. Family 42 now has both. That paragraph was not edited, because the user limited edits to the table and the kits sentence.
