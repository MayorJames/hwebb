# Research: 3201 How to learn a language

## 1. Node

- **Code:** 3201
- **Title:** How to learn a language
- **Real name:** Language learning methods
- **Family and setting:** 3200 World languages, setting **The Phrasebook** (`families.json`, hue 322, kit `null`, realm 6). Family 32 has no recurring-objects table and no kit yet. See Open questions 1.
- **Builds on:** 001 Marks that stand for things (built: `src/pages/000/001.js`). Nearby: 2910 (not checked, not used).
- **Page tier:** **tour**. The catalog record has `topics`, so this is a theme. The tour teaches the core idea once. The eight topics (how adults learn, input and output, vocabulary, grammar, pronunciation, immersion, apps and classes, staying motivated) stay out of the page except as pointers in Breaks.
- **Shape to copy:** `src/pages/800/811.js` (sixth wave, theme tour) and its `.check.py`.

## 2. Core idea

You learn a language mostly from messages you can follow, and talk you cannot follow is not enough on its own.

## 3. Remember card

- **From:** 001
- **Question:** The Spanish word *casa* means house to a Spanish reader. What makes that work?
- **Choices:**
  - The letters look like a house. (0)
  - Both sides agreed what it means. (1)
  - It is the oldest Spanish word. (0)
- **Right:** Both sides agreed what it means.
- **Explanation:** A word is a mark that people agreed on. Each language has its own agreements, and learning one means learning its deals.

## 4. Hook

- **Object from the setting:** a phrasebook open on the counter of a station ticket window.
- **On screen:** A ticket window with glass and a counter. A clerk talks through the glass. A speech bubble holds **20 word tiles**: **9 are plain** (words the traveler can follow) and **11 are hatched** (words that go past). The phrasebook lies open on the counter, and its ribbon slips as the scroll goes. As the bubble arrives, the plain tiles light up first and the hatched ones stay hatched. The readout reads "9 of 20".
- **No symbols.** The tiles are words, drawn as short bars with no letters. Keep the 20 tiles and the 9 plain ones exactly. Card 3 counts the same bubble.

## 5. Guess

- **Question (locked card):** You move to a town where everyone speaks the language. For one year you hear it all day and take no classes. After that year, what is most likely true?
- **Options (value, plain label):**
  - `hear`: You understand it, because you heard it all day. **(tempting wrong)**
  - `follow`: You understand the parts you could follow. The rest went past you. **(right)**
  - `classes`: You understand nothing, because you took no classes. **(wrong)**
- **"Why" text:**
  - `hear`: Hearing is not enough by itself. Talk you cannot follow goes past you, and it teaches little.
  - `follow`: Right. The words you can follow give you something to hang the rest on. Input helps only when you can understand it. Just any input is not sufficient.
  - `classes`: Not quite. Hearing teaches the part you can follow, with or without classes. Classes can help too, but relying on grammar lessons as the main route is not the answer. A balance is needed.
