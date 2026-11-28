# 4201 What happened, and how do we know: research and page plan

Researched 2026-11-28. `python tools/pipeline.py next 3` put 4201 first: it unlocks 4202, 4203, 4702 to 4705, 4707 to 4712 (19 nodes downstream). No `work/4201/status.md` existed. Kit: none (family 42 has no kit yet).

Source access in this session: Wikipedia opened. Most other hosts (primary texts, journals, BBC, Britannica, the Pliny letters, Wineburg's papers) returned 000 or 403. Every claim below that rests on a primary text or a journal is marked as a search summary or as not opened.

## 1. Node

- **Code:** 4201
- **Title:** What happened, and how do we know
- **Real name:** Historical thinking
- **Family and setting:** 42 Doing history, **The Archive** (families.json; realm 8; hue 28). The family has no recurring-objects table and no kit yet. The table proposed in section 7 is new and needs the user's approval (open question 1).
- **Builds on:** 001 Marks that stand for things (built: `src/pages/000/001.js`). Nearby: 2301 Is that really true?
- **Page tier:** tour (a theme). The page ends with **Inside this theme**, which the engine builds from `topics` (what history is; evidence; cause and change; point of view; continuity; using the past; asking historical questions; why history gets rewritten). The tour teaches the core idea once and does not teach the eight topics.
- **Words and pictures the learner has already seen (from 001):** "Marks mean what we agree", "the deal stays", "Three flags, no words", "a blank is a flag too". Reuse the signal flags on the mast and the deal idea. The 001 guess ("fill the box") is about a symbol; this page's guess is about a record.

## 2. Core idea

A history is an argument from records, and every record was made by someone, at some time, for some reason, so you check those three things before you believe what it says.

One sentence, one node. The topics are the tour's stops; they do not split the node.

## 3. Remember card

- **From:** 001.
- **Question:** "The harbor master reads three flags on a ship. What makes the flags mean 'needs a pilot'?"
- **Choices:** "The flags are bright, so they are easy to read" (0); "Both sides agreed what each flag means" (1); "The flags are old, so they must be right" (0).
- **Explanation:** "A mark means what people agreed it means. Old marks are no more true than new ones. A record of the past is a mark too, so you need to know the deal behind it."
- Why this one: it uses 001's own idea (the deal) and sets up the page's first question, which is about the deal behind a record.

## 4. Hook

- **Object:** a box of old letters on a reading-room table (The Archive setting).
- **On screen:** the lid of the box comes up. The top letter is folded, brown at the edges, with a date line and a signature. One line is read out: "The water stood three metres up the mill wall." A reading lamp and a magnifying glass sit on the table. The letter turns over and shows a pencil note on the back.
- **The words:** "A box of letters. This one says the river came up three metres at the mill. Is that what happened? How would you know?" No symbols, no formula, no height on a scale yet. Use "metres" in words; the height on the wall can be drawn as bands.
- Keep the letter, the box and the lamp for the whole page. The next scene (`wall`) is the same flood.

## 5. Guess

- **Question:** "Two records of the same flood disagree. The letter, written two days after, says the water stood 3 m up the mill wall. A memoir, written 30 years later, says 6 m. Which height do you write in the history book?"
- **Options** (value | plain label):
  - `letter` | "3 m: the letter, written two days after" (**tempting wrong**)
  - `memoir` | "6 m: the memoir, with more detail" (wrong)
  - `check` | "Neither alone. Find a second record that did not copy the first" (**right**)
- **Why texts:**
  - `letter` (no): "Close in time helps. But one letter is one witness, and its writer may have had a reason to say 3 m. Look for a second record."
  - `memoir` (no): "Thirty years later, a writer may remember a bigger flood, or repeat one. More detail is not more proof."
  - `check` (ok): "Yes. The letter is closer in time, but it is still one witness. A second record that did not copy the first makes the claim stronger."
- **Misconception and source:**
  - The tempting wrong answer is trusting the record that was written at the time, on its own. Wineburg (1991) is the source. In a small study of eight historians and eight high school seniors reading documents about the Battle of Lexington, the students judged the sources "with confidence" and "without regret or qualification", while historians asked why a document was written at that moment (search summaries only; see section 13).
  - Hedge: "in one small study" or "students may". Do not write "most students" or "many students": no source I could read says how common this is.
  - The "why" texts also rest on the Wikipedia *Primary source* article, which says eyewitnesses "may misunderstand events or distort their reports, deliberately or not" and that "such effects can increase over time" (opened).

## 6. Cards plan

Scenes: `box` (the reading room), `wall` (the mill wall flood), `table` (two records over each other), `shelf` (a dated strip of books). The Names, Breaks and Try cards are marked.

`scene | step | weight | tag | heading | what the text must say`

1. `box | hook | 1.5 | The scene | A letter in a box | "A box of old letters sits on the table. One letter says the water stood three metres up the mill wall. Is that what happened?" Second paragraph, short: "Do not answer yet. Ask how you would know."
2. `wall | guess | 1 | Your guess first | Three metres or six? | The guess from section 5. Locked until a choice and a "why?" box are filled. Say the setup in two short sentences; the question must name both records.
3. `wall | reveal | 1.5 | Who wrote it, and why | Who wrote it, and why | "The letter is the closest record, and that helps. It is still one person's word. Ask who wrote it, when, and why. A writer can have a reason to bend the facts. Historians call a record made at the time a **primary source** (real name). Checking who made a source and why is **source criticism** (real name)." Keep to these two real names.
4. `box | years | 1.3 | Closer is not proof | An eyewitness who wrote late | "Pliny the Younger was 17 when Vesuvius erupted in 79 CE. He wrote about it to the historian Tacitus, some 25 years later. His two letters are the only eyewitness account we have. Close to the event, and still written long after it." Give the letter's date only as "about 25 years later".
5. `table | corroborate | 1.2 | A third record | Two sheets, one check | "A newspaper printed four days after the flood also says 3 m. Lay its copy over the letter on tracing paper. Did the newspaper copy the letter? If it did, you have one witness, not two. When separate records agree, the claim is stronger. This is **corroboration** (real name)." One idea only: independence.
6. `shelf | pliny | 1.3 | A date that lasted five centuries | The printed date | "For more than five centuries, books gave the eruption as 24 August 79. The date came from a printed copy of Pliny's letter, made in 1508. In 2018, Italian archaeologists found charcoal writing on a wall: 'the 16th day before the **calends** of November', which is 17 October. It has been suggested as the most likely date. A minority of archaeologists have long argued for autumn. Ask: how many copies stood between the letter and the book you read?" Plain sentences; attribute each claim.
7. `shelf | thucydides | 1.2 | Someone who checked | Thucydides began with the war | "Thucydides began to write when the war began, in 431 BCE. He wanted to know 'the exact truth' about it. He used eyewitnesses, papers and interviews. He is generally seen as one of the first true historians. Herodotus is known as the father of history." Keep to these sentences.
8. `shelf | ranke | 1.2 | Checking in a seminar | Ranke taught the checking | "In 1824, Leopold von Ranke published his first book. It used memoirs, diaries, letters, government papers and eyewitness accounts. From 1825 he taught in a university seminar in Berlin, where students learned how to check the value of sources." Attribute "Ranke" and the year; do not say "the first" or "the founder" as a fact.
9. `box | try | 1.2 | Try it | Which record first? | Try card (marked). "A toll-book line from the week of the flood says the water was over the mill step. A town history from 60 years later says the mill was flooded. Which do you check first? What would you ask about each?" Answer in the next line: the toll book is closest, and you ask who wrote it and why it was kept. Keep the answer to two sentences.
10. `box | names | 1.2 | The real names | The words historians use | Names card (marked). Plain first, real name last: "A record made at the time (primary source). A book made later from other records (secondary source). Checking one record against another (corroboration). Asking who made a record, and why (source criticism)." Include the symbol-free summary; this is the only glossary card.
11. `box | breaks | 1.3 | Where the box stops | Where the box stops | Breaks card (marked). Two or three sentences: see section 11.

Outro: the engine adds **Inside this theme** from the eight topics. Do not teach them.

## 7. Scenes needed

The family has no kit. All "family-kit" pieces below are candidates for a new `archive` kit (`src/kits/archive.js`, set in `families.json` as `"kit"`), to be written by the theme-designer. Pieces marked "one-off" are drawn in the page.

**Proposed recurring objects for The Archive** (new; for the conductor to add to `teaching-guide.md` "Family themes" once approved):

| Object | What it stands for |
| --- | --- |
| A reading-room table with a box of letters | the record: what was kept |
| A letter with a date line and a signature | a primary source: made by someone at the time |
| A pencil note and a date stamp on the back | later marks: who handled it, and when |
| Tracing paper laid over two copies | corroboration: lining up two records |
| A bound volume on a stand | a copy made later, which can carry an old date |
| A reading lamp and a magnifying glass | close reading: the words, the paper, the ink |
| A card-index drawer | finding and sorting records |

**`box`** (the reading room; cards 1, 4, 9, 10, 11)
- Reading-room table: **family kit (new)**.
- Document box with the lid open: **family kit (new)**.
- Letter sheet with a date line and a signature: **family kit (new)**.
- Pencil note and date stamp on the back of the letter: **family kit (new)**.
- Reading lamp and magnifying glass: **family kit (new)**.
- Torn corner on one letter (for the Breaks card): **one-off**.

**`wall`** (the flood; cards 2, 3)
- A mill wall with painted flood marks in metres, bands at 3 m and 6 m: **one-off** (candidate for the kit as a "height scale on a wall").
- A dashed line at 6 m and a solid line at 3 m, labelled (a) and (b): **one-off**.
- The letter sheet pinned to the side of the wall: **family kit (new)**.

**`table`** (corroboration; card 5)
- Two letter sheets, one copy on tracing paper laid over the other: **family kit (new)**.
- A newspaper sheet, four days after: **one-off**.
- A tick mark where the two agree: **one-off**.

**`shelf`** (a dated strip of books; cards 6, 7, 8)
- A bound volume on a stand: **family kit (new)**.
- A printed page with a date line: **family kit (new)**.
- A dated strip with ticks at 431 BCE, 79 CE, about 104 CE, 1508, 1824 and 2018: **one-off** (candidate for the kit).
- A charcoal scratch on plaster, reading "the 16th day before the calends of November": **one-off**.

## 8. Numbers to compute

| where shown | value | formula and inputs |
| --- | --- | --- |
| Hook and guess | 3 m (letter); 6 m (memoir) | Stated inputs (an invented flood, labelled "made up" on screen) |
| Guess, timing | letter 2 days after; memoir 30 years after | Stated inputs |
| Guess, ratio (optional) | 2 times as high | 6 ÷ 3 = 2 |
| Years card | Pliny aged 17 | Stated (Vesuvius article: "who was 17 at the time") |
| Years card | letter about 25 years after | Stated: "some 25 years after the event" |
| Years card, letter date | about 104 CE | 79 + 25 = 104 |
| Shelf, printed copy gap | 1,404 years | 1508 − 104 = 1,404 (letter to printed copy) |
| Shelf, date held | 510 years | 2018 − 1508 = 510 ("more than five centuries") |
| Shelf, the graffito | 17 October | 1 November minus 15 days (the 16th day before the calends, counting the calends as day 1) |
| Shelf, the printed date | 24 August | 1 September minus 8 days (calendar check only; the page does not argue the Latin) |
| Thucydides, the war | 27 years (431 BCE to 404 BCE) | 431 − 404 = 27 |
| Thucydides, the account | stops in 411 BCE, 20 years in | 431 − 411 = 20 (source says "near the end of the 21st year") |
| Ranke | first book 1824; Berlin seminars from 1825 | Stated |
| Try card | none | |
| Practice 1 | 104 CE to 1508 CE: 1,404 years | see section 9 |
| Practice 2 | 15 days | day 1 is 1 November, so the 16th day is 15 days before it: 1 November − 15 days = 17 October |
| Practice 3 | 3 m, 3 m, 6 m (two agree, one may be a copy) | Stated |

Dates: the sources use AD and BC. This plan writes CE and BCE. The years are the same.

## 9. Practice

1. **Worked.** "A letter about the eruption was written about 25 years after 79 CE. The date printed for the eruption came from a copy printed in 1508. How many years lie between the letter and the printed copy?"
   - Steps: letter year = 79 + 25 = 104 (CE, about). Gap = 1508 − 104 = 1,404.
   - Answer: **about 1,400 years**. Each step in the chain is a copy or a record. Count the copies, then ask what each one could have changed.
2. **Finish it.** "The 2018 writing says 'the 16th day before the calends of November'. Counting the calends as day 1, 1 November minus ___ days is 17 October."
   - Steps: day 1 is 1 November. Day 16 is 16 − 1 = 15 days before 1 November.
   - Answer: **15**. 1 November − 15 days = 17 October.
3. **Yours.** "A newspaper printed four days after a flood says 3 m. A letter written two days after says 3 m. A memoir written 30 years later says 6 m. Did you get two independent witnesses? What would you check next?"
   - Answer: **Not yet.** If the newspaper copied the letter, there is one witness for 3 m, not two. Check the newspaper's wording against the letter. Look for a third record that copied neither (a toll book, a gauge). Until then, say the early records agree on 3 m. The memoir (6 m, 30 years later) needs a reason to be trusted.

## 10. Names

Plain name first, real name last.

| Plain | Real name or symbol | First appears |
| --- | --- | --- |
| A record made at the time | primary source | Card 3 |
| Asking who made it, and why | source criticism | Card 3 |
| Checking one record against another | corroboration | Card 5 |
| The day before the first of the month, counted in Roman style | calends | Card 6 |
| A book made later from other records | secondary source | Card 10 (names card) |

Use no formula. No symbols appear on this page.

## 11. Breaks

The box shows what was kept, and most of the past was not kept, or was kept in pieces. Primary sources are usually fragmentary, ambiguous and hard to read, and historians must sometimes deal with forged documents that pose as primary sources. So a box can answer a question only when its papers were kept, read carefully and checked; a missing letter is a gap, not an answer.

Breaks card text (two or three sentences, short): "This picture works for one letter in one box. It stops where no letter was kept, and a missing letter does not mean nothing happened. It also stops where a letter looks real but is forged, so you check it before you trust it."

## 12. History

Each claim on its own line: `claim as it will appear | source URL | what the source says (under 25 words) | hedge needed`. All Wikipedia sources were opened (status 200) unless marked.

- Thucydides began writing his history when the war began in 431 BCE | https://en.wikipedia.org/wiki/Thucydides | "began to write the History at the onset of the war in 431 BC" | none; say "began"
- He wanted to know "the exact truth" about events | https://en.wikipedia.org/wiki/Thucydides | quoted: "giving my attention to them in order to know the exact truth about them" | quote is Wikipedia's rendering; keep it short and attribute
- He is generally seen as one of the first true historians | https://en.wikipedia.org/wiki/Thucydides | "generally regarded as one of the first true historians" | keep "generally"
- Herodotus is known as the father of history | https://en.wikipedia.org/wiki/Thucydides | "Herodotus, known as 'the father of history'" | "known as"
- The history breaks off in 411 BCE; the war ended in 404 BCE | https://en.wikipedia.org/wiki/Thucydides | "breaks off near the end of the 21st year of the war (411 BC)"; "war ... in 404 BC" | "near the end"
- Ranke's first book (1824) used memoirs, diaries, letters, government papers and eyewitness accounts | https://en.wikipedia.org/wiki/Leopold_von_Ranke | "used an unusually wide variety of sources ... memoirs, diaries, personal and formal missives, government documents" | attribute to Wikipedia's account of 1824
- From 1825 Ranke taught in a Berlin seminar how to check the value of sources | https://en.wikipedia.org/wiki/Leopold_von_Ranke | "he used the seminar system and taught how to check the value of sources" | "taught"; year 1825 as the article gives
- Pliny the Younger was 17 when Vesuvius erupted | https://en.wikipedia.org/wiki/Eruption_of_Mount_Vesuvius_in_79 | "who was 17 at the time of the eruption" | none
- His two letters to Tacitus are the only surviving eyewitness account, written some 25 years after | https://en.wikipedia.org/wiki/Eruption_of_Mount_Vesuvius_in_79 | "The only surviving eyewitness account ... written to the historian Tacitus some 25 years after the event" | "some", "about"
- For more than five centuries, books gave 24 August 79 as the date, from a 1508 printed copy | https://en.wikipedia.org/wiki/Eruption_of_Mount_Vesuvius_in_79 | "until approximately 2018 ... August 24, 79 AD ... came from a 1508 printed copy" | "until approximately 2018": say "as of 2018"; mark `as of 2026-11-28`
- In October 2018, Italian archaeologists found a charcoal inscription "the 16th day before the calends (first) of November", or 17 October | https://en.wikipedia.org/wiki/Eruption_of_Mount_Vesuvius_in_79 | "uncovered a charcoal inscription ... or October 17" | "probably made by a worker" (keep "probably")
- That inscription has been suggested as "the most likely date for the eruption" | https://en.wikipedia.org/wiki/Eruption_of_Mount_Vesuvius_in_79 | "has subsequently been suggested as 'the most likely date'" | "has been suggested"; do not say "scholars agree"
- A minority of archaeologists have argued for an autumn eruption since at least the late 1700s | https://en.wikipedia.org/wiki/Eruption_of_Mount_Vesuvius_in_79 | "a minority among archaeologists and other scientists have suggested ... autumn" | "a minority"
- Primary sources are usually fragmentary, ambiguous and hard to analyze | https://en.wikipedia.org/wiki/Primary_source | "usually fragmentary, ambiguous, and very difficult to analyze and interpret" (quoting Marwick) | attribute to Marwick via Wikipedia
- Historians must sometimes deal with forged documents that pose as primary sources | https://en.wikipedia.org/wiki/Primary_source | "must occasionally contend with forged documents that purport to be primary sources" | "occasionally"
- Eyewitnesses may distort their reports, and such effects can increase over time | https://en.wikipedia.org/wiki/Primary_source | "may misunderstand events or distort their reports ... Such effects can increase over time" | keep "may" and "can"
- A source's motive can produce bias | https://en.wikipedia.org/wiki/Source_criticism | "The tendency of a source is its motivation for providing some kind of bias." | "can"
- Several independent sources that agree make a claim stronger | https://en.wikipedia.org/wiki/Source_criticism | "If a number of independent sources contain the same message, the credibility of the message is strongly increased." | "independent" must stay in
- Historical thinking is a set of skills for evaluating primary sources | https://en.wikipedia.org/wiki/Historical_thinking | "critical literacy skills for evaluating and analyzing primary source documents" | none
- Peter Seixas outlines six historical thinking concepts | https://en.wikipedia.org/wiki/Historical_thinking | "outlines six distinct but closely interrelated historical thinking concepts" | name the six only if the page cites them; the names vary by source (search summary)
- In one small 1991 study, students judged sources with confidence, and historians asked why a document was written | search summary (two results): Wineburg 1991, Journal of Educational Psychology 83 and AERJ 28(3); https://marcuse.faculty.history.ucsb.edu/classes/2c/500/91WineburgReadingHistTexts.pdf (not readable) | "Students made their assessments of the sources 'without regret or qualification'"; historians "asked why a document was written at that moment" (EdWeek, Wineburg and Schneider, search summary) | "in one small study"; "students may"; never "most" or "many"
- Some critics say textbook history teaches students to memorize names and dates | https://en.wikipedia.org/wiki/Historical_thinking | "critics believe ... sacrificing thinking skills for content ... simply to memorize" | optional; attribute to critics

## 13. Sources

- https://en.wikipedia.org/wiki/Eruption_of_Mount_Vesuvius_in_79: **opened** (200). Secondary. Holds the Pliny, 1508 and 2018 claims. Its citations to the letters (Penguin translation, The Latin Library, attalus.org) were not reachable.
- https://en.wikipedia.org/wiki/Thucydides: **opened** (200). Secondary. Holds the Thucydides and Herodotus claims and the "exact truth" passage as Wikipedia quotes it.
- https://en.wikipedia.org/wiki/Leopold_von_Ranke: **opened** (200). Secondary. Holds the Ranke claims.
- https://en.wikipedia.org/wiki/Primary_source: **opened** (200). Secondary. Holds the breaks and "why" claims.
- https://en.wikipedia.org/wiki/Source_criticism: **opened** (200). Secondary. Holds the bias and independence claims.
- https://en.wikipedia.org/wiki/Historical_thinking: **opened** (200). Secondary. Holds the core definition, the Seixas attribution and the textbook critics line.
- Wineburg (1991), *Journal of Educational Psychology* 83(1), 73–87, "Historical Problem Solving" and *American Educational Research Journal* 28(3), 495–519, "On the Reading of Historical Texts": **search summary only**. Two separate searches returned summaries of the study (eight historians, eight high school students, Lexington documents). Full text unreachable: https://marcuse.faculty.history.ucsb.edu/classes/2c/500/91WineburgReadingHistTexts.pdf (000), https://depts.washington.edu/gs630/Winter/Wineberg.pdf (000).
- Wineburg and Schneider, Education Week piece on historians and students: **search summary only**, unreachable (https://www.edweek.org/teaching-learning/opinion-inverting-blooms-taxonomy/2009/10, 000).
- Pliny the Younger, *Letters* 6.16 and 6.20: **unreachable**. Tried attalus.org, thelatinlibrary.com, bartleby.com, penelope.uchicago.edu and perseus.tufts.edu (all 000). The page quotes the letters only through Wikipedia.
- Seixas and Morton, *The Big Six Historical Thinking Concepts* (2013): **search summary only**. historicalthinking.ca unreachable (000).
- Italian 2024 article on the Pompeii date (Zuchtriegel et al.), listed in the Vesuvius article's references: **not opened**. Its title, "premesse per un dibattito aperto", is the only thing seen. Use only as an open question.
- BBC 2018 article on the graffito: **unreachable** (bbc.com and bbc.co.uk 000).
- Britannica (Ranke, history): **unreachable** (403, refused).

## 14. Open questions

1. **New family setting.** Family 42 has a name and a theme (The Archive) but no recurring-objects table and no kit. Section 7 proposes both. The user should approve the table before the builder starts, and the theme-designer needs to write `src/kits/archive.js` (with `"kit": "archive"` in `families.json`) before the page builds. Until then, the scenes can be drawn in one-off pieces.
2. **Wineburg 1991 is not read in full.** The misconception claim comes from two search summaries and a small sample (eight students). The page must say "in one small study". Should the user accept that hedge, or should the page drop the guess's misconception and use only Wikipedia's sources? I recommend keeping it, hedged.
3. **The Vesuvius date is a live scholarly question.** The page must present the 24 August date, the 2018 graffito and the autumn argument with attribution, and must not give a verdict. This is not one of the contested categories in CLAUDE.md, but the user may want to rule on how much of the debate to show. Note also that the Pliny letters were not read; the auditor should check the 24 August date and the "about 25 years" against a primary text before publish.
4. **Invented flood.** The guess and the scenes use a made-up mill flood (3 m and 6 m). The page must say it is invented on screen. The user should confirm that an invented example is acceptable in a history tour.
5. **CE and BCE.** The plan uses CE and BCE. The sources use AD and BC. The user should confirm this house style.
6. **Spelling.** The plan uses "metres" to match the Harbor pages (per the handoff note).
7. **Pliny's letter text.** The plan keeps quotes from Pliny to a minimum. If the builder wants a direct quote, the text must be checked first.
8. **Shelf timeline.** The dates on the `shelf` strip (431 BCE, 79 CE, about 104, 1508, 1824, 2018) are all from opened sources, but "about 104" is an estimate from "some 25 years". The strip must say "about".
