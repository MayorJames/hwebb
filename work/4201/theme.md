# 4201 theme: The Archive (family 42)

Design record: `work/theme-42/spec.md`. Kit: `src/kits/archive.js` (`AR`). Gallery: `work/kit-archive/gallery.html`.

## What this node uses

- Reading-room table with a box, lid open: the record, what was kept. First page (hook).
- Letter with a date line and a signature, and the back with a pencil note and a stamp: a record made by someone, at some time, with later marks.
- Reading lamp and magnifying glass: close reading.
- Tracing paper over a second copy: corroboration (card 5).
- Bound volume and printed page: a later copy (card 6 and 10 area).
- Dated strip: the time line used in the calendar cards.

## Pieces this node draws from the kit

`AR.table`, `AR.box`, `AR.letter`, `AR.back`, `AR.lamp`, `AR.glass`, `AR.tracing`, `AR.volume`, `AR.page`, `AR.strip` (if the cards need dates on a line), `AR.wallscale` (only if a flood-height card is kept).

## Not in the kit (page-local, per research section 7)

- The newspaper sheet, the tick mark where two records agree, the charcoal scratch on plaster, the (a) and (b) height lines on the wall, and the torn corner on the Breaks card (`AR.letter` with `o.tear` covers the torn corner, so use that).

## Notes for the builder

- Put `AR.HATCH` in the SVG before any piece that uses the hatch.
- The made-up mill flood in the hook and the guess must say "made up" on the screen. `AR.wallscale` draws the marks only; the words are the page's job.
- No people are drawn in this kit. The page must not add likenesses of real people.
- CE and BCE; metres. Strip labels are made by `AR.year`.

## Status

THEME-READY: the kit exists and passes `node --check`, the static checks, and `python build.py --check`. Full `kitcheck`, build and tests are for the conductor. Approval needed on the object table and the accent (see the spec).
