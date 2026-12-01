# 2701 build notes

## Files written
- `src/pages/2700/2701.js` (page, three scenes: `steps`, `notes`, `parts`)
- `src/pages/2700/2701.check.py` (90 checks)
- `work/2701/assets.md`, `work/2701/build.md`; one cell edited in `work/UNVERIFIED.md` (row 2701-2, as asked)

## Results
- `python build.py --check`: no errors ("61 built (48 page files)").
- `python tests.py answers 2701`: 90 of 90 pass. The check runs the page in node and covers every card, readout and scene label, the crowd (12 = 5 + 4 + 3, from a simulation, with the strokes counted in the drawing), Smart's seven parts, tread heights read back out of the drawn path, all dates and attributions, the exact Marx quote and the absence of the rest of the passage, phone readout lengths, and a text-box check (inside the sheet, no overlaps) at 340x420, 340x300, 340x235, 520x500, 656x640 and 1000x700.
- Scenes were also rendered to PNG in a scratch folder (blueprint and paper) and looked at by eye. The real page (scroll, cards, engine) was NOT opened in a browser: no `shots`, `web`, `pages`, `split` or `scale` runs.

## For `tests.py shots`
- Guess card index: **2** (0-based; id `2701-who`). Wrong value to lock: **neither** (the tempting one). Example: `--lock '{"2":"neither"}'`. `believer` is the other wrong value.

## Departures from the research note
1. **Card order.** Research put "two voices" (card 3) before the guess. That card says the believer's account counts and outsiders can describe the same climb, which gives away the answer ("both"). Order is now: hook, three notes, guess, reveal, two voices, tally, parts, Durkheim, names, breaks, try. All eleven cards and their content are kept.
2. **Marx.** Only the two-sentence line is quoted (per your instruction), with the 1843/February 1844 dating and the Jolin and O'Malley credit "as quoted on Wikipedia, translations differ". The research note's first passage sentence is not quoted; one clause before it is paraphrased ("a sign of real suffering and also a protest against it"). Not on the page: McKinnon, Smith, Boer, Kim Il Sung, Novalis, Heine, the 1,000-copy print run, the 1930s note, laudanum quote beyond "widely used as a medicine". Lenin is named as repeating the line (opened source). The aside says readers take the line "more than one way" without naming the readings. The full-passage request is in UNVERIFIED row 2701-2.
3. **Emic/etic hedge.** The opened Wikipedia page says "Some researchers use etic to refer to outsider accounts and emic to refer to insider accounts". The Names card says "Some researchers call..." and adds the Pike, Harris and others line. The research table did not hedge it.
4. **Guess "no" text.** The engine takes one wrong-answer text, so the two research "why" texts (neither, believer) are merged into one. The reveal scene adds a one-line note naming the pick.
5. **Ofsted/Church Times** appears once, on the reveal card, hedged: "The Church Times reports that in 2021 Ofsted ... warned ... can lead pupils to doubt religion's credibility". The source list says we could not open it. Row 2701-1.
6. **Plain names for Smart's parts** are mine (what is taught, stories told, rules for living, what is done, what people feel, groups and leaders, things and places). The real names come on the Names card. The mapping of the picture onto three parts (the climb = ritual, board = institutional, basin and steps = material) is ours and is called "our own mapping" in the code only; the card text states it as what "shows" on the steps.
7. **Notice board** stands by the hall door, not at the foot, so it fits beside the basin group on phones. The shoe rack and bell are drawn on full-size pictures only (bell on desktop only). The small picture beside the parts has a board at the foot and no rack, bell or figures.
8. **Card 8 (Durkheim)** glosses "the sacred" as "things set apart" (Durkheim's own phrase in the quotation on the opened Wikipedia page). The "essence" and "communal living" sentences are attributed to Durkheim. No Marx or timeline on this card.
9. **Try vs Practice 3** overlap by design (both ask for three lines). The Try card is "in your head, which line would you have to ask for?"; Practice 3 is writing them out with a model.

## Needs the conductor (not mine to edit)
- **Engine bug for 4-digit codes.** `src/page/engine.js` `buildPage` uses `gC()[+P.code[0]]` for the family hue, name and tag. For `2701` that reads family index 2 (Algebra, 200), not 27. The header and `--hue` will be wrong until the engine looks the family up by code (family = code up to the last two digits, in the catalog's CLASSES array). This is the first 4-digit page, so it has not shown before. Please check the header at the review gate.
- `insideList` (Inside this theme) reads `THEME_TOPICS['2701']`: build.py provides it; not tested here.

## Unsure about
- Card heights on phones: the Breaks card (two paragraphs plus the Marx aside, about 140 words) will scroll inside its card on a phone. I kept the aside short but did not cut it.
- The hall's inside is the background colour (kit design); I saw it dark on blueprint and cream on paper in my renders.
- Scene fonts in my renders were a fallback, not Architects Daughter; text widths are estimated at 0.56 em per character (as the kit does), so the real font may be a little wider. The check uses the same estimate.
- 2701-1, -2 and -6 stay open (see UNVERIFIED). Rows 2701-3 and -4 are not relied on. No new rows added.

## Fix pass (one round, from audit.md and qa.md)
Changed in `src/pages/2700/2701.js`:
- Card 3 (reveal): Ofsted line now follows the Church Times summary: "said a lack of attention to the nature of knowledge can lead pupils to doubt religion's credibility. Its example is treating science as factual and religion as opinion." Hedges ("reports", "can") kept; the source label still says we could not open it.
- Intro: no longer credits Smart with "describe what is done...". Now: "it takes no side on whether religious claims are true. He also said describing is only part of the job." (matches Wikipedia and the Breaks card.)
- Breaks aside: "an expression of real suffering and a protest against it"; "Laudanum, an opium medicine, was widely prescribed then". Laudanum source label changed to match. Smart source label: "agnostic about whether religious claims are true".
- Durkheim card, scene note and aria label: "the emotional security of living together". The pointer now reads "Marx's line, on the Breaks card, is one of these."
- Try card: "Usually" -> "Often" (unsourced generalisation, audit wording item 5).
- Guess card: lead cut to one short paragraph (the question stays in the heading). On a 262 px phone window the card still overflows (it holds three long options, the box and the lock); trimming only removes one line, so the lock probably stays below the fold. A real fix needs shorter options or a scroll cue, which is the engine's.
Changed in `2701.check.py` (now 117 checks, all pass): deleted `GO = TOTAL - BASIN - SIT` source-text check and `1843 < 1844`; names label check now tests `<plain> is <real>` for all seven; Ofsted check tests "in 2021 Ofsted" plus the new wording; added intro, notes/insider readouts, insider card, Pike 1954 drawer, Durkheim wording, Laudanum label, and a per-source phrase check against saved excerpts in `work/2701/sources/` (Church Times not checkable). The 9-source count check is kept only as a pairing with a Smart link.
Left alone: cards 05 and 06 "hatched" wording (shared hatch-id bug, conductor fixes in the engine); audit 6 (card 6 "our own mapping" wording) not changed because it sits in the same sentence as "Four are hatched"; Marx translation credit/year (UNVERIFIED 2701-2); work/UNVERIFIED.md; QA improve items 4-11 (scene layout and phone card length; not asked in this pass).
Still open: Ofsted wording rests on a search summary (2701-1), Durkheim primary not opened (2701-6).
