# Research and page plan: 008 How big, how long, how heavy

Chosen by `python tools/pipeline.py next 3`: first in the priority list (kit: harbor). It unlocks 1201, 1301, 1305, 1306, 1601, 1701, 1801, 1803, 1807, 1808, 1901 to 1904 and more. No `work/008/status.md` existed, so it was not in flight.

**How sources were checked.** WebFetch could not open `en.wikipedia.org` or `llis.nasa.gov` in this session (the hosts do not resolve; they would have to be allowed in the session's network settings). I did not try other hosts by another route. Every source below was therefore read as a **search summary**, and I cite a source only where at least two search results summarised it or the same claim. "Exactly what the source says" below means the summary wording, not a page I read. The fact-auditor should open each link.

---

## 1. Node

| Field | Value |
| --- | --- |
| Code | 008 |
| Title | How big, how long, how heavy |
| Real name | Units and measurement |
| Family and setting | 000 Symbols and reasoning, **The Harbor** (pier, posts, dockhand, crates, ships, tide gauge) |
| Builds on | 002 How many? (counting, "count the gaps, not the posts") |
| Nearby | 110 Very big, very small; 801 Where, how fast, how fast that changes |
| Page tier | **Tour** (theme). The page teaches the core idea once. The engine adds "Inside this theme" from the catalog `topics` (comparing directly, everyday units, metric units, time, mass and volume, converting, precision and error, compound units (speed), checking with units). The page must not teach them as lessons. |
| Spelling | `harbor`, `metre`, `litre` (the majority in `src/pages`: harbor 55 against harbour 3, metre 145 against meter 15). |

## 2. Core idea

A measurement is a count of copies of an agreed unit, so the same thing gets a bigger number in a smaller unit, and a number without its unit says almost nothing.

It is one idea, not two nodes. Converting, checking with units and rounding all follow from "count of units". The nine topics are its branches.

## 3. Remember card (from 002)

- **Question:** 12 posts stand in a row along the pier. How many gaps are there between neighbouring posts?
- **Choices:** 12 (0), **11 (1)**, 13 (0).
- **Explanation:** Count the gaps, not the posts: 12 posts have 11 gaps. Measuring counts gaps too.
- Catalog form: `['002', '12 posts stand in a row along the pier. How many gaps are there between neighbouring posts?', [['12', 0], ['11', 1], ['13', 0]], 'Count the gaps, not the posts: 12 posts have 11 gaps. Measuring counts gaps too.']`
- Basis: 002's own practice problem (12 posts, 11 gaps).

## 4. Hook

**Object:** the pier and the dockhand (family setting). No symbols, no unit names yet.

**On screen:** A new dockhand paces the pier from the start post, one step at a time. A footprint appears at each step and a tally counts up to **24**. At the end a board over his head says "24". The harbor master's board beside him says "24 what?" The pier's real length is not shown. Readout: Steps 24; Length ?; Counted in "his steps"; Same for you? ?.

**Point:** he counted correctly and the number still tells you nothing. A count needs the thing it counts.

## 5. Guess

**Setup (before the lock):** The tall mate's step is one and a half times as long as the dockhand's. Same pier. How many of the mate's steps does it take to walk it?

No metres are shown in the guess, so the reader works from the ratio alone. The scene shows the dockhand's 24 steps and a dashed, empty "?" row for the mate.

| Option value | Label | Role |
| --- | --- | --- |
| `36` | 36 steps | **Tempting wrong.** Longer step, so a bigger number (24 × 1.5). |
| `16` | 16 steps | **Right.** 24 ÷ 1.5. |
| `24` | 24 steps | Second wrong. "Same pier, same count." |

- `id: 'stride'`, `correct: '16'`, scene reads `G['008-stride']`.
- **ok:** "Yes, 16. His step is 1.5 times as long, so the same pier takes 1.5 times fewer: 24 ÷ 1.5 = 16."
- **no:** "Not quite. It's 16. The pier didn't change, so a longer step means fewer steps: 24 ÷ 1.5 = 16."
- **Scene note when the wrong value was locked** (reveal step, like 007):
  - `36`: "36 of the mate's steps would reach 27 m. The pier is 12 m." (36 × 0.75 = 27)
  - `24`: "24 of the mate's steps would reach 18 m. The pier is 12 m." (24 × 0.75 = 18)

**Documented misconception.** The evidence is about children, and the page must say so.

| Source | What it says (search-summary wording; page not opened) |
| --- | --- |
| National Academies, *Mathematics Learning in Early Childhood* (2009), Appendix B "Concepts of Measurement" (https://www.nap.edu/read/12519/chapter/17) | Cites Inhelder, Sinclair and Bovet (1974): children shown two rows of matches of equal length but different counts; **many children judged the row with more matches to be longer**. Count is mistaken for size. |
| Alberta Education, Grade 2 Planning Guide: Measurement (https://www.learnalberta.ca/content/mepg2/html/pg2_measurement/index.html; activity file `step3cactivities7.doc`) | States there is an inverse relationship between the size of the unit and the number of units used; "if you use a smaller unit of measure, the numeric measure will increase". Activities have students estimate their second count and check whether it moves the right way. |
| Varsity Tutors, "Compare Measurements Using Different Units" (https://www.varsitytutors.com/practice/subjects/2nd-grade-math/help/compare-measurements-using-different-units) | Lists the typical error as reversing the relationship: predicting that a longer unit needs more of them. (A practice site, the weakest of the three.) |
| NRICH, "Bigger or smaller?" (https://nrich.maths.org/6146) | Converting cm to m makes the number smaller, because more small units are needed to make up the same length. (A teaching task; supports the right answer.) |

**Wording the page may use:** "Many children say the row with more pieces is longer." Do **not** say "common" or "adults often" (no source says that for adults). Do not say "most". The 24 option is not sourced as a documented misconception; it is a natural second distractor.

## 6. Cards plan

12 cards, 3 sheets. Marked: **GUESS** = card 3, **TRY** = card 9, **BREAKS** = card 11, **NAMES** = card 12. Voice: common words, short sentences, second person. Phone cards carry two short paragraphs at most.

| # | Scene | Step | Weight | Tag | Heading | What the text must say |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | pier | hook | 1.5 | The scene | Twenty-four what? | The new dockhand walks the pier and calls "Twenty-four." The harbor master asks, "Twenty-four what?" A count needs the thing it counts. He counted his own steps. Measuring is counting copies of something. That something is the unit. |
| 2 | pier | unit | 1.4 | The idea | Count the copies | You can't hold a pier next to a dock across the harbor, so you count copies of something you can carry. Hold two crates side by side and you can just see which is longer; a rod lets you compare things that can't meet. Lay a 1 metre rod from the zero post, end to end, no gaps, no overlap. Count the copies, like the gaps in the Remember question. 12 rods cover the pier: 12 metres. His step is half a rod, so 24 steps. |
| 3 | pier | guess | 1 | Your guess first | A longer step | **GUESS.** The tall mate's step is one and a half times as long as the dockhand's. Same pier. How many of the mate's steps? Options 36, 16, 24 (section 5). |
| 4 | pier | reveal | 1.4 | Longer unit, fewer copies | Same pier, fewer steps | The mate's steps are laid out: 16 of them. Number times unit gives the length: 24 × 0.5 m = 12 m and 16 × 0.75 m = 12 m. The pier didn't change, so when the unit grows the number shrinks (24 ÷ 1.5 = 16). Many children say the row with more pieces is longer, and it is an easy slip to make. Picking 36 or 24 comes from a fair instinct. |
| 5 | units | agree | 1.3 | Agreeing | Whose foot? | Steps and feet differ from person to person, so two harbors got two answers. People agree on one length so strangers get the same number. A woodcut in Jacob Köbel's surveying book shows a "rood" fixed by lining up sixteen men's left feet as they leave church (hedged: a picture of a method, not proof of practice). In 1791 the French Academy of Sciences set the metre as one ten-millionth of the way from the North Pole to the equator through Paris. As of 2026-11-28, the metre comes from the speed of light (since 1983) and the kilogram from a constant of nature (since 2019): units no longer hang on a metal bar. |
| 6 | units | metric | 1.3 | Metric | Tens all the way down | Metre, then hundredths (centi-), thousandths (milli-), thousands (kilo-): 1 m = 100 cm = 1,000 mm; 1 km = 1,000 m. Each step is a multiply or divide by 10, 100 or 1,000. The metric system ties length, volume and mass together: a crate 10 cm on each side holds 1,000 cubic centimetres, one litre. A litre of water weighs about one kilogram. Time is the odd one out (card 9). |
| 7 | units | convert | 1.5 | Converting | The same pier in new units | The same 12 m pier is 1,200 cm, 12,000 mm and about 39.4 feet. Smaller unit, bigger number. Convert by multiplying by a fraction that equals one: 100 cm over 1 m. The metres cancel: 12 m × 100 cm / 1 m = 1,200 cm. A foot is exactly 0.3048 m, so 12 m ÷ 0.3048 m per foot = 39.37 feet. Quick check: a foot is shorter than a metre, so the number must grow. |
| 8 | units | speed | 1.3 | Units with "per" | Knots | A unit can be made of two units: distance per time. A ship that goes 12 nautical miles in an hour and a half: 12 ÷ 1.5 = 8 nautical miles per hour, 8 knots. The name comes from the log line: a rope with knots tied along it, thrown over the stern while a 28-second sand glass runs; the knots that run out are the speed. In one common form the knots are 47 ft 3 in (about 14.4 m) apart, and 28 s is the same share of an hour that 14.4 m is of a nautical mile (1,852 m). 8 knots is 14.8 km/h. |
| 9 | check | try | 1.2 | Try it | 2.5 hours | **TRY.** A ship starts unloading at 9:40 and needs 2.5 hours. When does it finish? Clocks count in sixties, not tens, so 0.5 hour is 30 minutes. 9:40 + 2 h = 11:40; + 30 min = 12:10. Not 12:30, which comes from reading 2.5 as "2 hours 50". Sixties are a habit thought to go back to Sumer and Babylon (see 004). |
| 10 | check | fuel | 1.4 | Checking | Let the units check you | Carry the units through every step. A tug needs 2,000 kg of fuel; a litre of this fuel weighs 0.8 kg (made-up round number, label it). 2,000 kg ÷ 0.8 kg per litre = 2,500 litres: kg cancels, litres is left. Multiply instead and you get 1,600 with units of kg times kg per litre, which means nothing. Sense check: a litre weighs less than a kilogram, so you need more litres than kilograms. Real case: in 1983 an Air Canada Boeing 767 was fuelled using a pounds-per-litre factor (1.77) where kilograms per litre (0.803) was needed. It took on about 10,100 kg of the 22,300 kg it needed, ran out of fuel in the air and glided to a landing at Gimli, Manitoba. Say "reports differ on who made the error"; do not blame one person. |
| 11 | check | fuzz | 1.3 | Where the picture stops | Every measure is rounded | **BREAKS.** Counting crates is exact; measuring never is. The last rod never fits exactly. A rope end that is really 3.47 m reads 3 m on metre marks, 3.5 m on 10 cm marks and 3.47 m on 1 cm marks. A reading is only as fine as the smallest mark, off by up to half a mark. Converting doesn't help: 3.5 m = 350 cm, still only good to 5 cm. The tidy numbers earlier (a pier of exactly 12 m) were for the drawing. NIST's policy is that a result is complete only with a statement of its uncertainty. |
| 12 | check | names | 1.1 | Now the real names | Units and conversion | **NAMES.** The real names, plain name first (section 10). |

Sheets: `[['pier', '008A'], ['units', '008B'], ['check', '008C']]`.

## 7. Scenes needed

All new drawing pieces are **one-offs drawn in the page**, so the builder is not blocked on the kit. Pieces that other pages in the family may want later are marked "kit candidate".

The Harbor kit has no hatch pattern. Draw the unknown as a dashed outline with "?" (as 002 does for the ropes).

**Scene `pier` (sheet 008A; steps hook, unit, guess, reveal)**

| Piece (setting's words) | Kit or one-off |
| --- | --- |
| Water under the pier (`HB.water`) | Kit, exists |
| Pier deck with planks and legs (`HB.planks` with `legs`) | Kit, exists |
| The start post marked 0 (`HB.post`) | Kit, exists |
| Dockhand, walking; the tall mate drawn larger (`HB.dockhand`) | Kit, exists |
| Brackets for lengths (`HB.bracket`) | Kit, exists |
| Footprint marks, one per step | One-off (small ovals) |
| A wooden measuring rod with end ticks and a half-way tick, 12 laid end to end | One-off (kit candidate) |
| A dashed row with "?" for the unknown count | One-off |

**Scene `units` (sheet 008B; steps agree, metric, convert, speed)**

| Piece | Kit or one-off |
| --- | --- |
| Sixteen foot marks of different lengths in a row, heel to toe (made-up lengths; label "drawing, not data") | One-off |
| A locked case on the pier post holding the standard rod | One-off |
| A ruler with m, cm and mm ticks that zooms in | One-off (kit candidate) |
| A 10 cm crate marked "1 litre" (`HB.crate`) | Kit, exists |
| Three counting rows over one bracket: rods, 10 cm blocks, feet | One-off (reuses the rod drawing) |
| Strike-through of cancelled units (`txt` + `seg`) | Engine helpers |
| A ship with water (`HB.ship`, `HB.water`) | Kit, exists |
| A log line with knots trailing astern, and a sand glass | One-off |
| A distance bracket and a time bracket (`HB.bracket`) | Kit, exists |

**Scene `check` (sheet 008C; steps try, fuel, fuzz, names)**

| Piece | Kit or one-off |
| --- | --- |
| A clock face with two hands and an arc from 9:40 to 12:10 | One-off (kit candidate) |
| A ship unloading crates (`HB.ship`, `HB.crate`) | Kit, exists |
| A fuel tank with a pump and a dial; unit-cancelling lines of text | One-off |
| A rope end against a ruler marked three ways (1 m, 10 cm, 1 cm) | One-off |
| A bracket for the "off by up to half a mark" interval (`HB.bracket`) | Kit, exists |
| The names list (text only, like 002's `names` step) | Text only |

**What moves with `p` (finish by p = 0.8):**
- `hook`: the dockhand walks and footprints tally to 24.
- `unit`: 12 rods drop in one by one, labelled 1 to 12 in the gaps.
- `guess`: static; the "?" row is dashed.
- `reveal`: the mate's 16 steps fill in; both brackets read 12 m.
- `agree`: the foot marks line up and add into one rod.
- `metric`: the ruler zooms m, cm, mm.
- `convert`: the three rows count up and the units strike out.
- `speed`: the ship moves; knots pay out of the line.
- `try`: the clock hands sweep 9:40 to 12:10.
- `fuel`: the unit lines cancel one by one.
- `fuzz`: the three mark sizes appear in turn.

## 8. Numbers to compute

One setup throughout: a **12 m** pier, a dockhand's step of **0.5 m** and a mate's step of **0.75 m**. All values were recomputed in Python while drafting this plan.

| Where shown | Value | Formula and inputs |
| --- | --- | --- |
| Remember | 11 gaps | 12 posts − 1 |
| Card 1 readout and hook | 24 steps | 12 m ÷ 0.5 m |
| Card 2 | 12 rods | 12 m ÷ 1 m |
| Card 2 | his step is ½ rod | 0.5 m ÷ 1 m |
| Card 3 setup | mate's step 1.5 × his | 0.75 m ÷ 0.5 m = 1.5 |
| Cards 3 and 4 (right answer) | 16 steps | 12 m ÷ 0.75 m = 24 ÷ 1.5 |
| Card 4 | 12 m both ways | 24 × 0.5 = 12 and 16 × 0.75 = 12 |
| Card 4 note, locked 36 | 27 m | 36 × 0.75 |
| Card 4 note, locked 24 | 18 m | 24 × 0.75 |
| Card 4 | wrong 36 | 24 × 1.5 |
| Card 6 | 1 m = 100 cm = 1,000 mm; 1 km = 1,000 m | prefix definitions (NIST, BIPM) |
| Card 6 | crate 1,000 cm³ = 1 litre | 10 × 10 × 10 |
| Card 7 | 1,200 cm; 12,000 mm | 12 × 100; 12 × 1,000 |
| Card 7 | 39.37 ft (39 ft 4.4 in) | 12 ÷ 0.3048 = 39.3701; 0.3701 × 12 = 4.44 in |
| Card 7 | 12 m × (100 cm ÷ 1 m) = 1,200 cm | unit factor equal to 1 |
| Card 8 | 8 knots | 12 nautical miles ÷ 1.5 h |
| Card 8 | 14.816 km/h (shown 14.8) | 8 × 1.852 |
| Card 8 | knot spacing 14.40 m | 1,852 m × 28 ÷ 3,600 = 14.404 |
| Card 8 | 47 ft 3 in = 14.4018 m | 47.25 × 0.3048; 0.018% below 14.4044 |
| Card 8 | 8 knots run out in 28 s ⇒ 14.8 km/h | 8 × 14.4018 = 115.2 m; ÷ 28 = 4.115 m/s; × 3.6 = 14.81 |
| Card 9 | 12:10 | 9:40 + 2 h 30 min |
| Card 9 | wrong 12:30 | 9:40 + 2 h 50 min |
| Card 10 | 2,500 litres | 2,000 ÷ 0.8 |
| Card 10 | wrong 1,600 | 2,000 × 0.8 |
| Card 10, Gimli | needed 22,300 kg | per sources |
| Card 10, Gimli | got 22,300 lb ≈ 10,115 kg, shown "about 10,100 kg" | 22,300 × 0.45359237 |
| Card 10, Gimli | about 45% of what was needed | 10,115 ÷ 22,300 = 0.4536 |
| Card 10, Gimli | 1.77 lb/L is 0.803 kg/L in pounds | 0.803 × 2.2046 = 1.770 |
| Card 11 | 3.47 m reads 3 / 3.5 / 3.47 | round to 1 m, 0.1 m, 0.01 m |
| Card 11 | off by at most 0.5 m, 0.05 m, 0.005 m | half a mark |
| Card 11 | 3.5 m = 350 cm, good to ±5 cm | 3.5 × 100; 0.05 m = 5 cm |

**Cross-check values** (the check file may confirm them, the page need not show them):
- Gimli, from the RSC and Wikipedia summaries: 7,682 L aboard; 7,682 × 0.803 = 6,169 kg; to add: (22,300 − 6,169) ÷ 0.803 = 20,089 L; crew added 4,917 L. Only the 4,917 figure rests on one source set, so the page does not show it.
- Total 22,300 ÷ 0.803 = 27,771 L needed.

## 9. Practice

**1. Worked.** A plank is 2.4 m long. (a) How many centimetres is that? (b) How many 30 cm crates laid end to end match it?
- Steps: (1) Centimetres are smaller than metres, so expect a bigger number. (2) 2.4 m × 100 cm / 1 m = 240 cm. (3) 240 cm ÷ 30 cm per crate = 8 crates.
- **Answer: 240 cm; 8 crates.**

**2. Finish it.** A ferry goes 18 nautical miles in 1 hour 30 minutes. What is its speed in knots, and in km/h (1 knot = 1.852 km/h)?
- Steps shown: (1) 1 h 30 min is 1.5 hours (30 minutes is a half, not 0.30). (2) 18 ÷ 1.5 = 12 knots. (3) 12 × 1.852 = ___ (blank).
- **Answer: 12 knots; 22.224, so about 22.2 km/h.**

**3. Yours** (mixes in 002). A harbor wall has 15 posts in a row, 2 m apart. How long is the wall from the first post to the last, in centimetres?
- **Answer: 15 posts have 14 gaps; 14 × 2 m = 28 m = 2,800 cm.** The trap is 15 × 2 = 30 m, which counts posts, not gaps.

## 10. Names

| Plain name first | Real name | First appears |
| --- | --- | --- |
| The length you count copies of | **Unit** (of measurement) | Card 1 (plain), real name on card 12 |
| Walking a rod end to end | **Measuring**; the count is the **measure** | Card 2 (plain), card 12 |
| The ten-based family of units | **Metric system**; metre (m), centimetre (cm), millimetre (mm), kilometre (km), litre (L), kilogram (kg) | Card 6 |
| Hundredth, thousandth, thousand | **Prefixes** centi-, milli-, kilo- | Card 6 |
| The fraction that equals one, like 100 cm over 1 m | **Conversion factor** | Card 7 (plain), card 12 |
| A unit made of two units, like miles per hour | **Compound unit** or **rate unit**; knot (kn) | Card 8 |
| How fine your smallest mark is | **Precision** | Card 11 (plain), card 12 |
| How far off a reading can be | **Error** or **uncertainty** | Card 11 (plain), card 12 |
| Carrying units through every step to check | **Unit analysis** (dimensional analysis) | Card 10 (plain), card 12 |
| Today's agreed set of units | **SI** (International System of Units) | Card 12 only |

## 11. Breaks

The picture is "a measurement is a whole number of copies". It stops at the edge of the last copy. The last rod never fits exactly, so every reading is rounded to the smallest mark and is off by up to half a mark. Changing the unit changes the digits, not how well you measured. (Optional third sentence if room: not every conversion is a multiply, because Celsius and Fahrenheit do not share a zero. Left out of the card by default; see Open questions.)

## 12. History

Each line is a claim as it will appear on the page.

| Claim as it will appear | Source URL | What the source says (under 25 words) | Hedge needed |
| --- | --- | --- | --- |
| A woodcut in Jacob Köbel's German surveying book shows how a "rood" was fixed: sixteen men leaving church, left feet lined up heel to toe. | https://old.maa.org/press/periodicals/convergence/mathematical-treasure-jacob-kobel-s-geometrei ; https://old.maa.org/press/periodicals/convergence/mathematical-treasures-jacob-kobels-geometry ; https://digital.library.cornell.edu/catalog/ss:39357745 | Woodcut shows a "rood" set by lining up the feet of 16 men; Cornell: left feet of 16 men as they left church. | "shows" a method. Say "a book from the 1500s". Do not date the woodcut 1522: summaries tie it to the 1535 and 1608 editions. |
| In 1791 the French Academy of Sciences set the metre as one ten-millionth of the distance from the North Pole to the equator through Paris. | https://www.britannica.com/science/metre-measurement ; https://education.nationalgeographic.org/resource/meter-defined ; https://en.wikipedia.org/wiki/Metre | Defined by the French Academy of Sciences in 1791 as 1/10,000,000 of the quadrant from pole to equator through Paris. | Say "set out as". The 1799 platinum bar came from a survey. The exact 1791 day varies (26 or 30 March); the page says "1791" only. |
| As of 2026-11-28 the metre is defined from the speed of light (since 1983): the distance light travels in 1/299,792,458 of a second. | https://physicsworld.com/a/the-evolution-of-the-metre-how-a-product-of-the-french-revolution-became-a-mainstay-of-worldwide-scientific-collaboration/ ; https://www.bipm.org/en/history-si/metre | In 1983 the metre was defined through the speed of light: distance light travels in vacuum in 1/299,792,458 s. | `as of 2026-11-28`. Only the Physics World summary carried the text; the BIPM page was listed but not summarised. Auditor should open it, or drop the line. |
| On 20 May 2019 the kilogram was tied to the Planck constant instead of a metal cylinder. | https://www.nist.gov/si-redefinition/introduction-redefining-worlds-measurement-system ; https://www.nist.gov/news-events/news/2018/11/historic-vote-ties-kilogram-and-other-units-natural-constants | From May 20, 2019, the kilogram is defined by the Planck constant; the prototype was the last physical artifact in the SI. | `as of 2026-11-28`. Say "no longer the definition", not "destroyed". |
| The metric system was built so a litre of water weighs about a kilogram. | https://www.nist.gov/node/1338201 ; https://en.wikipedia.org/wiki/Litre | Platinum Kilogramme des Archives (1799) was made to match a litre of water at about 4 °C; a litre of water is almost exactly 1 kg at maximum density. | "about". The link is no longer exact by definition. |
| A litre is a cube 10 cm on each side: 1 L = 1 dm³ = 1,000 cm³. | https://www.britannica.com/science/litre ; https://en.wikipedia.org/wiki/Litre | A litre is a special name for a cubic decimetre, equal to 1,000 cubic centimetres. | None. |
| Kilo- is a thousand, centi- a hundredth, milli- a thousandth. | https://www.bipm.org/en/measurement-units/si-prefixes ; https://www.nist.gov/node/428761 | NIST and BIPM tables list kilo 10³, centi 10⁻², milli 10⁻³. | None. |
| 1 foot is exactly 0.3048 m (the 1959 international agreement). | https://www.nist.gov/pml/us-surveyfoot ; https://wikipedia.com/wiki/International_yard | NIST: 1 foot = 0.3048 meter exactly; the 1959 agreement set the yard at exactly 0.9144 m. | None. Never use the old US survey foot (retired 2022). |
| A nautical mile is exactly 1,852 m (set at an international conference in 1929); a knot is one nautical mile per hour, exactly 1.852 km/h. | https://en.wikipedia.org/wiki/Nautical_mile ; https://www.iala.int/wiki/dictionary/index.php/Nautical_mile ; https://en.wikipedia.org/wiki/Knot_(unit) | Monaco conference set the international nautical mile at exactly 1,852 m; the knot is one nautical mile per hour, 1.852 km/h. | None. |
| The word "knot" comes from the knotted log line; in one common form the knots are 47 ft 3 in (14.4 m) apart and timed with a 28-second glass. | https://en.wikipedia.org/wiki/Knot_(unit) ; https://www.britannica.com/science/knot-measurement ; https://en.wikipedia.org/wiki/Chip_log | Knots 47 feet 3 inches (14.4018 m) apart timed with a 28-second glass; Britannica gives about 14.4 m. | "In one common form". Bourne (1574) used a half-minute glass, and spacing varied. |
| Clocks count in sixties, a habit thought to go back to the Sumerians and Babylonians; no one knows for certain why 60. | https://www.livescience.com/44964-why-60-minutes-in-an-hour.html ; https://www.scientificamerican.com/article/experts-time-division-days-hours-minutes/ ; https://britannica.com/topic/sexagesimal-number-system | Sumerians developed base 60 around 2000 BC; Babylonians used it for astronomy; why 60 was chosen is unclear. | "is thought to"; "no one knows for certain". Links to 004's Babylon card. |
| On 23 July 1983 an Air Canada Boeing 767 (Flight 143) ran out of fuel in the air after fuel was worked out with 1.77 (pounds per litre) where 0.803 kg per litre was needed. It had about 10,100 kg of the 22,300 kg needed, and landed at Gimli, Manitoba. | https://edu.rsc.org/download?ac=11193 ; https://www.cbc.ca/archives/when-a-metric-mix-up-led-to-the-gimli-glider-emergency-1.4754039 ; https://en.wikipedia.org/wiki/Gimli_Glider ; https://en.wikipedia.org/wiki/Metrication | RSC: needed 22,300 kg, used 1.77 not 0.803. Wikipedia (Metrication): got 22,300 lb (10,100 kg), less than half. | "reports differ on who made the error" (ground crew, maintenance crew, flight crew). Do not name or blame anyone. The 4,917 L figure is not shown. |
| NIST's policy is that a measurement result is complete only with a statement of its uncertainty. | https://www.nist.gov/pml/nist-tn-1297-measurement-uncertainty-1-introduction ; https://www.nist.gov/pml/pubs/tn1297/index | A result is complete only when accompanied by a quantitative statement of its uncertainty. | "NIST's policy says". |
| Teaching resources list decimals of an hour being mixed up with clock minutes (3.59 is followed by 3.60 as a decimal, but 3:59 by 4:00 on a clock). | https://nzmaths.co.nz/node/2077 ; https://nzmaths.co.nz/sites/default/files/FractionsAndDecimalsOfAnHour.pdf ; https://nrich.maths.org/3103 | NZMaths: potential confusion, as decimals run 3.59, 3.60 but clock time runs 3:59, 4:00. NRICH: 12.50 is not 0.5 h after 12.00. | "teaching resources list", not "common". |

**Optional extra** (not in the card plan; use in the outro if room): NASA's Mars Climate Orbiter (1999) was lost after one team's file gave thruster data in pound-force seconds where newton-seconds were expected; the board named this the root cause. Sources: https://sma.nasa.gov/docs/default-source/safety-messages/safetymessage-2009-08-01-themarsclimateorbitermishap.pdf ; https://physicstoday.aip.org/news/mars-climate-orbiter-lost ; https://nssdc.gsfc.nasa.gov/planetary/text/mco_pr_19991110.txt. Hedge: "the board's root cause", contributing factors also named.

## 13. Sources

The build's `PAGE.sources` should draw from this list. Status key: `search summary only` means at least two search results summarised it, but I did not open the page. `unreachable` means a fetch was tried and failed.

| Source | Used for | Status |
| --- | --- | --- |
| National Academies, *Mathematics Learning in Early Childhood*, Appendix B (https://www.nap.edu/read/12519/chapter/17) | Guess misconception (children judge more pieces as longer) | search summary only (3 results) |
| Alberta Education Grade 2 Planning Guide: Measurement (https://www.learnalberta.ca/content/mepg2/html/pg2_measurement/index.html) | Inverse relation stated for teachers | search summary only (2 searches) |
| Varsity Tutors, Compare Measurements Using Different Units (https://www.varsitytutors.com/practice/subjects/2nd-grade-math/help/compare-measurements-using-different-units) | Typical error: longer unit needs more | search summary only (2 searches); weak source |
| NRICH, Bigger or smaller? (https://nrich.maths.org/6146) | Cm to m makes the number smaller | search summary only (1 search); supporting only |
| MAA Convergence, Köbel's Geometrei (https://old.maa.org/press/periodicals/convergence/mathematical-treasure-jacob-kobel-s-geometrei) and Köbel's Geometry (https://old.maa.org/press/periodicals/convergence/mathematical-treasures-jacob-kobels-geometry) | Sixteen-feet rood woodcut | search summary only (2 searches) |
| Cornell Digital Library, "left feet of 16 men" (https://digital.library.cornell.edu/catalog/ss:39357745) | Same woodcut, "left feet" | search summary only (1 search) |
| Britannica, Metre (https://www.britannica.com/science/metre-measurement) | 1791 definition | search summary only (2 searches) |
| National Geographic, Meter Defined (https://education.nationalgeographic.org/resource/meter-defined) | 1791 definition | search summary only |
| Wikipedia, Metre (https://en.wikipedia.org/wiki/Metre) | 1791 definition | unreachable (fetch); search summary only |
| Physics World, evolution of the metre | 1983 definition | search summary only (one article, listed twice) |
| BIPM, history of the metre (https://www.bipm.org/en/history-si/metre) | 1983 definition | listed in results, **not summarised**; auditor must open |
| NIST, SI redefinition (https://www.nist.gov/si-redefinition/introduction-redefining-worlds-measurement-system); NIST news 2018 (https://www.nist.gov/news-events/news/2018/11/historic-vote-ties-kilogram-and-other-units-natural-constants) | 2019 kilogram | search summary only (2 searches) |
| NIST, Kilogramme des Archives (https://www.nist.gov/node/1338201) | Litre of water and kilogram | search summary only |
| Wikipedia, Litre (https://en.wikipedia.org/wiki/Litre); Britannica, Litre (https://www.britannica.com/science/litre) | 1 L = 1,000 cm³; water about 1 kg | unreachable (Wikipedia fetch); search summary only |
| BIPM SI prefixes (https://www.bipm.org/en/measurement-units/si-prefixes); NIST prefixes (https://www.nist.gov/node/428761) | kilo, centi, milli | search summary only (2 searches) |
| NIST, U.S. survey foot (https://www.nist.gov/pml/us-surveyfoot); Wikipedia, International yard and pound | 1 foot = 0.3048 m | search summary only |
| Wikipedia, Nautical mile (https://en.wikipedia.org/wiki/Nautical_mile); IALA dictionary (https://www.iala.int/wiki/dictionary/index.php/Nautical_mile) | 1,852 m | unreachable (Wikipedia fetch); search summary only |
| Wikipedia, Knot (unit) (https://en.wikipedia.org/wiki/Knot_(unit)) | Log line, 47 ft 3 in, 28 s, 1.852 km/h | **unreachable** (WebFetch: host did not resolve); search summary only (2 searches) |
| Britannica, Knot measurement (https://www.britannica.com/science/knot-measurement); Wikipedia, Chip log (https://en.wikipedia.org/wiki/Chip_log) | Same; Bourne 1574 | search summary only |
| Live Science, Why 60 minutes (https://www.livescience.com/44964-why-60-minutes-in-an-hour.html); Scientific American (https://www.scientificamerican.com/article/experts-time-division-days-hours-minutes/); Britannica, Sexagesimal (https://britannica.com/topic/sexagesimal-number-system) | Base 60, Sumer and Babylon | search summary only (all in one search) |
| NZMaths, Fractions and decimals of an hour (https://nzmaths.co.nz/node/2077; https://nzmaths.co.nz/sites/default/files/FractionsAndDecimalsOfAnHour.pdf); NRICH, Decimal Clock (https://nrich.maths.org/3103) | Try-card decimal-hours confusion | search summary only (2 searches) |
| Royal Society of Chemistry, The Gimli Glider (https://edu.rsc.org/download?ac=11193) | 22,300 kg, 0.803, 1.77 | search summary only (3 searches) |
| CBC Archives (https://www.cbc.ca/archives/when-a-metric-mix-up-led-to-the-gimli-glider-emergency-1.4754039) | Event, date, manual fuel calculation | search summary only (3 searches) |
| Wikipedia, Gimli Glider (https://en.wikipedia.org/wiki/Gimli_Glider); Wikipedia, Metrication (https://en.wikipedia.org/wiki/Metrication) | 22,300 lb = 10,100 kg; 4,917 L | **unreachable** (WebFetch: host did not resolve); search summary only |
| FAA lessons learned, C-GAUN (https://www.faa.gov/lessonslearned/transportairplane/accidents/CGAUN) | Event | listed in two results, not summarised; auditor must open |
| NIST TN 1297 (https://www.nist.gov/pml/nist-tn-1297-measurement-uncertainty-1-introduction; https://www.nist.gov/pml/pubs/tn1297/index) | Uncertainty policy | search summary only (2 results) |
| NASA Mars Climate Orbiter (optional): SMA safety message, Physics Today, press release (URLs in section 12) | Optional extra | search summary only; the llis.nasa.gov report was **unreachable** (fetch) |

## 14. Open questions

1. **Network.** WebFetch could not resolve `en.wikipedia.org` or `llis.nasa.gov`, so no page was read in full. The Wikipedia and NASA hosts would have to be allowed in the session's network settings before the fact-auditor can open them. If it cannot, the Wikipedia-only claims (Gimli's 22,300 lb = 10,100 kg line and the "4,917 L" figure) rest on summaries.
2. **The misconception is documented for children, not adults.** The sources are a National Academies appendix (Inhelder, Sinclair and Bovet 1974, as summarised) and teaching guides. No source found measured adults on the unit-size and count relation. The plan says "many children" and avoids "common". Decision for the user: keep the strides guess, or swap to the fuel question (2,000 kg at 0.8 kg per litre; tempting 1,600), where the multiply-or-divide trap is closer to what Fischbein et al. (1985) report ("division makes smaller", extended to prospective teachers in the summaries). I did not find a source that covers dividing by a number below one, so I kept the strides guess.
3. **Tempting wrong answer.** The plan treats 36 as the tempting wrong answer, in line with the "more pieces looks longer" finding. Some readers may pick 24 ("same pier, same count"). The scene note handles both. No source ranks them.
4. **Köbel date.** Summaries tie the sixteen-men woodcut to the 1535 and 1608 editions; one blog tied Köbel to a 1522 book. The page should say "a book from the 1500s" until a scan is checked. Whether the method was ever actually used is not claimed.
5. **Gimli blame.** Accounts differ (ground crew, maintenance crew, flight crew). The page describes the units, not the people.
6. **1983 and 2019 definitions** are marked `as of 2026-11-28`. The 1983 line rests on one summarised article. Drop it if the auditor cannot confirm it from the BIPM page.
7. **Temperature.** Celsius to Fahrenheit is not a pure multiply. I left it out of the Breaks card to keep the break on precision. Add it as a short third sentence if the user wants it.
8. **Pre-metric France count.** "About 250,000 units" (Live Science, Wikipedia) against "up to 800 named units" (National Geographic). The figures conflict, so I left it out.
9. **Kit.** Every new piece is a one-off. The rod, ruler and clock face are candidates for a later Harbor kit pass (a theme-designer job) but must not block the build. The Harbor kit has no hatch pattern.
10. **Metric and imperial.** The plan treats metres, feet and nautical miles neutrally. Feet appear only to show conversion and the Gimli story. It does not argue for any country's choice of units.
11. **Spelling.** `harbor`, `metre`, `litre`, following the majority of existing pages. 002's practice text uses "meters"; the copy editor may want to line that up later (not this page's job).
