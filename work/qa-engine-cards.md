# Engine QA: scroll cue and card scroll after locking a guess

Pages: 2701 (guess card 02, wrong value `neither`), 3201 (guess card 03, wrong value `hear`), 4201 (guess card 01, wrong value `letter`). Card numbers are 0-based, as in `tests.py shots`.
Build: `learning-web.html` 23:28:51, newer than `src/page/engine.js` (23:28:51.75) and `style.css` (23:21). Not rebuilt.
Method: Playwright Chromium, real mouse clicks and wheel. Each guess card was reached the same way as `shots` (u=0.6), the wrong value was picked, Lock was clicked, then Guess again was clicked. Sizes 1280x800 and 390x844 (is_mobile). Sheets blue and paper. Motion Smooth and Still (24 runs). Every card on each page was scanned at its top, middle and bottom scroll positions, both before and after the guess flow, and the cue classes were compared with the text that really sits past each edge.

## Verdict
**minor fixes**

The engine changes do what was asked. The explanation sits inside the card after locking, the page does not move, and Guess again resets the guess. Two items are errors (a horizontal scrollbar on every card on laptop with classic scrollbars, and a clipped last line on phone card 00). The rest are improvements.

## Problems

1. **all cards | L | error** | Every card is 9 to 12 px wider inside than its box (2701 scrollWidth 447 against clientWidth 435 on card 02; cards 0 to 10 on 2701, and the other cards on 3201 and 4201 too). The cause is `.card .pin` at `right:-9px` inside the scrolling card. With classic scrollbars (not shown in headless screenshots, so I forced them on) a horizontal bar sits along the bottom edge of each card. Seen on 2701 card 02 at 1280x800 paper, sitting on the card's bottom border. | Move `.pin` out of the scrolling element (a sibling inside `.card`'s wrapper, or inside the padding with `right:0`), so that no card has horizontal overflow. Re-check with scrollbars visible.

2. **card 00 (2701 and 3201) | P | error** | The last line of the first card, "what this climb is for?", is cut about 2 px by the card's bottom edge (text ends 2 px below the visible box, the card has 26 px of scroll room, so the cue shows). Seen on 2701 paper and blue. 3201 card 00 measured the same (not viewed). The cue is right to appear, but a line is visibly clipped. | Shorten the card's copy by a few words, or add about 4 px to the phone card height so the last line clears. Then the cue should be absent at rest on phone. 4201 card 00 fits (no cue, no clip; viewed).

3. **card 02 (2701), card 03 (3201), card 01 (4201) | P | improve** | Once the guess card is scrolled, the pin tab (the small rotated square at the bottom-left, `bottom:-9px`) moves up with the content and sits on the "Because..." placeholder. Seen after Guess again on 2701 and after the lock on 3201 and 4201. | Same fix as problem 1: keep the pin outside the scroller so it stays at the card's visible bottom.

4. **card 02 (2701), card 03 (3201), card 01 (4201) | P | improve** | At rest, "Lock in my guess" starts about 44 px below the card's visible bottom edge (2701: lock top 539 px, card visible bottom 495 px). It is reachable (two 60 px wheel steps on the card, no page movement, lock then registers), but the only hint is the more-below cue. | Optional: move the Lock button above the "Because..." box on phone, or add a few words to the question saying to scroll down to lock.

5. **card 02 (2701), card 03 (3201), card 01 (4201) | P | improve** | After Guess again, the card keeps its scroll position on phone (110 to 137 px), so the first line of the question is cut at the top. On laptop the card goes back to the top, but only because its content gets shorter, not by design. | Consider setting the card's scrollTop to 0 on Guess again, so the question shows first. Trade-off: Lock then needs a small scroll.

## Results against the five checks

1. **Scroll cue.** Verified by measurement on every card at top, middle and bottom positions, and by view on 2701 L blue, 2701 L paper, 2701 P blue and paper, 3201 P blue and paper, 4201 P blue, 4201 L paper, and card 00 phone on 2701 paper and 4201 paper.
   - Laptop: every non-guess card fits, and no cue shows at any position. On each guess card the cue shows below before locking, above after the explanation is scrolled into view, both in the middle, and not at the bottom.
   - Phone: non-guess cards fit except card 00 (see problem 2). The cue appears and disappears with scrolling on the guess cards, as expected.
   - Paper: the cue is a soft coral band on the edge. Not harsh in the views I checked.
   - Stale cue: the cue on card 00 was correct again when I scrolled back to it after the guess scene changed (no false cue on return). The only false cue is the one in problem 2.
