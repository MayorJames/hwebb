# 4201 What happened, and how do we know: page QA (final re-check after the phone scroll cue)

**Verdict:** blocked

Scope: the phone scroll cue (`src/page/style.css` line 96, `.card` background layers, inside the 900px media query), card 01 wrong-guess feedback at 1280x800 and the lock on phone, hatching, sideways scroll, script errors. Guess lock used: `{"1":"letter"}`. Nothing was fixed.

Build state: `learning-web.html` (23:10) is newer than `src/page/style.css` (23:03), `src/page/engine.js` (22:35) and `src/pages/4200/4201.js` (22:37). `build.py` not run.

Checks run:
- `tests.py answers 4201`: 132 of 132 pass.
- `tests.py pages`: 4201 "cards 11 sheets 4", ERRORS none.
- `tests.py shots 4201 --lock '{"1":"letter"}'`: ERRORS none. Files: `shots/4201-L-00..10.png`, `shots/4201-L-01g.png`, `shots/4201-P-00..10.png`, `shots/4201-P-01g.png`. Note: the `01g` shot is taken before the lock, so it does not show the wrong-guess feedback.
- My own runs (scratchpad `qa4201-r2/`, 2x device scale): all 11 cards at L and P, Blue and Paper, Smooth and Still, with a wrong lock on card 01 and measurements of every card's visible box, overflow and text rectangles. Close-ups and post-lock shots are in `scratchpad/qa4201-r2/out/`.

## Problems

1. **card 01 | L (1280x800) | wrong-guess feedback cut at the card's bottom edge; no cue (error).** After "3 m: the letter" the card's visible box is 584 px tall and its content is 677 px. At rest (scrollTop 0) 93 px of content is hidden. The feedback's text runs 71 px below the card's visible bottom: line 1 ("Not quite. One record is one witness. A writer") is partly cut (about 17 px of its box is below the edge), and lines 2 and 3 ("may have a reason to bend it, and an eyewitness may misremember. More detail is not more proof.") are fully hidden. The card does not scroll by itself on laptop. The scroll cue does not show at all at this width, because the cue rules sit in the 900px media query. Confirmed on the shot `scratchpad/qa4201-r2/out/L-blue-smooth-01-locked.png`, and the same on paper.
   - Fix: shorten the wrong-answer feedback to about two lines at 1280 px (for example "Not quite. One record is one witness. More detail is not more proof."), or raise the guess card's max height to fit the feedback. Also move the scroll cue out of the 900px query, or give laptop the same cue.

2. **card 01 | P (390x844) | before the lock, the textarea and the "Lock in my guess" button are below the card's visible edge (error).** The card's visible box ends at 496 px. The textarea is 56 px cut, and the lock button sits 115 px below the edge, so a phone reader must scroll inside the card to reach the lock. The lead paragraph is about 9 lines and option 3 is near the edge. Seen in `scratchpad/qa4201-r2/out/P-blue-smooth-01-prelock.png`.
   - Fix: shorten the lead paragraph and option 3 ("Neither alone. Find a second record.") so the options, textarea and lock fit in the card at 390 px. Or make the phone card taller for guess cards.

3. **card 01 | P | after the lock the card scrolls itself to 137 px and the feedback is still cut (error).** At that point 86 px of feedback text is below the visible edge. The top line of the stem ("…water stood 3 metres (3 m) up the mill") is cut by the top cue. The feedback only reads in full after scrolling to the end (scrollTop 239, feedback fully visible). `scratchpad/qa4201-r2/out/P-blue-smooth-01-locked.png`, same in paper (`P-paper-still-01-locked.png`).
   - Fix: the same text cut as problem 1 for phone. Or scroll the card so the feedback's first line is at the top, not the end.

4. **card 01 | P | the decorative pin lands on the textarea placeholder (improve).** The `.card .pin` chevron sits at the bottom edge of the card's scrolled content, so before the lock it sits over "Because…" and after the lock it sits over "Be|cause" in the placeholder.
   - Fix: hide `.pin` in the phone media query (`.card .pin{display:none}`), or anchor it to the top of the card.

5. **cards 02 and 05 | P | the pin also lands on body text at the end of a scroll (improve).** Card 02 at the end: the chevron sits on "So ask" (over "ask"). Card 05 at the end: it sits on "October" (over "Octo").
   - Fix: as problem 4.

