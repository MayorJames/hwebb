# 4201 needs-theme: family 42 "The Archive" has no kit

`families.json` has `"kit": null` for 4200 and `src/kits/archive.js` does not exist. Every "family kit (new)" piece in `research.md` section 7 is missing, and all of them are reusable by the other pages in family 42 (Sources, Telling time, Digging) and by 47xx pages that borrow it. Build is stopped until the kit exists.

Also needed (not mine to do): set `"kit": "archive"` on 4200 in `families.json`, and add The Archive row to `teaching-guide.md` "Family themes" (the research note's section 7 table; the user should approve it, research open question 1).

Suggested shape: `const AR = { ... }`, every piece returns an SVG string, same helpers and style as `src/kits/harbor.js` (`f1`, `seg`, `txt`, `var(--ink)`, `var(--wood)`, `--rate`, `--amt`; `o.op`, `o.hi` options).

| Piece | Draws (in the setting's words) | Signature | Reused by |
| --- | --- | --- | --- |
| `table` | Reading-room table: top edge, two legs, a light plank line | `AR.table(x, y, w, o = {})` (y = tabletop) | 4202 Sources, 4203 Telling time, all archive scenes |
| `box` | Document box, open lid, a stack of paper edges showing | `AR.box(x, y, w, h, o = {})`, `o.lid` 0..1 opens the lid so the hook can lift it | 4202, 4203 |
| `letter` | Letter sheet: folded-edge crease, ruled text lines, date line top right, signature scrawl bottom | `AR.letter(x, y, w, h, o = {})`; options `o.date` (string), `o.sign` (bool), `o.lines` (n), `o.hi`, `o.op`, `o.rot` (degrees), `o.tear` (bool, torn corner) | 4202, 4203, 4702-4705 |
| `back` | Back of a letter: a pencil note and a round date stamp (later hands) | `AR.back(x, y, w, h, o = {})`; `o.note` (string), `o.stamp` (string) | 4202 |
| `lamp` | Reading lamp on the table with a cone of light | `AR.lamp(x, y, h, on, o = {})` (mirror of `HB.light`) | every archive scene |
| `glass` | Magnifying glass over a spot, round lens plus handle | `AR.glass(x, y, r, ang = 0, o = {})` | 4202, 4203 (reading ink and paper) |
| `tracing` | Tracing paper: a translucent sheet laid over a letter, edges slightly offset | `AR.tracing(x, y, w, h, o = {})`; `o.op`, `o.dx` offset so two copies can slide into line | 4202 (comparing copies), 4203 |
| `volume` | Bound volume standing on a stand, spine bands and a title block | `AR.volume(x, y, w, h, o = {})`, `o.open` shows an open page with a date line | 4202, 4203, 47xx |
| `page` | Printed page with a date line and columns of small text | `AR.page(x, y, w, h, o = {})`, `o.date` (string) | 4202 |

Candidates (I will draw them in the page if you decline, but another page would reuse them):

| Piece | Draws | Signature | Reused by |
| --- | --- | --- | --- |
| `strip` | Dated strip across the sheet, with ticks and labels; handles BCE to CE and "about" ticks | `AR.strip(x0, x1, y, ticks, o = {})`, `ticks = [{t, label, about}]`, `o.range = [tMin, tMax]` | 4203 Telling time, 4301-4302, 4702-4705 |
| `wallscale` | Wall with painted height bands in metres | `AR.wallscale(x, yBase, yTop, marks, o = {})` | any measure-on-a-wall scene |

I draw in the page and will NOT ask for: the newspaper sheet, the tick mark where records agree, the charcoal scratch on plaster, the (a)/(b) height lines on the wall.

## For the next builder run (carry-over notes)

- House style from the user: metre/litre, CE/BCE.
- Claims not verifiable from an opened source must be hedged on the page and added to `work/UNVERIFIED.md`: Wineburg 1991 (search summary only, say "in one small study"), Pliny letters 6.16 and 6.20 (not opened, quote only through Wikipedia), the 1508 printed copy and 24 August date, the "about 25 years" gap, the "about 104 CE" estimate, and the 2018 charcoal inscription and its reading (Wikipedia only).
- The flood in the hook and guess is invented and must say "made up" on screen.
