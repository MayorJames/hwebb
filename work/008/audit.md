# Audit: 008 How big, how long, how heavy

Auditor: fact-auditor. Date of audit: 2026-11-28. `python tests.py answers 008`: 184 of 184 pass (re-run by me).

**How I worked.** I read `src/pages/000/008.js` and `008.check.py`, then recomputed every number in my own scratch script (`.../scratchpad/derive008.py`, not the page's functions). I ran the page in node with my own harness (`.../scratchpad/run008.js`) to read the strings and the ruler drawing. WebFetch could not resolve any host in this session (DNS failure for every site), so I opened sources with `curl` through the session proxy and read the text with a small extractor. Hosts I could not open are marked below with the reason and what I relied on instead.

## Verdict: fix before publishing

Every headline number (24, 16, 36, 12 m, 1,200 cm, 12,000 mm, 39.37 ft, 8 knots, 14.8 km/h, 12:10, 2,500 L, 10,100 kg, 3.5 m, 28 m) is right. Two statements are wrong or misleading, and two sources do not say what the page uses them for. All are small edits.

## Errors (most serious first)

| # | Where | Page says | Should say | How I checked | Label |
| --- | --- | --- | --- | --- | --- |
| 1 | Reveal scene, phone width, after a wrong guess is locked (`pRows`, line 123) | "36 of his steps would reach 27 m." (and "24 of his steps would reach 18 m.") | "36 of the mate's steps would reach 27 m." Everywhere else on the page "his" is the dockhand (card 2 "His step is half a rod", readouts "His step", "His steps 24"). 36 of the dockhand's steps reach 36 x 0.5 = 18 m, not 27 m. | Ran the scene in node at W=340 with the guess locked: text is `36 of his steps would reach 27 m.` At W=656 it says "the mate's" (correct). 36 x 0.75 = 27; 36 x 0.5 = 18. | error |
| 2 | Card 12 (Gimli), gimli scene "loaded: about 10,100 kg", readout "Loaded 10,100 kg" | "It took on about 10,100 kg of the 22,300 kg it needed" | "It ended up with about 10,100 kg aboard (of the 22,300 kg it needed)". 10,100 kg is the total in the tanks, not what was added. 7,682 L (6,169 kg) were already aboard and the crew added 4,917 L (about 3,950 kg). | Wikipedia Gimli Glider (opened): "a total fuel load of only 22,300 lb (10,100 kg) rather than the 49,170 lb (22,300 kg) that were needed". My arithmetic: (7,682 + 4,917) L x 0.803 = 10,117 kg; 4,917 x 0.803 = 3,948 kg. | error |
| 3 | Card 11 (tug) | "A litre weighs 0.8 kg (a made-up round number)." | "A litre of this fuel weighs 0.8 kg". Card 7, four cards earlier, says a litre of water is about 1 kg. Without "of this fuel" the two cards disagree about what a litre weighs. The scene's sense check ("less than 1 kg, so more litres than kilograms") also leans on the water rule. | Read cards 7 and 11 in order. | improve |
| 4 | Card 4 reveal | "Many children say more pieces means longer, so 36 is a fair instinct." | The "so" does not follow. The children finding (if it says what the summary says) is about rows of equal length with different counts, not about a longer step needing a bigger number. Either cut the sentence, or use the confirmed claim: "A longer step feels like it should give a bigger number, so 36 is a fair instinct", with the Alberta source (confirmed: smaller unit gives larger numeric measure). | NAP page could not be opened (see sources). The check at line 319 only tests that the word "many" is used. | improve |
| 5 | defs scene readout "Last object: the kilogram" | "Last object" | NIST says the units for mass and temperature were both still tied to physical objects (a metal cylinder, a sealed glass cell of water) until the same day, 20 May 2019. "Last metal bar" or "Last cylinder" is safe; "last object" is not. The scene sentence "the last unit tied to a metal cylinder" is fine. | NIST SI-redefinition page (opened): "until May 20, 2019, several - such as the units for mass and temperature - were still tied directly in some way to physical objects". | improve |
| 6 | defs scene, 1983 row | "how far light goes in 1/299,792,458 of a second" | add "in empty space (a vacuum)". The BIPM wording is "light travels in vacuum". | BIPM history page (opened). | improve |
| 7 | Card 9 | "nautical miles (sea miles)" | No source uses "sea miles" (Wikipedia Nautical mile and Knot pages, opened, do not). The gloss is the builder's. Cut it, or replace with "(a sea distance, 1,852 m each)", which the speed scene already states. | grep of both pages: 0 hits. | improve |
| 8 | speed scene (ship drawn moving left to right) | Ship drawn with its wheelhouse at the right end (kit `HB.ship`, deck house at 62-82% of length), moving right, log line trailing left | On a real ship the bridge is aft, so this reads as sailing stern first. | Read `harbor.js` ship(). The kit states no heading convention, and no other page sets one. | improve, unverified (settled by a kit convention from theme-designer) |

## Contradictions between cards

- Cards 7 and 11: "a litre is about a kilogram of water" against "A litre weighs 0.8 kg" (fix 3 above).
- The pronoun "his" changes referent: dockhand (cards 1, 2, readouts), mate (guess `ok` text "His step is 1.5 times as long"), unclear (phone note, error 1).
- No numeric contradictions. The 12 m pier, 24 and 16 steps, 0.5 m and 0.75 m steps, ratio 1.5, 1,200 cm, 12,000 mm, 39.37 ft, 8 knots, 14.8 km/h, 12:10 and the Gimli figures agree between every card text, scene, readout, label and practice answer I compared.
- Terms used before the page defines them: "kilogram" (card 6, defined in card 7), "rood" (card 5, never defined), "NIST" and "uncertainty" (names scene; the drawer glosses uncertainty later).

## Unchecked numbers and weak checks

The page reuses one setup, so most numbers are checked. Gaps:

| Shown | Why it is not covered | Suggested line |
| --- | --- | --- |
| Metric scene captions "the first 10 cm, zoomed: ticks are 1 cm", "the first 1 cm, zoomed: ticks are 1 mm", and the three rulers' tick counts | Only the "1 metre = 100 cm" caption and the summary line are tested. I counted: each ruler draws 11 ticks, spacing 57.6 px, 3 long ticks (at W=656), so the zoom ratios are right. | `ok('the first 10 cm, zoomed: ticks are 1 cm' in mc and 'the first 1 cm, zoomed: ticks are 1 mm' in mc, '008 metric zoom captions')` and, from the drawn lines, `ok(tick_counts == [11, 11, 11], '008 each ruler draws 11 ticks: 0..100 by 10, 0..10 by 1, 0..1 by 0.1')` |
| Heading of card 10 ("2.5 hours") | Body is checked, heading is not. | `ok(cards[9][4] == f'{g_(dur_h)} hours', '008 card 10 heading')` |
| `outro` names "110 Very big, very small" and "801 Where, how fast, how fast that changes" | Not compared with the catalog. They match today (I checked `src/catalog`). | read the catalog JSON and `ok(title in page['outro'], ...)` for each of the 008 `nearby` codes |
| "a pound is about 0.45 kg" | Checked as `0.45`, no source. | add a source (see below) |

Weak checks:

| Line | Problem | Replacement |
| --- | --- | --- |
| 181: `abs(float(ft12 * FOOT) - 12) < 1e-9 and ...` | `ft12 = PIER / FOOT`, so times `FOOT` gives `PIER` for any foot. It cannot fail. | `ok(Fr(12) * Fr(254, 100) / 100 == FOOT, '008 a foot is 12 inches of 2.54 cm = 0.3048 m')` |
| 144-147: phone note built as `f"{lock} of his steps would reach {reach} m"` with `reach = lock * MATE` | The check restates the page's wording, including the wrong pronoun (error 1), so it passes while the sentence is false. | `ok(all("%s of the mate's steps" % lock in J('pier','reveal',W=w,g=lock) for w in (656, 340) for lock in ('36','24')), '008 locked note names the mate at both widths')` |
| 312-316: `claims` | Only tests that a URL fragment appears in `sources`, so a link that does not carry the claim still passes (NIST TN 1297 intro, NZMaths below). | `ok(any('nist-tn-1297-appendix-c' in u for u in srcs), '008 NIST policy sentence is cited from Appendix C')` and replace the NZMaths entry |
| 233: `mul(KG, inv(per_litre)) == LITRE` | True by construction of the unit algebra. The claim is about the real model (cancellation), so acceptable; the 1,600 line next to it is the real test. | none |

Other checks I looked at and find sound: pacing (24, 16, 12), 27 m and 18 m overshoot, the 8-knots-in-28-s cross-check (8.001 knot spacings), the 1/129 coincidence (128.57 against 128.60), the clock hands read from the drawing, the Gimli chain from 7,682 L (10,117 kg), the 5,000-length rounding sweep.

## Sources

Hosts: WebFetch failed for all hosts (DNS). `curl` through the proxy worked except where stated.

| Claim | Source | Status | Note |
| --- | --- | --- | --- |
| Many children judge the row with more pieces as longer | NAP, Mathematics Learning in Early Childhood, App. B (nap.edu/read/12519/chapter/17) | weaker, unverified | Host blocked by the proxy (403). A search excerpt confirms only the setup: Inhelder, Sinclair and Bovet (1974) showed two rows of matches, same length, different counts. The result is not in what I could read. To settle it, open the chapter and find the sentence after the setup. The claim also does not support "so 36 is a fair instinct" (error 4). |
| Smaller unit gives a bigger number | Alberta Grade 2 Planning Guide (learnalberta.ca) | confirmed (via search excerpt) | Host blocked (403). The search excerpt quotes: "There is an inverse relationship between the size of the unit of measure and the number of units used... if you use a smaller unit of measure, the numeric measure will increase." |
| Sixteen men's left feet make a rood (woodcut in Köbel's book, 1500s) | MAA Convergence, Köbel's Geometrei | confirmed (via search summary) | old.maa.org returns 521 (down). Summaries: Huffman 2019 shows the 1535 title page and a 1608 edition; the woodcut "determin[es] a unit of measure called a 'rood' by lining up the feet of 16 men"; Swetz and Katz: "sixteen men leaving church on a Sunday". "From the 1500s" holds for the book (1535). |
| Left feet of 16 men as they left church | Cornell Digital Library ss:39357745 | confirmed (via search record title) | curl returned an empty 202. Record title: "Man measuring the left feet of 16 men lined up as they left church defined a 'Rod.'" |
| 1791: French Academy of Sciences set the metre as 1/10,000,000 of pole to equator, through Paris | Britannica, metre | weaker | Britannica returns 403 to scripts. Its summary (search) credits the Academy; the Academy's commission reported 19 March 1791 and the National Assembly adopted it 26 March. Wikipedia Metre (opened, not cited on the page): "In 1791 the French National Assembly declared the metre would be one ten-millionth of the distance from the equator to the North Pole along a great circle through Paris." The page's "set out" is defensible but credits only one of the two bodies. Suggest "the French Academy of Sciences proposed, and the National Assembly adopted" or "In 1791 France set out". |
| Same 1791 claim | National Geographic, Meter defined | unreachable | curl gets a 404 page shell; a search lists the URL as "Mar 30, 1791 CE: Meter Defined". Note NIST (opened) says the metre was "one ten-millionth of the distance from the North Pole to the equator" but gives no date or body. |
| Metre fixed by light in 1983, 1/299,792,458 s | Physics World; BIPM history of the metre | confirmed | Physics World (opened): "in 1983, when the BIPM decided to redefine the metre in terms of the speed of light... 1/299,792,458 seconds". BIPM (opened): "replaced in 1983 by the 17th CGPM (Resolution 1) with a definition referenced to the distance that light travels in vacuum in a specified interval of time" (the fraction is on Physics World only). "As of 2026-11-28" present. |
| Kilogram tied to a constant of nature in 2019 | NIST SI redefinition; Physics World | confirmed | NIST (opened): "Before May 20, 2019... This cylinder of platinum-iridium"; Physics World: kilogram defined with the Planck constant in 2019. See improve 5 on "last". |
| A litre of water is about a kilogram | NIST Kilogramme des Archives | confirmed | Opened: the grave of 1793 was the mass of a litre of water; the 1799 "kilogram of the archives" followed. Wikipedia Litre (opened): "almost exactly one kilogram... no longer exact". |
| A 10 cm cube is a litre, 1,000 cm3 | Britannica, litre | unreachable | Britannica 403. Confirmed instead on Wikipedia Litre (opened): "1 dm3, 1000 cm3... 10 cm x 10 cm x 10 cm". Suggest citing Wikipedia Litre or the BIPM SI brochure. |
| kilo = 1,000, centi = 1/100, milli = 1/1,000 | BIPM SI prefixes | confirmed | Opened: kilo 10^3, centi 10^-2, milli 10^-3. |
| A foot is exactly 0.3048 m | NIST (us-surveyfoot page) | confirmed | Opened: "1 foot = 0.3048 meter exactly"; 1959 refinement. |
| 1 nautical mile = 1,852 m | Wikipedia, Nautical mile | confirmed | Opened: "1,852 m"; international nautical mile set in 1929 at Monaco. |
| Log line, knots 47 ft 3 in apart, 28 s glass; 1 knot = 1.852 km/h | Wikipedia, Knot (unit) | confirmed, with a note | Opened: "Knots tied at a distance of 47 feet 3 inches (14.4018 m)... 28-second sand-glass is the currently accepted timing", "20 1/4 inches per second or 1.85166 km/h", "1.852 km/h exactly". The same sentence also mentions a 30-second glass, so the page's "in one common form" hedge is needed and present. |
| Same, second source | Britannica, knot | unreachable | Britannica 403. No page claim rests on it alone. |
| Sixties go back to Sumer and Babylon | Live Science, why 60 minutes | confirmed | Opened: "The use of 60 began with the Sumerians"; "It is not known exactly why". Babylon appears for 360 degrees and astronomy. The page's "thought to" is the right hedge. |
| "Teaching guides list that slip" (2.5 h read as 2 h 50) | NZMaths node 2077 | mismatch | The URL now serves the NZMaths home page (a notice about ending licence funding), and the PDF link serves the same page. A search excerpt says the article warns about decimals against clock minutes: 3.59 then 3.60, but 3:59 then 4:00. That is a related slip, not "2.5 as 2 h 50". NRICH 3103 (opened) is about a decimal clock where 2.5 "hours" is 2 hours 50 decimal "minutes", so it does not support the claim either. Reword to "Teaching guides warn that decimal hours and clock minutes get mixed up", and find a live source. |
| Gimli: 22,300 kg needed, 1.77 not 0.803 | Royal Society of Chemistry | unreachable | edu.rsc.org returns a human-verification page. All its numbers are confirmed on Wikipedia (below). |
| Gimli: 1983, ran out of fuel, 1.77 pounds/litre, about half the fuel | CBC Archives | confirmed | Opened: "On July 23, 1983"; "1.77 pounds/litre, not the all-metric 0.8 kg/litre"; "half the fuel it needed". CBC says ground crew loaded the fuel; Wikipedia says the captain did the calculation, so "reports differ on who made the error" is accurate. |
| Gimli: 22,300 lb is 10,100 kg, less than half | Wikipedia, Gimli Glider | confirmed | Opened: "22,300 kg of fuel was required", "7,682 liters... already", "0.803 kg/L", "1.77... lb/L", "4,917 litres", "total fuel load of only 22,300 lb (10,100 kg)", "45%". See error 2 on "took on". |
| NIST: a result is complete only with a statement of its uncertainty | NIST TN 1297, Introduction | mismatch (the sentence is on another page) | The cited Introduction (opened) says the policy "is set forth in... Appendix C" and does not contain the sentence. Appendix C (https://www.nist.gov/pml/nist-tn-1297-appendix-c-nist-technical-communications-program, opened, 200) says: "A measurement result is complete only when accompanied by a quantitative statement of its uncertainty." The TN 1297 pages are marked "no longer being updated", so write "since 1992, NIST's policy" (the Introduction dates the policy to October 1992). |
| "(sea miles)" | none | none | See improve 7. |
| 1 pound = 0.4536 kg ("about 0.45 kg") | none | none | Add a source, for example the NIST unit-conversion tables. |
| Harbor master, dockhand, mate, tug | fiction | n/a | Labelled as story. "Made-up" labels are present for the tug fuel and the rope. |

## Wording (at most five)

1. Card 5: "a 'rood' set from 16 men" never says a rood is a length, and the next scene says "one agreed rod" (card 2 says "rod" too). Say "a length called a rood" and keep rood and rod apart.
2. Card 6 uses "kilogram" and "a constant of nature" before card 7 defines the kilogram; add "(mass)" or move the 2019 clause.
3. Practice 3 answer: "the rope trap again". Nothing on this page is a rope trap (it is 002's rope question). The page's own trap is the Remember card: "the posts trap again".
4. Guess `ok` text: "takes 1.5 times fewer" is ambiguous ("times fewer" reads as a subtraction to many readers). Say "takes fewer of them: 24 ÷ 1.5 = 16".
5. Names drawer and scene: "unit: the length you count copies of" is narrower than the page (mass, time, speed are units too). Card 14 says "what you count copies of". Use "the thing you count copies of". The names scene also uses "NIST" and "uncertainty" with no gloss.

## Confirmed

Re-derived and right: 12 m / 0.5 m = 24, 12 / 0.75 = 16, ratio 1.5, 24 x 1.5 = 36, 36 and 24 mate steps = 27 m and 18 m; 12 rods; 12 posts have 11 gaps; 1 m = 100 cm = 1,000 mm, 1 km = 1,000 m, 10 cm cube = 1,000 cm3; 12 m = 1,200 cm = 12,000 mm = 39.37 ft (39 ft 4.44 in); 12 nm / 1.5 h = 8 knots = 14.816 km/h (shown 14.8); 47 ft 3 in = 14.4018 m, 8 knots in 28 s runs 8.001 spacings, 28 s = 1/129 h, 14.4 m = 1/129 nm; 9:40 + 2.5 h = 12:10, slip 12:30; 2,000 / 0.8 = 2,500, 2,000 x 0.8 = 1,600; 22,300 lb = 10,115 kg (about 10,100), 0.803 kg/L = 1.770 lb/L, Gimli chain from 7,682 L; 3.47 m reads 3, 3.5, 3.47 and is off by up to 0.5, 0.05, 0.005 m, 3.5 m = 350 cm good to 5 cm; practice 240 cm and 8 crates, 12 knots and 22.224 km/h, 28 m = 2,800 cm (trap 30 m); clock hand angles and the arc direction; metric ruler zoom ratios (11 ticks each); outro titles against the catalog; "As of 2026-11-28" matches today.
