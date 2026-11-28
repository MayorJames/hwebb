# 111 Prices and interest: research and page plan

Researched 2026-11-28. `python tools/pipeline.py next 3` put 111 first: it unlocks 3301, 3401, 5401, 5501, 5506 to 5511 and 5601 (68 nodes downstream). No `work/111/status.md` existed. Kit: market (built).

## 1. Node

- **Code:** 111
- **Title:** Prices and interest
- **Real name:** Money and financial math
- **Family and setting:** 100 Number and arithmetic, **The Market** (scales and weights, change in a till, price tags and discounts, dozens, cut pies). Accent green.
- **Builds on:** 104 Tenths and hundredths (decimals and percent), 106 For every one of these (ratios and proportion). Nearby: none.
- **Page tier:** tour (a theme). Ends with **Inside this theme**, built from `topics`: money and change, budgets, unit pricing, discounts and tax, simple interest, compound interest, loans and mortgages, inflation, investing and risk. The tour teaches the core idea once and does not teach the nine topics.
- **Words and pictures the learner has already seen:** 104 uses the digital scale, a $60 jacket 25% off, "percent means per hundred", and ends with "a $100 price up 50% then down 50% leaves $75" (a percent is always of something). 106 uses the 2 kg and 5 kg rice bags ($2.50 and $2.60 a kilo), unit rate, and "multiply, don't add". Reuse the price tag, the "of something" idea and "multiply, not add".

## 2. Core idea

Money changes by a percent of what you have right now, so every change is a multiplication on the last result, and repeated changes build on each other instead of adding the same amount.

