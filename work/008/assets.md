# Assets for 008 How big, how long, how heavy

Family 000, kit `harbor` (`HB`, `src/kits/harbor.js`). Checked against the research note, section 7 "Scenes needed". Result: **nothing is blocked**. Every kit piece the plan names exists, and every missing piece is a one-off for this page (008 is the last unbuilt node in family 000, so no other page in the family would reuse them). No `needs-theme.md`.

| Piece | Where it comes from |
| --- | --- |
| Water under the pier | kit `HB.water` |
| Pier legs, start and end posts | kit `HB.post`, plus legs drawn with `seg` in the page (`HB.planks` ticks would sit on the 0.75 m step marks, so not used) |
| Dockhand and tall mate (harbor master in the quiet colour) | kit `HB.dockhand` (same figure, harbor master greyed with `col`) |
| Length brackets | kit `HB.bracket` |
| 10 cm litre crate | kit `HB.crate` |
| Ship (speed card) | kit `HB.ship` |
| Footprint marks, one per step | drawn in page (`ellipse`) |
| Measuring rod with end ticks and half-way tick | drawn in page (`rod()`, about 8 lines). Kit candidate if a later family wants one |
| Ruler with ticks that zooms m, cm, mm; ruler for the rounding card | drawn in page (`ruler()`, about 10 lines). Kit candidate |
| Row of equal step cells; dashed "?" row | drawn in page (`row()` and a dashed `rect`) |
| Sixteen foot marks of different lengths | drawn in page (made-up lengths, labelled "a drawing, not data") |
| Locked case on a post holding the standard rod | drawn in page (`rect` + `rod()`) |
| Log line with knots and a sand glass | drawn in page (`seg`, `dot`, `glass()`, about 8 lines) |
| Strike-through of cancelled units | engine `txt` with an SVG `tspan` (`text-decoration="line-through"`) |
| Clock face with two hands and an arc | drawn in page (about 14 lines). Kit candidate |
| Fuel tank, hose and dial | drawn in page (`rect`, `path`, about 10 lines) |
| Rope end against three rulers | drawn in page (`ruler()` x3, `HB.bracket` for the half-mark interval) |
| Earth quarter-arc, light ray, kilogram cylinder (icons on the "definitions" sheet) | drawn in page (about 10 lines) |
| Bars for needed against loaded fuel | drawn in page (`rect`) |
| Names list | text only, like 002 and 007 |

No hatch pattern in the Harbor kit: the unknown is drawn as a dashed outline with "?" (as 002 does for the ropes), and the one fine-hatch row (1,200 cm) uses a pattern defined inline in that scene.