6. **Scroll cue on fitting cards 00 and 09 | P | a faint coral haze shows on the bottom edge where nothing is hidden (improve, the brief says the cue must be gone where the card fits).** Card 00 and 09 overflow by 13 px, which is padding; no text is hidden. The bottom glow is still visible on the top shots (`P-blue-smooth-00-top.png`, `P-blue-smooth-09-top.png`, and the paper tops of 00). The cue does fade at the end of a long card (card 05 end and card 02 end show no bottom glow), so the mechanism works; only fitting cards are wrong.
   - Fix: only show the bottom layer when `scrollHeight > clientHeight + 16` (the padding), for example with a class set by the engine, or lower the radial glow's opacity to 0 when no text is hidden.

7. **Cue strength | P blue and paper | the glow is a bright, saturated 9 px band over the text (improve).** Where a card really overflows the band is clearly visible, sitting over body text (card 02 top, card 01 after the lock). On paper it reads as a red-orange bar. It is not harsh in the sense of large, but it is loud for a small cue.
   - Fix: mix the glow toward the card colour (about 50%), or make it 6 px tall, so it reads as an edge and not a highlight.

8. **Phone text still hidden behind the scroll on cards 02 to 08 and 10 (improve; the cue marks it, it does not fix it).** Hidden text at rest, measured as the lowest text line below the visible edge: card 02 101 px, card 03 24, card 04 24, card 05 152, card 06 50, card 07 24, card 08 75, card 10 24. Cards 00 and 09 have no hidden text.
   - Fix: copy trims for card 05 (152 px), card 02 (101 px) and card 08 (75 px), or a taller phone card for those. This is the engine or copy call, not the cue's.

## Hatching

Still draws. DOM check (lesson frame, all four sheets, L and P): the hatched shapes on cards 02, 04, 06 and 09 have `fill: url(#arhatch-wall)`, and the pattern exists with 2 children, in both Blue and Paper at both sizes. Visually: card 02 (diagonal hatch in the wall column, L and P), card 04 (small hatched tracing icon, L and P Paper), card 06 (hatched bar, sheet), card 09 (hatched "not kept" box, sheet). My DOM check found one url-filled shape per card it scanned, not the earlier round's count; the drawn result is what matters here.

## Sideways scroll and script errors

- No sideways scroll: 1280 page scrollWidth 1280; lesson frame 1246 of 1246. 390 page 390; lesson frame 388 of 388. All 8 combinations.
- No page errors: `pageerror` none in all 8 combinations. Console shows only the aborted font requests (`ERR_FAILED`) from my route.

## Not covered

- Phone cards 06 to 10 in Paper at full size: viewed only as measurements and the 6-up grid of paper tops, cards 00 to 05. Phone card 06 to 10 Paper tops not opened.
- Still mode at full size: P Paper Still card 01 locked only; card 00 to 10 Still checked by measurement only (the same overflow as Smooth), not by eye for the cue.
- L cards 02 to 10 at full size in this round: from the official shots (Blue, Smooth, p=0.85) only, seen in contact sheets (`scratchpad` 4201-L-a/b).
- Card 01 right-answer feedback: not checked (the lock used is the wrong answer).
- The `href="#node-001"` link found by the id check: not checked further.

## Checked clean

- Card 00: P Blue Smooth top (fits; haze noted in problem 6) and P Paper Smooth top grid; L Blue Smooth and L Paper Smooth full size. No text cut.
- Card 01: L Blue Smooth and L Paper Smooth after the wrong lock (problem 1); P Blue Smooth prelock, locked, locked-end (problems 2 to 4). P Paper Still locked (same as P Blue).
- Card 02: P Blue Smooth top and end; L Blue Smooth shot (scene and hatch clean). Phone text cut as problem 8.
- Card 05: P Blue Smooth end (pin, problem 5); L Blue Smooth shot clean.
- Card 09: P Blue Smooth top (fits; haze, problem 6).
- Cards 03 to 08 and 10 at phone: P Blue Smooth tops in the 6-up grid; text cut per problem 8. Scene clean at the sheet size.
- L cards 00 to 10 Blue Smooth: shots from the official run, clean in contact sheets; no text cut except card 01 (problem 1).