One sentence, so one node. (The nine topics are the tour's stops. The node does not split.)

## 3. Remember card

- **From:** 104.
- **Question:** "A $50 shirt has a 20% sticker. How much is 20% of $50?"
- **Choices:** $5 (0), $10 (1), $20 (0).
- **Explanation:** "20% is 20 hundredths, 0.20. 0.20 × 50 = 10. Finding a percent of a price is the move this page keeps using."
- Why this one: the page's practice and Try cards all take a percent of a price. It also keeps the wrong choices honest ($20 is "20 as a dollar amount", $5 is "10% not 20%").

## 4. Hook

- **Object:** the market co-op's locked savings box on the stall counter (Market setting: coins, notes, till). The stallholder leaves $1,000 in it. The co-op adds a bit each year.
- **On screen:** a stack of coins and notes labelled "$1,000" goes into the box. A year-end bell: the co-op drops in a small extra pile, labelled "+$50" in coral (an amount) with the sky-coloured tag "5% a year" (a rate). The box now reads $1,050. The picture ends with the next year's question mark over the box.
- No symbols or formulas yet. The words: "The co-op adds 5% of what is in the box each year."

## 5. Guess

- **Question:** "$1,000 sits in the box. Each year the co-op adds 5% of what is in the box. You leave it alone for 10 years. How much is in the box?"
- **Options** (value | plain label):
  - `1500` | "$1,500" (tempting wrong)
  - `1629` | "About $1,629" (right)
  - `2000` | "$2,000"
- **Why the wrong ones are tempting:**
  - $1,500: 5% of $1,000 is $50, ten years is 10 × $50 = $500 more. It treats the $50 as a fixed amount to pile on every year. This is the simple-interest answer.
  - $2,000: a guess that the pile "doubles in about ten years". At 5% it takes about 14.2 years to double (ln 2 ÷ ln 1.05 = 14.2067).
- **ok:** "Yes, about $1,629. Each year the 5% is taken from a bigger box, so each year adds more than the last."
- **no:** "Not quite. It is about $1,629. The 5% is taken from what is in the box now, and that grows. Year 1 adds $50. Year 10 adds $77.57." (Add for the $1,500 pick: "$1,500 would be the same $50 every year.")
- **Source for the misconception:**
  - Exponential growth bias, "the tendency to underestimate compound growth processes" ([Wikipedia, Exponential growth, section Exponential growth bias](https://en.wikipedia.org/wiki/Exponential_growth), opened). Wikipedia cites Stango and Zinman (2009, *Journal of Finance* 64(6): 2807 to 2849). The Stango and Zinman paper itself could not be opened. Its abstract, in two search results, says households tend to underestimate a future value given the investment terms.
  - Hedge: say "studies find a tendency to underestimate" or "many people", not "most people". No source I could open gives a percentage who pick the linear answer for this question.
  - The linear ("simple interest") route as an error: a University of Wisconsin study of online compound-interest tools says it hypothesized that erroneous simple-interest reasoning "would be a prevalent misconception" (86 undergraduates). Search summary only, and it is a hypothesis, so the page must say "may".

## 6. Cards plan

Scenes: `jar` (the box and the years), `tags` (price tags and stickers), `debt` (loan and prices drifting), `hist` (history, breaks, names). Weights follow 104 and 106 (1 for the guess, 1.1 to 1.5 for the others).

`scene | step | weight | tag | heading | what the text must say`

1. `jar | hook | 1.5 | The scene | A box that adds to itself` | The co-op keeps $1,000 of the stallholder's money in a box. Once a year it adds 5% of what is in the box. After year 1: $50 added, $1,050 in the box. Two short paragraphs. End by asking what the next year adds.
2. `jar | guess | 1 | Your guess first | Ten years in the box` | Locked. Question and three options from section 5.
3. `jar | reveal | 1.5 | Watch the box | Interest on interest` | Year 2 adds 5% of $1,050, which is $52.50, not $50. Each year the box is bigger, so the 5% is bigger. Show the ten year-ends (table in section 8) against a dashed line that adds $50 every year. Year 10: $1,628.89 against $1,500, a gap of $128.89. Say: adding the same $50 each year is one way to charge interest. Adding 5% of the whole box each year is the other. A study line, hedged: "Studies find people tend to guess too low for this."
4. `jar | years | 1.3 | Give it time | Longer, and faster` | The extra each year grows: $50 in year 1, $77.57 in year 10. 20 years: $2,653.30 (the $50-a-year way: $2,000). 30 years: $4,321.94 ($2,500). Doubling takes about 14 years (14.2), not 20. One idea: time makes the gap wider.
5. `tags | mult | 1.3 | Percent is a times | Off and on are times` | A $40 shirt: 20% off is "keep 80%", times 0.8, $32. Add 10% tax: times 1.10, $35.20. Swap the order and you still get $35.20 (times 0.88 either way). "Adds 5%" in the box is "times 1.05" each year. Tie back to 104: percent is of something.
6. `tags | try | 1.3 | Try it | Two stickers` | Marked **Try** card. "Before you scroll: a $50 jacket has a 20% off sticker. At the till an extra 10% off. How much do you pay?" Answer: $36, which is 50 × 0.8 × 0.9 = 36, a 28% cut. Not 30% off ($35). The second sticker takes 10% of $40, not of $50. Hedge: "In one study, 59% of university students added the two percents" (Chen and Rao 2007; search summary only).
7. `debt | loan | 1.3 | The other way | Borrowing is the box turned over` | Borrow $1,000 at 5% a year and pay $100 at each year end. The interest lands on what you still owe. Balances in section 8. After ten payments you have paid $1,000 and still owe $371.11. Same multiplying, now working against you.
8. `debt | inflation | 1.3 | Prices drift | Money that buys less` | Labelled as an illustration, not data: say prices rise 3% a year. Times 1.03 each year. In 10 years a $100 basket costs $134.39. So $1,000 in ten years buys what $744.09 buys today. The $1,628.89 in the box is worth $1,212.05 in today's prices, a 21.2% gain, not 62.9%. The real growth each year is a little under 2% (1.05 ÷ 1.03 = 1.0194), not 5% minus 3%.
9. `hist | history | 1.2 | A little history | An old problem` | See History in section 12. Keep to three or four short dated lines, all hedged.
10. `hist | break | 1.3 | Where the picture stops | A promise is not a guess` | Marked **Breaks** card. The box pays a rate that never moves. Real prices, loans and investments often move. $1,000 up 20% then down 20% is $1,200 then $960: $40 short, not back to $1,000. Two such years: $921.60. The percent is always of the pile you have now. Say plainly that a fixed 5% and a fixed 3% in this page are made-up round numbers.
11. `hist | names | 1.1 | Now the real names | Interest and friends` | Principal, rate, interest, simple and compound, inflation. The formula A = P × (1 + r)^t with the box's own numbers beside it. Plain name first, real name last.

That is 11 cards. The Names card is 11, the Breaks card is 10, the Try card is 6.

## 7. Scenes needed

Drawing pieces in the Market's words. "Kit" means a piece `MK` already has (`src/kits/market.js`). "One-off" means drawn in the page. The theme-designer owns the kit, so the builder should flag the ones marked "candidate" for later.

**`jar`**
- A locked savings box on a counter (a lidded wooden box with a lock plate). **One-off**, candidate for the kit.
- `MK.counter` under the box. **Kit**.
- Stacks of coins (`MK.coin`) and notes (`MK.note`) for the money in and out. **Kit**.
- A year-end bell or a calendar tab ("year 1", "year 2"). **One-off**.
- A bar or column strip for each year-end balance, with a dashed "$50 a year" line (`MK.bar`, `MK.bracket`). **Kit**.
- A small plot of balance against years for the 10, 20, 30 year card: two curves (box and straight line), axes. **One-off** (`MK.rule` can draw the year axis, **Kit**).
- Rate shown in sky, amounts in coral, hatching on the unknown box total during the guess card (`MK.HATCH`, `MK.tag` with `hatch`). **Kit**.

**`tags`**
- A price tag (`MK.tag`). **Kit**.
- A round "20% off" sticker and a "+10% tax" slip. **One-off**.
- A till drawer with a number display. **One-off**, candidate for the kit.
- A short row of multiplier chips (×0.8, ×1.10, ×0.88). **One-off**.
- `MK.seller` at the counter, with `MK.bubble`. **Kit**.

**`debt`**
- A box turned over, or the same box with an "owed" label (a tilted version of the jar piece). **One-off**.
- A column of balance bars (`MK.bar`) shrinking by $100 and growing by 5% each year. **Kit**.
- A basket of goods with a price tag that rises (`MK.sack`, `MK.fruit`, `MK.tag`). **Kit**.
- A "buying power" ruler (`MK.rule`) with $1,000 and $744.09 marked. **Kit**.

**`hist`**
- A timeline strip (`MK.rule`) with four dated ticks. **Kit**.
- Up and down arrows with a bar for $1,000, $1,200, $960 (`MK.bar`, `MK.hop`). **Kit**.
- Name cards (text only). **One-off**.

## 8. Numbers to compute

Setup used on every card: P = $1,000, r = 5% a year, paid once a year at year end, yearly compounding. Money is kept exact (use fractions, or compute with no rounding) and rounded to cents half-up only when shown. Two values are exact ties and a naive round gives the wrong one: 1157.625 and 55.125. Show them as $1,157.63 and $55.13 (JavaScript `toFixed(2)` does this; Python `round()` does not, so the check file should use `Decimal` with `ROUND_HALF_UP`).

| where shown | value | formula and inputs |
| --- | --- | --- |
| Remember | $10 | 0.20 × 50 |
| Hook | $50; $1,050 | 1000 × 0.05; 1000 + 50 |
| Guess, wrong option A | $1,500 | 1000 + 10 × (1000 × 0.05) |
| Guess, right | $1,628.89 | 1000 × 1.05^10 = 1628.894627… |
| Guess, option C | $2,000 | stated, doubling is not reached at 10 years |
| Guess, doubling time | 14.2 years | ln 2 ÷ ln 1.05 = 14.2067 |
| Reveal, year-ends 1 to 10 | 1,050.00; 1,102.50; 1,157.63; 1,215.51; 1,276.28; 1,340.10; 1,407.10; 1,477.46; 1,551.33; 1,628.89 | 1000 × 1.05^y |
| Reveal, extra each year, 1 to 10 | 50.00; 52.50; 55.13; 57.88; 60.78; 63.81; 67.00; 70.36; 73.87; 77.57 | 1000 × 1.05^(y−1) × 0.05 |
| Reveal, gap at year 10 | $128.89 | 1628.894627 − 1500 |
| Years card, 20 years | $2,653.30 (line: $2,000) | 1000 × 1.05^20 = 2653.2977…; 1000 + 20 × 50 |
| Years card, 30 years | $4,321.94 (line: $2,500) | 1000 × 1.05^30 = 4321.9424…; 1000 + 30 × 50 |
| Years card, year-10 extra | $77.57 | 1000 × 1.05^9 × 0.05 = 77.566 |
| Mult card, $40 shirt | $32.00; $35.20 either order | 40 × 0.8; 32 × 1.10; 40 × 1.10 × 0.8 |
| Mult card, one multiplier | 0.88 | 0.8 × 1.10 |
| Try, answer | $36.00; 28% off | 50 × 0.8 × 0.9 = 36; 1 − 0.72 = 0.28 |
| Try, wrong answer | $35.00 (30% off) | 50 × (1 − 0.2 − 0.1) |
| Loan balances, years 1 to 10 | 950.00; 897.50; 842.38; 784.49; 723.72; 659.90; 592.90; 522.54; 448.67; 371.11 | b(y) = b(y−1) × 1.05 − 100, b(0) = 1000. Year 3 is the tie 842.375, shown 842.38 |
| Loan, paid and still owed | paid $1,000; owe $371.11 | 10 × 100; b(10) |
| Inflation, factor | 1.3439 | 1.03^10 = 1.343916 |
| Inflation, basket | $134.39 | 100 × 1.03^10 |
| Inflation, $1,000 later | buys what $744.09 buys now | 1000 ÷ 1.03^10 = 744.0939 |
| Inflation, the box in today's prices | $1,212.05 | 1628.894627 ÷ 1.343916 = 1212.0506 |
| Inflation, real gain | 21.2% (against 62.9% before prices) | 1.2120506 − 1; 1.6288946 − 1 |
| Inflation, yearly | 1.0194 (just under 2%) | 1.05 ÷ 1.03 = 1.019417 |
| Break, +20% then −20% | $1,200; $960; 4% down | 1000 × 1.2; 1200 × 0.8; 1.2 × 0.8 = 0.96 |
| Break, two such years | $921.60 | 1000 × 0.96^2 |
| Names, formula | A = P(1 + r)^t, 1000 × 1.05^10 = 1,628.89 | |

## 9. Practice

1. **Worked.** "You put $500 in a box that adds 4% of the balance each year. How much after 3 years?"
   - Steps: Each year multiplies by 1.04. After year 1: 500 × 1.04 = 520. After year 2: 520 × 1.04 = 540.80. After year 3: 540.80 × 1.04 = 562.432.
   - Answer: **$562.43**. (Adding the same $20 each year gives $560, so $2.43 is interest on interest.)
2. **Finish it.** "A $200 jacket is 25% off, then 10% tax is added at the till. What do you pay?"
   - Shown: "25% off is times 0.75: 200 × 0.75 = 150." Blank: "Tax is times ___."
   - Answer: **$165.00.** Tax is times 1.10: 150 × 1.10 = 165. (Tax first then the discount gives the same: 200 × 1.10 × 0.75 = 165.)
3. **Yours.** "$2,000 earns 6% a year, added to the balance. About how much after 12 years? Is that more or less than the $50-a-year-style way (the same 6% of $2,000 every year)?"
   - Answer: **$4,024.39** (2000 × 1.06^12 = 4024.3929). The same-amount way is 2000 + 12 × 120 = **$3,440**. The 72 shortcut says 72 ÷ 6 = 12 years to double, and $2,000 is a little over doubled ($4,024.39 against $4,000).
   - Mixes in a problem type from 104 (percent of an amount) and 106 (multiply, don't add).

## 10. Names

Plain name first, real name last.

| Plain | Real name or symbol | First appears |
| --- | --- | --- |
| The money you start with | principal, P | Card 11 (named); the box's $1,000 on card 1 |
| The yearly percent | interest rate, r | Card 11 |
| The extra the co-op adds | interest | Card 3 ("interest" as a word, defined), Card 11 |
| Same $50 each year | simple interest | Card 3 (plain), Card 11 (name) |
| 5% of the whole box each year | compound interest | Card 3 (plain), Card 11 (name) |
| Times 1.05 each year | growth factor, 1 + r | Card 5 (plain), Card 11 |
| Years | t | Card 11 |
| Box total after t years | A = P(1 + r)^t | Card 11 |
| Prices drifting up | inflation | Card 8 |
| What you still owe | balance; loan | Card 7 |
| Debt that adds up on itself | compound interest on a loan | Card 7 (plain) |

In the Names card, `A = P(1 + r)^t` is a "formula" paragraph like 106. Only symbols tied to a picture are introduced. "Mortgage", "APR", "return" and "diversification" are in the topics list and are not taught here.

## 11. Breaks

Where the picture stops, for the Breaks card:

- A fixed rate is a made-up promise. The box adds 5% every year, and prices rise 3% every year, only on the page. Real rates, prices and investment returns move around, so a future total is an estimate, not a fact.
- Ups and downs do not cancel. $1,000 up 20% then down 20% is $960, because the second percent is taken from the bigger pile (the same trap as 104's "up 50%, down 50%"). Two such years leave $921.60.
- Page assumption: "once a year at year end". Real accounts may add interest monthly or daily, and loans may charge fees. The tour does not teach those (they are in the topics list).

Do not claim anything about risk and return trade-offs without a source. If the builder wants it, ask for a source first (see Open questions).

## 12. History

Format: `claim as it will appear | source URL | what the source says (under 25 words) | hedge needed`

All four Wikipedia lines were read on 2026-11-28 with `fetch`-style requests. Wikipedia is a reference, not a primary source. The primary sources (MacTutor, Britannica) were unreachable (000 and 403).

1. "A clay tablet from Babylon, from about 2000 to 1700 BCE, may be the first record of a compound-interest problem." | https://en.wikipedia.org/wiki/Compound_interest | "A clay tablet from Babylon, dating from about 2000–1700 B.C., might be the first display of the compound interest problem." | Yes: "may be", "about".
2. "Around 1340 the Florentine merchant Pegolotti wrote a table of compound interest: 100 lire at 1% to 8% for up to 20 years." | https://en.wikipedia.org/wiki/Compound_interest | "provided a table of compound interest in his book Pratica della mercatura of about 1340 … rates from 1% to 8%, for up to 20 years." | "around", "of about 1340".
3. "In 1494 Luca Pacioli's *Summa de arithmetica* gives the rule of 72 for how long money takes to double." | https://en.wikipedia.org/wiki/Compound_interest | "The Summa de arithmetica of Luca Pacioli (1494) gives the Rule of 72, stating that to find the number of years … to double, divide the interest rate into 72." | "gives", not "invents". Wikipedia's wording is "gives"; do not say Pacioli discovered it.
4. "In 1683 Jacob Bernoulli met the number e while asking how much money grows when interest is added more and more often." | https://en.wikipedia.org/wiki/E_(mathematical_constant) | "The constant itself was introduced by Jacob Bernoulli in 1683, for solving the problem of continuous compounding of interest." | "is credited with"; link to 413.
5. "Compound interest charged by lenders was once treated as the worst kind of usury and was condemned in Roman law and in the common law of many countries." | https://en.wikipedia.org/wiki/Compound_interest | "once regarded as the worst kind of usury and was severely condemned by Roman law and the common laws of many other countries." | "once"; optional line, drop if space is short.
6. Rule-of-72 definition (for the Names or History card). | https://en.wikipedia.org/wiki/Rule_of_72 | "The rule number (e.g., 72) is divided by the interest percentage per period … to obtain the approximate number of periods required for doubling." | "about", "estimate": 72 ÷ 5 = 14.4, exact 14.2.

No date on this node goes out of date (all are history). No "as of" figures: the page uses no real inflation or interest data.

Misconception claims (not history):

7. "Studies find that people tend to underestimate how fast money grows when interest is added to interest." | https://en.wikipedia.org/wiki/Exponential_growth | "Exponential growth bias is the tendency to underestimate compound growth processes. This bias can have financial implications as well." | "tend to"; one general reference (Stango and Zinman 2009 is cited from search summaries only).
8. "In one study of university students, 59% added two percent discounts instead of combining them." | Chen and Rao (2007), *Journal of Consumer Research* 34(3): 327 to 340. Link: https://carlsonschool.umn.edu/sites/carlsonschool.umn.edu/files/2024-06/Chen%20and%20Rao%202007.pdf (unreachable, 000) | Search summaries (three queries): "59 percent of the respondents – students at a large university – erroneously added the two percentages … only 26 percent got the answer right" | "in one study"; search summary only, so the auditor must re-check or the number must be cut.

## 13. Sources

| Source | Status |
| --- | --- |
| https://en.wikipedia.org/wiki/Compound_interest (Babylon, Pegolotti, Pacioli, Witt, Bernoulli, Roman law lines) | opened |
| https://en.wikipedia.org/wiki/E_(mathematical_constant) (Bernoulli 1683) | opened |
| https://en.wikipedia.org/wiki/Rule_of_72 | opened |
| https://en.wikipedia.org/wiki/Exponential_growth (exponential growth bias line) | opened |
| https://en.wikipedia.org/wiki/Financial_literacy (measures include compound interest and inflation questions) | opened; background only, not cited on the page |
| Stango and Zinman (2009), "Exponential Growth Bias and Household Finance", *Journal of Finance* 64(6): 2807 to 2849 (https://econpapers.repec.org/RePEc:bla:jfinan:v:64:y:2009:i:6:p:2807-2849) | unreachable (000); search summary only (appears in 2 searches, also cited by the opened Wikipedia page) |
| Wagenaar and Sagaria (1975), "Misperception of exponential growth", *Perception & Psychophysics* 18: 416 to 422 (https://link.springer.com/article/10.3758/BF03207504) | host answers 200 but the page would not load for the reader; search summary only. A 2022 critique says the design had flaws, so do not cite it |
| Chen and Rao (2007), "When Two Plus Two Is Not Equal to Four", *Journal of Consumer Research* 34(3): 327 to 340 | unreachable (000); search summary only (3 searches) |
| University of Wisconsin, "Using Online Compound" (https://web.education.wisc.edu/pmatthews/wp-content/uploads/sites/35/2012/11/Using-Online-Compound.pdf) | unreachable (000); search summary only; it states a hypothesis |
| Mendel (1988) and Stavy and Tirosh (2000) on up-then-down percent changes, via a TI activity (https://education.ti.com/-/media/3FC3FA37B7594CACBCD2F5D69A7CA640) | unreachable (000); search summary only |
| Rutgers study of two successive percent changes (https://rucore.libraries.rutgers.edu/rutgers-lib/27297/) | unreachable (000); search summary only |
| McKenzie and Liersch, on underestimating exponential growth (https://pages.ucsd.edu/~mckenzie/McKenzie&LierschInPressJMR.pdf) | unreachable (000); search summary only |
| NBER and Lusardi and Mitchell compound-interest question (https://www.nber.org/papers/w17821) | unreachable (000); not used |
| MacTutor on Bernoulli (https://mathshistory.st-andrews.ac.uk/Biographies/Bernoulli_Jacob/) | unreachable (000) |
| Britannica (https://www.britannica.com/science/e-mathematical-constant) | unreachable (403) |
| investor.gov, SEC, BLS, Federal Reserve, Khan Academy | unreachable (000); no claim depends on them |

Hosts that did answer: Wikipedia, cambridgemaths.org and nrich.maths.org (200, but no relevant page found), and springer.com (200 but the reader sees a script error).

For the page's `sources` list, use only the four opened Wikipedia pages (Compound interest, E (mathematical constant), Rule of 72, Exponential growth) plus Stango and Zinman and Chen and Rao if the auditor can confirm them. If neither can be confirmed, cut the "59%" line and keep "studies find a tendency" backed by the Wikipedia page alone.

## 14. Open questions

1. **No primary or peer-reviewed source could be opened for the misconceptions.** The two key studies (Stango and Zinman 2009; Chen and Rao 2007) are search-summary only. The auditor should try other routes (or the user adds `econpapers.repec.org`, `carlsonschool.umn.edu` and `academic.oup.com` to the allowed hosts). Until then the page should hedge ("studies find a tendency", "in one study") and the 59% should stay out unless confirmed.
2. **How many people pick the linear answer to this exact question is not known.** The sources say people underestimate compound growth. None I could open gives the share who answer $1,500. The page must not say "most people".
3. **The wrong option $2,000 is not from a source.** It is there so the guess has an over-estimate as well. Decide whether to keep it or swap it for $1,050 ("only the first year's extra"). Keep it unless the user prefers a documented distractor.
4. **Guess on interest versus discounts.** The guess is about compounding. The "two stickers" (28%, not 30%) is the Try card, backed by Chen and Rao. If the user wants the discount trap to be the locked guess instead, the cards swap: the Try card becomes the guess, and the box becomes the "watch".
5. **Invented numbers.** The 5% savings rate, 3% inflation and the loan at 5% with $100 payments are round numbers for the picture. They are not today's rates. Label them as illustrations on the page. The page uses no "as of" data on purpose.
6. **Wikipedia as the only opened history source.** The Babylon tablet is "might be". Pegolotti, Pacioli and Bernoulli are all from the same Wikipedia page or its neighbour. If the auditor can reach a primary source, swap it in.
7. **Annual compounding only.** Monthly compounding, APR versus APY, and mortgages are in the topics list and are not taught. The loan card pays once a year to keep one set of numbers. A mortgage with monthly payments is a later node (3301, 3401).
8. **A new kit piece may be wanted.** A "savings box" and a "till" would be reused by later money pages (3301, 3401). They are drawn in the page as one-offs. The theme-designer may want to add them to `MK`.
9. **Risk and return.** The topic "investing and risk" gets only the Breaks card. No source was opened for a general statement about risk and return, so the plan says nothing beyond arithmetic. If the user wants a claim about risk, it needs a source first.