- **Source for the misconception:** [List of common misconceptions about language learning](https://en.wikipedia.org/wiki/List_of_common_misconceptions_about_language_learning), entry "Immersion is not always the best way to learn a language". The list says the misconceptions are *implied* and not stated, and it does not say how common they are. So the page must say **may**, e.g. "Some people may think that hearing it all day is enough." It must not say "common".
- **Note:** the guess uses immersion only as a setting for the core idea. The topic "immersion" is a later branch; the tour does not teach it.

## 6. Cards plan

Weight follows the pattern of `811.js` (1.0 to 1.6, scroll length). Scene names are the sheet names in section 7.

| scene | step | weight | tag | heading | what the text must say |
| --- | --- | --- | --- | --- | --- |
| window | hook | 1.6 | The scene | A sign you half read | A clerk talks through the glass: twenty words come out as one bubble. You can follow nine. The rest go past. Scroll to see which get through. |
| window | builds on 001 | 1.2 | Builds on 001 | A word is a deal | *Casa* means house to a Spanish reader, and the letters do not say so. People agreed it. Every language is a set of agreements, and learning one means learning its deals. |
| tiles | count | 1.3 | Count what you follow | Count the words you know | Take the twenty words in the bubble. You know nine. Nine out of twenty is 0.45, or 45 percent. That share is how much you follow. |
| window | guess (locked) | 1.0 | Your guess first | A year of hearing it | You move to a town where everyone speaks the language. For a year you hear it all day and take no classes. What is most likely true? Then the three choices from section 5. |
| tiles | watch | 1.4 | What gets through | Hearing is not following | Words you cannot follow stay hatched. Words you can follow fill in, from the words around them or from what the scene shows. Only the filled words teach you. |
| tiles | number | 1.3 | A number to aim for | About 95 in 100 | For English, one study counts the 3,000 most common word families as covering 95 percent of spoken talk. The grid shows the line: 95 filled, 5 hatched. Say "English" in the text. |
| stone | history | 1.2 | A little history | Two texts, one decree | The Rosetta Stone has one decree, cut in 196 BC in hieroglyphs, Demotic and Greek. A French-run newspaper in Egypt hoped the stone might be the key to reading hieroglyphs. Champollion announced his reading of the Egyptian in Paris in 1822. (No claim that the Greek did the work.) |
| tiles | try (marked) | 1.3 | Try it | Count your own | Pick a short text in a language you are learning. Count about twenty words. Count the ones you know, divide by the total, and write the percent. How many more known words would you need to reach 95 percent? |
| window | breaks (marked) | 1.3 | Where the picture stops | Sounds, grammar and talk | Counting words does not show sounds. Pronunciation is where starting young helps most, so this picture misses it. Whether trying to speak helps you find your gaps is disputed: Krashen says output is rare and that more input is the more reasonable strategy, and Swain says it can help. That debate has its own branch. |
| window | names (marked) | 1.1 | Now the real names | Words you follow and words you count | Name each plain term and its real name (section 10). Keep it to the list. |

Card count: 10 (8 to 12). Marked: Names (row 10), Breaks (row 9), Try (row 8).

Notes for the builder:
- Card 5 uses the word "follow" from the guess. Card 10 adds the real name *comprehensible input* and gives *vocabulary coverage* as the real name of the share on card 3.
- No card teaches vocabulary, grammar, pronunciation, apps, classes or motivation. Those are topics.

## 7. Scenes needed

The family has no kit. Every family-kit piece below is new and goes to the theme-designer (kit prefix **PB**, free: the taken prefixes are CF, FD, HB, MK, MS, WS, WX). Pieces are named in the setting's words.

**Sheet `window` (cards 1, 2, 4, 9, 10)**
- a station ticket window with glass and a counter: family kit (new, `PB.window`)
- a clerk behind the glass, a stick figure: family kit (new, `PB.clerk`)
- a traveler, a stick figure: family kit (new, `PB.traveler`) (the Harbor has its own dockhand, which is not reused)
- a phrasebook open on the counter, with a ribbon bookmark: family kit (new, `PB.phrasebook`)
- a speech bubble with word tiles: family kit (new, `PB.bubble`)
- a station sign with two lines: family kit (new, `PB.sign`), used for *casa* on card 2
- a house drawn as a plain outline next to the sign: one-off
- a ring of flash cards (for card 10 only, optional): family kit (new, `PB.cards`)

**Sheet `tiles` (cards 3, 5, 6, 8)**
- a row of word tiles, plain or hatched, with a readout strip, 20 tiles (card 3, 5, 8) or a grid of 100 (card 6): family kit (new, `PB.tiles`, with a row and a grid version)
- the 95 line on the grid: one-off, drawn in the page

**Sheet `stone` (card 7)**
- a tall stone stele with three bands of marks (top and middle hatched, bottom plain): one-off
- a folded newspaper sheet with a short headline: one-off

## 8. Numbers to compute

| where shown | value | formula and inputs |
| --- | --- | --- |
| window, card 1 bubble and readout | 9 of 20 plain | count of plain tiles in a 20-tile bubble (9 plain, 11 hatched) |
| tiles, card 3 | 45% | 9 / 20 × 100 = 45 |
| tiles, card 6 grid | 95 of 100 filled | 95 / 100 × 100 = 95 (95 filled, 5 hatched); the 3,000 word families figure is a sourced value, not computed |
| stone, card 7 | 196 BC, 1822 | sourced dates (section 12), not computed |
| practice 1, worked | 90% | 36 / 40 × 100 = 90 |
| practice 2, finish it | 57 known, 6 more | 0.95 × 60 = 57; 57 − 51 = 6 |
| practice 3, yours | 80%, 29 known, 5 more | 24 / 30 × 100 = 80; 0.95 × 30 = 28.5, so 29 words (28 / 30 = 93.3%, short of 95); 29 − 24 = 5 |

## 9. Practice

1. **Worked.** A 40-word message. You know 36 words. What is your coverage, and is it at the 95 percent line?
   - Step 1: 36 / 40 = 0.90.
   - Step 2: 0.90 × 100 = **90%**.
   - Step 3: 90 is below 95, so **no**. You are 5 points short.
2. **Finish it.** A 60-word text. You know 51 words.
   - Step 1: 51 / 60 = 0.85, so **85%**.
   - Step 2: 0.95 × 60 = **57** known words needed.
   - Step 3: 57 − 51 = **6** more words. (Answer: **6**.)
3. **Yours.** A 30-word text. You know 24 words. Give your coverage in percent, and the number of extra known words you need to reach 95 percent.
   - Answer: 24 / 30 = **80%**. Needed: 0.95 × 30 = 28.5, so **29** known words (28 gives 93.3%, which is short). Extra: 29 − 24 = **5** words.

## 10. Names

| plain name first | real name or symbol (last) | first card | real name shown |
| --- | --- | --- | --- |
| the words you can follow | comprehensible input (Krashen's term) | 5 | card 10 |
| the share of words you know | vocabulary coverage | 3 | card 10 |
| a word and its close forms | word family (card 6 only) | 6 | card 10 |
| the words you say | output (comprehensible output, Swain's term) | 9 (Breaks) | card 10 |

Tagged real names only in the names card. Krashen, Swain and Champollion appear by name only in cards 7 and 9, in the text.

## 11. Breaks

Counting words treats every word alike, and the picture cannot show sounds, grammar or talk. Pronunciation is where starting young helps most, so this picture misses the part where age matters. Whether speaking helps you find your gaps is disputed, and that debate belongs to the "Input and output" branch.

## 12. History

Each claim on its own line: `claim as it will appear | source URL | what the source says (under 25 words) | hedge needed`

- A decree from 196 BC is cut three times on the Rosetta Stone, in hieroglyphs, Demotic and Greek. | https://en.wikipedia.org/wiki/Rosetta_Stone | "three versions of a decree issued in 196 BC"; top two Egyptian, bottom Ancient Greek. | none; the date is the source's.
- A French-run newspaper hoped the stone might be the key to reading hieroglyphs. | https://en.wikipedia.org/wiki/Rosetta_Stone | "The anonymous reporter expressed a hope that the stone might one day be the key to deciphering hieroglyphs." (Courrier de l'Égypte) | say "hoped", "anonymous"; do not say it was true.
- Champollion announced his reading of the Egyptian scripts in Paris in 1822. | https://en.wikipedia.org/wiki/Rosetta_Stone | "Champollion announced the transliteration of the Egyptian scripts in Paris in 1822." | use "announced", not "solved". The source adds that full reading came later.
- Krashen's input hypothesis was first published in 1977. | https://en.wikipedia.org/wiki/Input_hypothesis | "first published in 1977"; developed "in the 1970s and 1980s." | "Krashen argues", not as settled fact.
- Learners move forward by understanding input a little above their level. | https://en.wikipedia.org/wiki/Input_hypothesis | "learners progress ... when they comprehend language input that is slightly more advanced than their current level." | "Krashen argues" (Breaks card, and the "follow" why text).
- Critics say the input hypothesis is hard to test. | https://en.wikipedia.org/wiki/Input_hypothesis | "Two of the main criticisms state that the hypotheses are untestable..." | "some critics say" (Open questions only; not on the page).
- Input must be comprehensible: just any input is not sufficient. | https://en.wikipedia.org/wiki/Input_hypothesis | "just any input is not sufficient; the input received must be comprehensible." | Use as stated. This is the consensus-level part of the core idea.
- Merely being in a place where the language is spoken does not guarantee comprehensible input. | https://en.wikipedia.org/wiki/List_of_common_misconceptions_about_language_learning | "Merely being immersed in a second-language environment is no guarantee of receiving comprehensible input." | the list implies the belief; say **may**.
- Relying on grammar lessons as the main route is not the answer; a balance is needed. | https://en.wikipedia.org/wiki/List_of_common_misconceptions_about_language_learning | "relying on grammar instruction as the primary means ... is also detrimental. A balance ... is necessary." | keep "a balance is needed"; no claim that grammar is useless.
- Starting young helps most with pronunciation. | https://en.wikipedia.org/wiki/List_of_common_misconceptions_about_language_learning | "The only exception to this rule is in pronunciation. Young children invariably learn ... native-like pronunciation, whereas ... only rarely reach..." | say "helps most" (source's word is "exception"); not "always".
- Swain says trying to speak can help learners notice gaps. | https://en.wikipedia.org/wiki/Comprehensible_output | "learners become aware of it and may be able to modify their output." | **may**; Swain does not claim output is solely responsible.
- Krashen argues output is rare, and that more comprehensible input is the more reasonable strategy. | https://en.wikipedia.org/wiki/Comprehensible_output | "the basic problem with all output hypotheses is that output is rare"; "providing more comprehensible input seems to be a more reasonable strategy than increasing output" | "Krashen argues"; do not paraphrase it as "adds little".
- For English, the 3,000 most common word families cover 95 percent of spoken talk. | https://en.wikipedia.org/wiki/Vocabulary_size | "The knowledge of the 3000 most frequent English word families ... provides 95% vocabulary coverage of spoken discourse." (cited there to Adolphs & Schmitt 2003, not opened) | English only; say "one study"; the source's date is 2003 (as cited).
- Optional, not on the page: the US Foreign Service Institute's courses run from 8 to 44 weeks, depending on the language. | https://en.wikipedia.org/wiki/Foreign_Service_Institute | "Enrollments may be 8–44 weeks, depending on the difficulty of the language and the individual's proficiency objectives." | "may"; the source gives no date; mark `as of` the page snapshot (2026-11-28).

## 13. Sources

- https://en.wikipedia.org/wiki/List_of_common_misconceptions_about_language_learning: **opened** (status 200). Used for the guess misconception, immersion, grammar, pronunciation.
- https://en.wikipedia.org/wiki/Input_hypothesis: **opened** (200). Krashen's theory and the critics.
- https://en.wikipedia.org/wiki/Comprehensible_output: **opened** (200). Swain's output hypothesis and Krashen's reply.
- https://en.wikipedia.org/wiki/Vocabulary_size: **opened** (200). The 95 percent line for English.
- https://en.wikipedia.org/wiki/Rosetta_Stone: **opened** (200). Dates and history.
- https://en.wikipedia.org/wiki/Foreign_Service_Institute: **opened** (200). Optional line only.
- Wikipedia is a secondary reference. The primary papers (Swain 1985 and 1995, Krashen 1985, Adolphs & Schmitt 2003) were **not opened**. The primary-paper hosts that were tried (PubMed, PMC, Purdue, a Karpicke PDF, Cambridge, core.ac.uk) returned 000. So every primary claim is held at the level of the Wikipedia wording. The auditor should check the primary papers if it can.
- **Unreachable (not used):**
  - https://pubmed.ncbi.nlm.nih.gov/19358016/ (000)
  - https://www.purdue.edu/newsroom/research/2011/110120KarpickeScience.html (000)
  - https://pcllab.github.io/downloads/2009/2009_Karpicke_Butler_Roediger.pdf (000)
  - https://pmc.ncbi.nlm.nih.gov/articles/PMC3374577 (000)
  - https://www.state.gov/foreign-language-training (000) and its web archive copy (000)
  - https://www.britannica.com/topic/Rosetta-Stone (403)
  - https://www.britishmuseum.org/collection/object/Y_EA24 (000)
- **Search summary only (not used on the page):** FSI class-hour figures (about 600–750 hours for Spanish, about 2,200 for Japanese) came from search summaries of blog-type pages, not from an opened FSI source.

## 14. Open questions

1. **The setting has no kit and no objects.** "The Phrasebook" is named in `families.json`, but there is no recurring-objects table in `teaching-guide.md` and no kit. The builder needs a `needs-theme.md` for the theme-designer. The objects proposed in section 7 are a starting list: phrasebook, ticket window, clerk, traveler, speech bubble, station sign, word tiles, flash cards. The theme-designer should check them against the other 2xxx and 3xxx families.
2. **Speaking is contested.** The core idea and the guess stay with the consensus (understood input). The role of output is disputed: Swain says it can help, and Krashen says output is rare and that more input is the more reasonable strategy. The page keeps this to Breaks. The user should decide whether the tour says more. If so, it belongs in the "Input and output" branch.
3. **The misconception is implied, not measured.** The misconceptions list does not say how common the immersion belief is. The page must say "may". If the user wants a stronger misconception source, a primary study on learners' beliefs about input is needed. None was reachable.
4. **The 95 percent line is English and from one 2003 study** (cited on Wikipedia). The page must say "English" and "one study". The user should decide whether a general-language tour should show an English-only number at all. If not, drop card 6 and fold the count into card 3.
5. **Krashen's theory is contested.** Critics say it is untestable. The page attributes the input idea to Krashen and keeps the critics out of the cards.
6. **The Rosetta link is only a history hook.** The sources do not say the Greek text decoded the Egyptian. The card does not say so. If the builder wants the stronger claim, it needs a source this environment could not reach.
7. **FSI class hours.** The 600 to 750 hours (Spanish) and 2,200 hours (Japanese) figures appear only in search summaries and were not verified. The page does not use them. If the user wants them, they need the FSI primary page, which was unreachable.
8. **Nearby 2910** was not checked for a page or a catalog record. It is not used.
9. **Immersion is a topic.** The guess uses a year in a town only to show the core idea. The builder must not teach immersion depth; that is for the topic branch.