2. **Explanation after locking.** Hidden px after the lock, all 24 runs: 0 above and 0 below, at both sizes, both sheets, both motions, and all three guess cards.
   - Before the fix, 4201 was 71 px hidden on laptop and 86 px on phone. Now 0.
   - Before the fix, 3201 card 03 was hidden on phone. Now 0 (card scrolled 118 px, explanation at 381 to 483 px in a visible window of 61 to 495 px).
   - 2701 card 02 on phone: the lock is still below the card at rest (problem 4). After two wheel steps it is inside the card, and the explanation then sits at 278 to 483 px.
3. **Guess again.** Picks clear (choices enabled, aria-pressed false), Lock is disabled, Guess again is hidden, and the explanation is removed. Laptop: card back to scrollTop 0. Phone: card stays at 110 to 137 px with the choices in view (problem 5). Viewed on 2701 P blue and 3201 P blue.
4. **Page jump.** Main-page and iframe scroll change on the lock click and on Guess again was 0 in every run.
5. **Sideways scroll and errors.** Page scrollWidth 1246 against 1280 (laptop) and 388 against 390 (phone), so no page sideways scroll. Card-level sideways overflow is problem 1. No script errors in any run.

Checked the lock on 2701 (laptop) more closely: the card grows from 512 to 584 px tall when the explanation appears (card bottom from 612 to 684 px). It is a layout change inside the card, not a page jump. Intended, I think, but worth knowing.

## Not covered
- Visual check of 3201 laptop (blue and paper, before and after the lock), 4201 laptop blue, 4201 phone paper after the lock, and 3201 card 00 on phone. Measured only.
- Still motion: measured only (the numbers match Smooth). No screenshots in Still.
- Non-guess cards other than card 00: cue checked by numbers only, not by eye.
- Scene content after the reveal. On 4201 (laptop and phone) the guess-card scene shows the mill wall with "letter" and "memoir" labels and no marks, both before and after the lock. I did not check whether the next Watch card draws the 3 m and 6 m marks. That is the scene's job, not the engine change, so I did not chase it, but someone should look.

## Checked clean
- 2701 card 02, laptop, blue and paper: explanation fully visible after lock, cue above only, no page movement. Viewed (blue and paper).
- 2701 card 02, phone, blue and paper: explanation visible after lock; Guess again clean; reached the lock by scrolling the card. Viewed (after lock, after Guess again, and before lock on paper).
- 3201 card 03, phone, blue and paper: explanation visible after lock; Guess again clean. Viewed (after lock and after Guess again on blue; after lock on paper).
- 4201 card 01, laptop, paper: explanation visible after lock, cue above only. Viewed. Before-lock view also checked.
- 4201 card 01, phone, blue: explanation visible after lock. Viewed.
- 4201 card 00, phone, paper: fits, no cue, no clip. Viewed.

## Files
- Results: `/tmp/claude-0/-home-user-hwebb/0143f9b9-78bf-5f74-b602-d75dde2464ac/scratchpad/qa_engine_results.json` (Smooth) and `.../scratchpad/qa_engine_results-still.json` (Still).
- Screenshots: `/tmp/claude-0/-home-user-hwebb/0143f9b9-78bf-5f74-b602-d75dde2464ac/scratchpad/` (files named `<code>-<L|P>-<sheet>-<motion>-<1pre|2locked|3again|4...>.png`, plus `c0-*.png` and `bars-2701-L-paper.png`).
- Scripts: `/tmp/claude-0/-home-user-hwebb/0143f9b9-78bf-5f74-b602-d75dde2464ac/scratchpad/qa_engine.py`, `.../qa_card0.py`, `.../qa_bars.py`.
- Nothing was logged, nothing in `src/`, `shots/` or the docs was touched.
