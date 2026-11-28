# QA: 008 How big, how long, how heavy

Verdict: **minor fixes**

Checks run: `python tests.py answers 008` passed (184 of 184). `python tests.py pages` reports no errors (008 opens: 14 cards, 3 sheets). `python tests.py shots 008 --lock '{"2":"36"}'` ran with no script errors and no sideways scroll (my own run: scrollWidth 1246 at 1280 wide, 388 at 390 wide). `learning-web.html` (20:55:59) is newer than `src/pages/000/008.js` (20:54:12), so the build is current.

Note on the shots command: the card 2 shot it saves (`008-L-02g.png`, `008-P-02g.png`) is taken before locking, so it never shows the reveal. I locked 36 myself with a script in the scratchpad and photographed the reveal at both sizes.

The builder measured the phone fit in a stitched page 844 px high. In the real app the page sits in an iframe about 781 px high at 390x844, and that is what the shots use. The phone card box is then about 262 px of content, not 290. That is why the phone cards overflow here when the builder saw them fit.

## Problems (most visible first)

1. card 02 | P | error | The locked reveal is clipped. The card is capped at 62svh - 48 = 434 px, the content is 467 px, and the last line of the note is hidden. With 36 locked it reads "Not quite. It's 16. The pier didn't change, so a longer step means fewer" and the closing "steps: 24 ÷ 1.5 = 16." is cut off, so the numbers of the reveal are out of sight. The same 33 px overflow happens when 16 is locked (the "ok" note is about 100 characters as well). Paper and Still show the same. | Cut both notes to two lines (about 70 characters). `no`: "Not quite. It's 16: a longer step means fewer steps. 24 ÷ 1.5 = 16." `ok`: "Yes, 16. A longer step means fewer steps: 24 ÷ 1.5 = 16." Also "takes 1.5 times fewer" in `ok` is loose wording; the copy editor can fix it.

2. card 13 | P | error | The body is one paragraph of 8 lines. The box shows 6.5, so the last line ("is error.") is cut in half at the bottom edge and the card has to be scrolled inside. Content is 302 px against a 262 px box. | Cut it to about 6 lines (under about 200 characters). For example keep "unit, measure, metric system, SI" and "conversion, unit analysis, precision, error" in one short sentence each, and leave the full list to the sheet, which already defines every term.

3. card 03 | P | error | The readout cell "Mate 16 × 0.75 m" wraps as "16 × 0.75" over a lone "m". "Longer unit: fewer copies" (12 characters) wraps to two lines. | Use "16 × 0.75" with a label that carries the unit ("Mate, in m"), or "0.75 m". Shorten the last cell to "fewer".

4. cards 04, 05, 13 | P | improve | Other readout values over about 10 characters wrap: card 04 "shared rod" (the word "rod" drops to a second line), card 05 "the kilogram" (3 lines in the last cell), card 13 "unit analysis". Labels "Nautical miles" (08), "Pounds per litre" (11) and "Same for you?" (00) also wrap to two lines and push the value down. | "one rod", "a kilogram" or "the kilo", "analysis", "Sea miles", "Pounds / L", "Same?".

5. cards 00, 01, 04, 06, 07, 08, 09, 10, 11 | P | improve | Seven-line bodies overflow the phone box by about 26 px (scrollHeight 288 against 262). The last line sits flush on the bottom border, and the small white notch of the card's `.pin` is drawn over the text ("som|ething", "guides", "Manitoba", "times"). Cards 03, 05 and 12 (six lines) are fine. On a 375x667 phone (not a required size, I looked at it only to see how bad it gets) every card is cut by 2 to 4 lines, and scenes 07, 11 and 13 lose their last rows behind the readout. | Trim each phone body to six lines. Card 00: drop "That something is the unit." (the title card says it again). Card 01: merge to "Count the copies, like the gaps. 12 rods cover the pier: 12 m. His step is half a rod, so 24 steps." and shorten the first paragraph. Cards 06, 07, 08, 09, 10, 11: drop one sentence each.

6. card 08 | L and P | improve | The top bar of the hourglass sits on the "12 nautical miles" bracket line (laptop y about 186, phone y about 455), so the line runs behind the glass. | Move the glass about 15 px lower, or end the bracket short of the glass.

7. card 00 | L and P | improve | Two figures stand at the far end of the pier and neither has a label. The grey one is the harbor master the text names. A horizontal bar crosses the first head. | Label them "dockhand" and "harbor master", or draw the bar as arms below the head.

8. card 12 | L and P | improve | The dashed leader down from the rope end runs through the label "off by up to 0.05 m" (through "up to") and touches the top of "off by up to 0.005 m". | Stop the dashed line at the 10 cm dot, or shift those two labels about 60 px to one side.

9. card 06 | L and P | improve | The dashed connector down the left edge of the three rulers passes through the "0" labels and the first letter of the two captions ("the first 10 cm…", "the first 1 cm…"). | Start the connector at the ruler's bottom edge and end it above the caption, or move the "0" labels and captions 6 px to the right.

