# QA re-check: 3201 How to learn a language (after fix pass and copy edit)

Build: `learning-web.html` 23:10, newer than `src/pages/3200/3201.js` (23:07) and `src/page/style.css` (23:03). Guess lock for these checks: card 03, `hear` (wrong). Family header: `Learning Web · 3201 · World languages · The Phrasebook` (catalog family 3200 = family 32, realm 6, theme "The Phrasebook"; the header shows the name, not the number 32).

Test commands: `tests.py answers 3201` 490 of 490 pass. `tests.py pages`: ERRORS none. `tests.py shots 3201 --lock '{"3":"hear"}'`: ERRORS none (shots in `/home/user/shots`, `3201-L-NN.png`, `3201-P-NN.png`, card 03 pre-lock as `03g`).

**Verdict:** blocked. Three must-fix items on the phone (clipped last lines on six cards, the guess explanation below the fold on card 03, and a scroll cue on cards that fit). The fixes are small CSS or JS changes. Laptop is clean.

## Problems

- card 03 | P (390x844) | After the lock the explanation ("Not quite. Some people may think hearing it all day is enough...") is below the card's visible bottom. Measured at card rest: card box 60 to 496 px, explanation at 483 to 585 px, so only the first line shows. The full text is visible only after an inner scroll of the card (scrollTop about 238). Before the lock, the choices fit but "Why do you think so?", the textarea and "Lock in my guess" sit below the card edge (lock at 565 to 609 px; card ends at 496 px), so the lock is reachable only by scrolling the card. Nothing scrolls it to the feedback on lock. | error. After lock, scroll the card so `.gfb` is in view (or grow the tall stage on this card to fit choices, textarea, lock and feedback). Shorter option labels would also help: the three options wrap to 2 lines each.
- card 00, 05, 06, 07, 08, 09 | P | The last line of body text is about 15 px below the visible padding edge (measured at each card's rest point). The coral scroll cue runs across that line, so the last word reads as clipped: "through.", "promise.", "Paris in 1822." ("Egyptian" loses its E), "reach 95 percent.", "says speaking may help.", "(Swain: comprehensible output)." | error. Give phone cards about 16 px more height (for example the non-tall stage from 40svh to 44svh, or trim a clause per card), then re-measure each card with `realOver <= 0`.
- all cards that fit (card 01, 02, 04, and every card's top and bottom edge) | P | Scroll cue is static. It is drawn on every phone card whether or not text is hidden, including cards whose text fits (01, 02, 04, where the last line is 11 px clear). Two causes: (a) the radial glows are not tied to scroll position, so the top glow shows at scrollTop 0 and the bottom glow shows at the end. The comment in `style.css` line 95 says it fades at the end; the CSS does not do that. (b) `.card .pin` (bottom -9 px) adds about 12 px of scrollable overflow, so the cards look scrollable when they are not. Seen in paper and blue, smooth and still. | error. Toggle top and bottom cue classes from JS using the real scroll position, ignoring the pin (for example `scrollHeight - clientHeight > 14` after excluding `.pin`, and hide the bottom cue when `scrollTop + clientHeight >= scrollHeight - 2`). Remove the static radial layers.
- all overflowing phone cards | P | The cue is bright coral, about 9 px high, and sits on the last text line, so it reads as an underline cutting the text. Visible, but harsh, most on the blue sheet. | improve. Use a fainter colour (for example 35 to 40 percent of `--amt`) or a short fade over 26 px with no line.
- card 02 | L and P | The equation "= 0.45 = 45%" is still at opacity 0.70 at u 0.85 and reaches 1.0 at about u 0.95 (`fade(p, .7, .15)` ends at p 0.85). The scene is not finished at the usual stop point. | improve. Use `fade(p, .6, .15)` so it completes by p 0.8.
- card 00 | L and P | "phrasebook" sits on the counter's edge and blue box, with a bright highlight; on the phone it sits on the counter line. | improve. Move the label clear of the counter line, or give it a sheet-coloured backing.
- card 00, 03 | P | Stamp "sheet 3201A" (top right of the sheet) overlaps the top right of the tile block. Card 08 P: caption "what this picture shows: words you know" runs into the stamp. | improve. Lower the tile block or move the caption on the phone.
- card 03 | P | Read cell "the plain ones" (14 characters) wraps to 2 lines after the lock. Card 08 P: "words known" wraps to 2 lines. Card 05 P: "Common words" label wraps. Readable, not broken. | improve. Use "plain ones", "known words" or shorter labels.

## Checked clean

Items asked for in this re-check:

1. Guess card 03 after the lock: laptop 1280x800, blue and paper, smooth: full explanation visible (paper post-lock viewed full size, "Guess again" visible, feedback ends about 15 px above the card's bottom edge). Lock button reachable before the pick: yes (choices, textarea and lock all inside the card at rest on laptop). Phone: see the error above (explanation and lock need an inner scroll).
2. Scroll cue: see the error above. Gone on laptop (no cue; the rule is inside the 900 px media query). On phone it appears on all cards, not only overflowing ones.
3. "unread before 1822" on card 06: viewed full size on laptop blue (under hieroglyphs and Demotic, legible, not clipped) and phone blue and paper (10 px, small but legible, not clipped). Hatching on both hatched bands drawn.
4. Hatching on every sheet: DOM check shows a unique pattern id per scene (`phhatch-window-window`, `phhatch-tiles-tiles`, and the stone scene's hatch), no duplicate ids on the page. Hatch rects on the visible sheet reference their own sheet's pattern (11 per window and tiles card). Seen drawn on blue and paper, laptop and phone.
5. Header family 32: header reads "World languages · The Phrasebook", matching catalog family 3200. Family number not printed.
6. Both sheets, both motion modes, sideways scroll and script errors:
   - Sideways scroll: none. Document width equals the viewport at 1280 and 390 px in all four configurations (paper smooth and blue still on both sizes, plus the default blue smooth).
   - Script errors: none (pageerror list empty). Console shows only blocked font requests from my own test route.
   - Motion: the Still option was clicked; I did not read back the stored setting, so treat the still check as "clicked, looked the same as smooth in the stills".

Card by card, what I viewed:

- Laptop, blue smooth: all 10 cards, from contact sheet; full size for 00, 02, 03 pre-lock (03g), 06, 07.
- Laptop, paper smooth: cards 00, 01, 03 post-lock, 04, 05, 06, 07, 08, 09 (contact sheet grids at full resolution; 02 not viewed).
- Laptop, blue still: cards 00, 02, 05, 08 (grid).
- Phone, blue smooth: all 10 cards (full size for 00, 03g, 05, 06, 08; grid for the rest).
- Phone, paper smooth: all 10 cards in grids (03 in pre-lock, post-lock and bottom-of-card states, full size strip).
- Phone, blue still: all 10 cards in grids (03 in post-lock and bottom-of-card states).

## Not covered

- Laptop, paper: card 02 not viewed; card 03 pre-lock state not viewed on paper.
- Laptop, still: cards 01, 03, 04, 06, 07, 09 not viewed (contact sheets only for the rest).
- Phone, still: full-size view of 00 and 03 not taken (grid only).
- Motion state of the Still option not confirmed by reading the stored setting.
- Paper sheet at 1280 was viewed at grid scale for most cards, not at full size.
- Second point inside animated cards: only card 02 was measured at two points (u 0.85 and 0.95). The other animated cards were viewed at one point (u 0.85) plus the card-3 states.
- Tracked scroll cue at the top edge of phone cards: not measured separately.

## Log

Logged as QA-FIX (blocked).
