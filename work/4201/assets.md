# 4201 assets (kit: archive, `AR`)

Checked 2026-11-29 against `src/kits/archive.js`. Nothing blocks the build.

| piece | where it comes from |
| --- | --- |
| reading-room table | kit: `AR.table` |
| document box, lid opening | kit: `AR.box` (lid 0 to 1) |
| letter with date line and signature; torn corner | kit: `AR.letter` (`date`, `tear`, `rot`) |
| pencil note and stamp on the back; the letter turning over | kit: `AR.back`; the turn is drawn in the page (`flipG`, 1 line) |
| reading lamp, magnifying glass | kit: `AR.lamp`, `AR.glass` |
| tracing paper sliding over a second sheet | kit: `AR.tracing` (`dx`) |
| bound volume, open and shut (memoir, toll book, town history, 1508 print) | kit: `AR.volume` |
| newspaper sheet, four days after | kit: `AR.page` (used instead of a one-off; it reads as a printed page) |
| dated strips (79 to about 104 CE; 79 to 2018; 431 to 404 BCE; 1824 and 1825) | kit: `AR.strip` with `o.range` and `about` |
| mill wall with 3 m and 6 m marks, dashed (b) | kit: `AR.wallscale` |
| hatching for the unknown (the height between 3 m and 6 m, "why?", "copied?", the lost 7 years, the letter not kept) | kit: `AR.HATCH` (`url(#arhatch)`) |
| tick mark where two records agree | drawn in page (one path) |
| charcoal scratch on plaster | drawn in page (rect and two text lines) |
| word chips (eyewitnesses, papers, interviews; memoirs, diaries ...) | drawn in page (`chips`, 10 lines) |
| seminar box | drawn in page (rect and two text lines) |