10. card 11 | L and P | improve | The last line "reports differ on who made the error" is still half faded at p = 0.85 (very faint on Paper) and is full only near p = 0.97. It is a muted line, so it is easy to miss. | Fade it in by p = 0.7 and use the ink colour with lower opacity, not the faint one.

11. cards 01, 03, 08, 09, 12 | L | improve | At 0.75 of the card's scroll these are still animating: 11 of 12 rods, 15 of 16 steps, 5 of 8 knots, the clock at 11:41, and the 1 cm row and last two lines in card 12. Card 04's rod and case (and card 10's last text row) arrive after 0.75. All are complete at 0.85, but the rule is about 0.8. | Shorten the animation windows by about 10 percent so each scene finishes by p = 0.8.

12. card 09 | L | improve | The shaded sector on the clock (how far the hour hand moved) has no label, and "2.5 as 2 / h 50 min" breaks between "2" and "h". | Label the sector "2 h 30 min" on the drawing. Use non-breaking spaces in "2 h 50 min".

13. card 10 | L and P | improve | The curved line leaving the tank ends in nothing and is unlabeled. The card text says "a tug", and no tug is drawn. About 190 px of the laptop scene (130 px on the phone) is empty below the text. | Label the line "fuel hose" or remove it, and say "a tank" in the text or draw a tug.

14. card 05 | L and P | improve | "As of 2026-11-28, light's speed fixes the metre" reads like a build stamp on a lesson card. | For the copy editor: "Today, the speed of light fixes the metre (since 1983)…". The date can stay in the sources.

15. cards 00, 01, 08, 09 (all scenes using `HB.water`) | L | improve | On the Paper sheet and in Still, the wave path in `HB.water` (`src/kits/harbor.js`, line 6) runs to W + 20 and then closes with `L W H`, so a thin dark diagonal sliver shows at the right edge of the water, and the left and bottom edges get a stroke. I saw it zoomed in card 08. It is a shared Harbor kit issue, not 008's own. | For the theme-designer: close the path at W + 20 (or clip it), and stroke only the wave line.

16. card 08 | L and P | improve | The readout "8 knots" (a rate) is highlighted coral, while the scene line "12 ÷ 1.5 = 8 … knots" is sky. The engine highlight is always coral, so nothing to change in the page unless the engine gets a colour option. | None needed, note only.

## Guess reveal (card 2, locked wrong with 36)

The numbers agree. The reveal note says 16 and 24 ÷ 1.5 = 16. Card 03 says 24 × 0.5 = 12, 16 × 0.75 = 12, 24 ÷ 1.5 = 16, and its scene shows 24 and 16 with "36 of the mate's steps would reach 27 m. The pier is 12 m." (36 × 0.75 = 27, correct). The phone shows "36 of his steps would reach 27 m. The pier is 12 m." on two lines. Faults: the clipping in problem 1, and on the phone "his steps" is ambiguous, because on this page "his" means the dockhand (card 00, 01, the scene captions). The auditor flagged the same line; use "the mate's steps" there (`008.js` line 123, the phone branch), which fits on two lines ("36 of the mate's steps" / "would reach 27 m. The pier is 12 m.").

## Not covered

- Cards 01, 04, 05, 06, 07 and 10 in Paper and in Still: not viewed (Blueprint and Smooth only). Paper and Still were viewed on cards 00, 02, 03, 08, 09, 11, 12 and 13.
- Phone, Paper + Still (`Ppaperstill`) was captured but not viewed. Phone Paper + Smooth, phone Blueprint + Still and laptop Paper + Still were viewed only as half-size contact sheets, not at full size.
- Laptop Blueprint + Smooth cards were viewed at full size at about p = 0.85 and, for cards 04, 09, 12 and 03, at p = 0.3 / 0.75 / 0.97 side by side. All 14 cards were seen at 0.3 and 0.75 on a contact sheet only. Phone cards were seen at 0.85 only, apart from cards 02 and 03 (also at 0.3).
- Fonts: Google Fonts are blocked in the test browser, so every scene uses a fallback serif. The real handwriting font is wider, so the scene paragraph wraps (card 08, 09, 11, 12, 13) may break differently.
- Real phone browsers (address bar changes the iframe height) and phones shorter than 844 px were not checked, apart from the one 375x667 look mentioned above.
- The right-answer path (locking 16) was measured, not viewed.
- Keyboard and screen-reader use were not tested.

## Checked clean (viewed at full size, no problem of its own)

- Laptop, Blueprint + Smooth: cards 01, 02 (unlocked guess card and the locked reveal), 03, 04, 07 and 13 have no layout problem (01, 03, 04 only have the late finish in problem 11).
- Phone, Blueprint + Smooth: card 02 before locking, and card 12 apart from problem 8. Every other phone card has at least one item above (mostly problem 5).
- Both sizes: no sideways scroll, no script errors. Colour roles are right (amounts coral, sky for the rate lines, unknowns dashed with "?", as on the other Harbor pages, which have no hatch pattern).
