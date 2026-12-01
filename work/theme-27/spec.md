# Family 27 "Religion and belief": The Temple Steps

Kit: `src/kits/steps.js`, global `TS`, hatch id `tshatch`, all pattern ids start `ts`. `families.json` has `"kit": "steps"` on 2700. Accent: hue 283 (Lilac), unchanged. Realm 5 hues run 248, 257, 266, 274, 283, 292 in even steps, with no duplicate, so 283 stays.

Family 2700 nodes (13 in the shard): 2701 What religion is for, 2702 myths, 2703 to 2709 the traditions, 2710 Indigenous and folk, 2711 doubt and unbelief, 2712 practice (ritual, prayer, pilgrimage), 2713 religion in the modern world.

## Setting

A flight of stone steps up to a plain hall with its door open. At the foot, a basin, a shoe rack and a notice board. At the top, a bell. People climb, wash, take their shoes off, sit on the steps, read the hours and go in. Every object is a place or act found in many traditions and in none in particular, so no page has to pick one faith as its example.

## Design rule

No emblem, dress, headwear, dome, spire, cross, crescent, star or wheel anywhere in the kit. The hall has a flat front and a lintel. The visitors have no clothing and no hats. A piece that would need one of these is not drawn.

## Recurring objects

| Object | Stands for | Piece |
| --- | --- | --- |
| Flight of broad steps | the climb, and the stages of going in | `TS.steps` |
| Hall with its door open | a place open to visitors, and what is inside that the outside cannot see | `TS.hall` |
| Low basin with a tap | washing before going in (a practice found in many traditions) | `TS.basin` |
| Shoe rack | taking shoes off at the door | `TS.shoerack` |
| Bell on a bracket | the hour, and gatherings | `TS.bell` |
| Notice board with the hours | the community's rules and times | `TS.board` |
| Visitor, four poses | a person who stands, walks, sits on a step, or leans to the basin | `TS.visitor` |
| Visitor's notebook, three columns | a record of what people do, what they say it means, and how it fits their town | `TS.notebook` |

Eight objects (the bottom of the 8 to 12 range). Planned for later pages, not drawn: a road with a milestone (pilgrimage, 2712), a row of candles (festivals, 2712). A sacred book on a stand is left out on purpose, because a holy book is one tradition's emblem.

## Movement

The first page (2701) opens on the steps with the visitors (hook), then the notebook (three questions), then the notice board and the steps again (the parts of the scheme). Later pages reuse the same cast: the basin and shoe rack for rites of entering (2706 to 2709), the bell for time and sound, the board for community and rules, the notebook for field-study pages.

## Kit API

Every piece returns an SVG string in sheet pixels. `TS.HATCH` is a `<defs>` block that a page must put in the same SVG as any piece using `url(#tshatch)` (the hall's `o.unknown`).

Position: `steps` takes the foot of the flight (x, y); `visitor` takes the middle of the feet; `bell` takes the centre of its bracket arm; every other piece takes its top left corner.

Common options: `o.op` opacity, `o.col` colour (visitor, bell, board), `o.label` text, `o.hi` highlight in coral, `o.k` draw-in 0..1 (default 1). `o.t` (basin drip) and `o.ph` (bell swing, walk stride) are phases: only the part after the decimal point counts, so 0..1 is one turn.

| Piece | Signature | Own options |
| --- | --- | --- |
| `TS.steps` | `(x, y, w, h, n = 6, o)` foot at (x, y), run w to the right, rise h | `o.label`; `o.k` draws treads in one by one |
| `TS.stepY` | `(i, y, h, n)` top y of tread i (0 is the bottom tread) | helper, no drawing |
| `TS.stepX` | `(i, x, w, n)` middle x of tread i | helper, no drawing |
| `TS.hall` | `(x, y, w, h, o)` cornice, front, lintel, doorway | `o.open` (default true), `o.unknown` (hatches the inside), `o.label` |
| `TS.basin` | `(x, y, s, o)` bowl 2s wide, s/2 high; tap on the back | `o.t` drip phase, `o.label` |
| `TS.shoerack` | `(x, y, s, o)` 1.6s wide, 0.8s high | `o.n` pairs (default 3, up to 9) |
| `TS.bell` | `(x, y, s, o)` centre of the bracket arm | `o.ph` swing (0 is still), `o.label` |
| `TS.board` | `(x, y, w, h, o)` posts go down 0.7h | `o.label` (heading), `o.lines` (one text per row), `o.col` |
| `TS.visitor` | `(x, y, s, pose = 'stand', o)` | pose `stand`, `walk` (`o.ph`), `sit` (on a tread at y), `basin` (leans right, hands at a basin on the right); `o.face` -1 mirrors; `o.col` |
| `TS.notebook` | `(x, y, w, h, o)` binding on the left, three columns | `o.heads` (three labels, two lines at most), `o.hi` a column number 0 to 2 tints it, `o.hi` true outlines it |
| `TS.notebookCols` | `(x, w)` returns `[{x0, x1}, ...]` for the three columns | helper, for tally marks |

Helpers: `TS.op`, `TS.k`, `TS.frac`, `TS.ink`, `TS.fit`, `TS.wrap`.

## Colour

Only the sheet variables: `--ink --quiet --wood --sheet --bg --rate --amt`. Rate (sky) for the water. Coral only for highlights and the hatch. The hall's inside is `--bg`, which is dark on the blueprint sheet and cream on paper, and its outline carries the shape on both.

## Checks run

- `node --check src/kits/steps.js`: parses.
- Node smoke test (scratch script, engine helpers stubbed): every piece and variant returns a string with no `NaN` or `undefined`. `k 0` draws nothing.
- Static, by hand (the kitcheck rules, since the user asked for `build.py --check` only): one top-level `const TS`; `TS` is not used by the engine, `app.js`, `calc.js` or any page or kit; `tshatch` is the only pattern id and starts with `ts`; no `</script`, no `<!--`; no `document`, `window`, storage, network or timers; no `ts` pattern id clashes.
- Gallery `work/kit-ts/gallery.html`: every piece at its default arguments, plus variants, on both sheets, screenshotted at 390 and 1280. scrollWidth equals the viewport at both widths, no page errors. Visual check: nothing clipped, labels legible at 390 px, and the sheets match the archive gallery's line weight and label size. One fix made: the walk pose at phase 0 collapsed the legs (`sin` changed to `cos`).
- `python build.py --check`: see the reply.

Not run, as instructed: the full build, `tests.py`, `tools/kitcheck.py`.
