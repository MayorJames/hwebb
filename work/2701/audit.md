# Fact audit: 2701 What religion is for

Audited 2026-11-29 by fact-auditor. Page: `src/pages/2700/2701.js` (checks: `2701.check.py`). Project root `/home/user` (the copy under `/home/user/hwebb` is stale: its engine and kit files differ).

## Verdict

**fix before publishing**

No headline number is wrong. Two claims need rewording (the Ofsted sentence and the Smart attribution in the intro). Several sources are weaker than the page says, and the Marx translation and the Ofsted review are still unverified.

## Errors

Most serious first.

1. **error** | card 3 (reveal, "Check it"): "The Church Times reports that in 2021 Ofsted, the schools inspector for England, warned that treating science as fact and religion as opinion can lead pupils to doubt religion's credibility." | The only text we hold (the research note's summary of the Church Times, not opened) says the review's warning is about "a lack of attention to the nature of knowledge", and gives "treating science as factual and religion as opinion" as the example. The card makes the example the cause. | Match the card to the summary's wording, or drop the sentence until UNVERIFIED 2701-1 is closed. Keep the "reports" and "can" hedges. | How checked: `fetch.py` on churchtimes.co.uk and gov.uk: both STATUS 000. WebSearch found the gov.uk review page but not the passage. Research note section 12B item 12 is the only source of the wording. Unresolved.

2. **error** | intro: "As Ninian Smart set up the field, you describe what is done and what it means to the people who do it, and you take no side on whether the beliefs are true." | Wikipedia (Ninian Smart) says Smart's field is "agnostic on the truth of religious claims" (the "take no side" part is right). It does not say the field is description of what things mean to believers. It says the reverse: religious studies "is interested in why people believe that their religious statements or experience is true, thus description, although vital, must 'transcend the informative'". The Breaks card says the same ("describing is only part of the job"). | "As Ninian Smart set up the field, it takes no side on whether religious claims are true. He also said description is not the whole job (see Breaks)." | How checked: `fetch.py https://en.wikipedia.org/wiki/Ninian_Smart --grep agnostic` and `--grep "interested in why"`.

3. **improve** | card 9 (Breaks), aside: "Just before it, he says religious suffering is a sign of real suffering and also a protest against it." | Wikipedia's rendering of the passage: "the expression of real suffering and a protest against real suffering". "sign" is a loosening of "expression", and it is not in quote marks. | "…he says religious suffering is an expression of real suffering and a protest against it." | How checked: Wikipedia Opium_of_the_people, saved text, line "Religious suffering is, at one and the same time, the expression of real suffering…".

4. **improve** | card 9 (Breaks), aside: "Opium was widely used as a medicine then." and the sources label "Laudanum: opium as a widely used medicine in the 19th century". | Wikipedia's Laudanum article says "opium derivatives were among the most effective of available treatments, so laudanum was widely prescribed". It does not say opium in general was "widely used as a medicine". | "Laudanum, an opium medicine, was widely prescribed then." Change the source label to match. | How checked: Wikipedia Laudanum, `--grep widely prescribed`.

5. **improve** | card 9 (Breaks), aside: the translation credit and year, "English wording of A. Jolin and J. O'Malley (1970), as quoted on Wikipedia." | Wikipedia's citation says "[1843] 1970 … translated by A. Jolin and J. O'Malley, edited by J. O'Malley. Cambridge University Press." The quote itself matches Wikipedia's rendering word for word. Primary text (marxists.org) is unreachable. A WebSearch summary says one marxists.org copy credits O'Malley alone with "Oxford University Press, 1970", another credits Jolin and O'Malley, and Cambridge's 1994 "Marx: Early Political Writings" lists O'Malley as translator. The 1970 Cambridge edition was not confirmed. Copyright of the 1970 wording is not checked. | Keep "as quoted on Wikipedia" (it is accurate). Say "Wikipedia gives 1970" if the year is kept. Before publishing, the user should choose a translation clear to quote (see UNVERIFIED 2701-2). | How checked: Wikipedia Opium_of_the_people (ref. "Marx, Karl. [1843] 1970"); fetch.py to marxists.org and cambridge.org: 000; WebSearch (summaries only).

6. **improve** | card 6 (parts) and practice 2: "On the steps, three show: the climb (what is done), the board (groups and leaders), the basin and steps (things and places). Four are hatched." Parts scene label: "Three are lit and lettered on the picture". | The mapping of the steps picture onto three of Smart's parts is our own choice (the code comment says "our own mapping, not a claim from a source"). The card states it as what the picture shows, and the practice 2 answer (4, and the four named parts) depends on it. | "In our picture, three of them show: …" and say that the other four are not drawn here. Or drop the counts. See UNVERIFIED 2701-7. | How checked: `src/pages/2700/2701.js` line 16 comment; research note section 8.

7. **improve** | card 7 (history): "Other scholars answered 'what is it for?' in other ways. One is on the Breaks card." | The Breaks card holds Smart's view and the Marx aside, not a named scholar's answer to "what is it for". The reader is sent to a card that does not say it. | "Marx's line, on the Breaks card, is one of those answers." Or "Marx's line on the Breaks card is one of these." | How checked: card texts 7 and 9 (dump of the page strings).

8. **improve** | card 7 (history): "He traced religion to life in a group: the security of living together." | Wikipedia (Elementary Forms): "the emotional security attained through communal living". "emotional" is dropped. | "the emotional security of living together." | How checked: Wikipedia Elementary_Forms_of_Religious_Life, `--grep security`; full article text saved and searched.

## Contradictions between cards

- Intro (Smart "takes no side", description as the method) against the Breaks card ("describing is only part of the job", Smart asks why people believe). Not a numerical clash, but the two cards describe Smart's position differently. Fixed by error 2.
- Title "What religion is for" against the Breaks card ("does 'what it is for' have one answer? left open"). The user decided to keep the title (research note section 14, item 2). Noted, not a fault.
- All numbers agree across cards and scenes: 12 climbers (card 5, tally scene, readout), 5/4/3 (card 5, tally, practice 1), seven parts (card 6, parts scene, card 8, practice 2), three shown and four not (card 6, parts scene readout, practice 2), 1912 (card 7 and scene), 1954 (card 8 and scene readout), "two accounts, one climb" (card 4 and insider scene).

## Unchecked numbers and suggested `ok(...)`

Readouts not checked by `2701.check.py`:

- notes/mark readout (`Questions = three`): `ok(RD('notes','mark',656,640,1) == [('Line 1','done'),('Line 2','meant'),('Line 3','fits'),('Questions','three')], '2701 notes readout: three questions')`
- notes/insider readout (`Accounts = two`, `Climbs = one`): `ok(RD('notes','insider',656,640,1) == [('Middle line','inside'),('Other lines','outside'),('Accounts','two'),('Climbs','one')], '2701 insider readout: two accounts, one climb')`
- Names drawer "1954" (`page['names'][1]`, "Pike coined the pair in 1954"): `ok('coined the pair in 1954' in ' '.join(b for _, b in page['names']), '2701 names drawer: Pike 1954')`
- Card 4 "Two accounts, one climb.": `ok('Two accounts, one climb.' in CT[IDX[('notes','insider')]], '2701 insider card: two accounts, one climb')`

## Weak checks and replacements

- `2701.check.py` line 171: `1843 < 1844`. Literal against literal; cannot fail. Delete it. The string checks on the same line already test the dates.
- Line 91: `PAGE_JS.read_text().count('GO = TOTAL - BASIN - SIT') == 1` tests source text, not the shown number. It cannot catch a wrong value. The readout checks (lines 96, 101, 105, 107) test what is shown. Delete or keep as a style note.
- Line 90: `(n_total, n_basin, n_sit, n_in) == (12, 5, 4, 3)` checks the model against its own literals. It does not test the page. Keep only as a sanity check of the model.
- Line 130: `count(' is ') >= 9`. Loose: any sentence with " is " passes. Replace: `ok(all(f'{PLAIN[x]} is {x}' in sc('parts','names',656,640,1)['label'] for x in SMART), '2701 names scene label gives each part its real name')`
- Line 152: `str(2021) in t4`. Any "2021" passes. Replace: `ok('in 2021 Ofsted' in t4, '2701 reveal card: Ofsted review in 2021')`
- Line 190: `len(page['sources']) == 9` and the host regex test the list's shape, not what each source says. Replace with a per-source phrase check against a saved copy of each opened text (for example `work/2701/sources/`). Phrases: Smart "avoids the problem of defining altogether" and "In 1967 he established the first department of religious studies in the United Kingdom"; Pike "coined in 1954 by linguist Kenneth Pike"; Durkheim "things set apart and forbidden" and "emotional security attained through communal living"; Religion "no scholarly consensus"; Opium "print run of just 1,000 copies" and "published in February 1844"; Critique "in 1843" and "in 1844"; Marxism_and_religion "Lenin repeated"; Laudanum "widely prescribed". The Church Times entry cannot be checked this way.
- Lines 160, 163, 157 (`'1912' in t8`, `'1967' in drawer`): substring checks on short numbers. Acceptable, but exact phrases ("Durkheim, 1912", "Lancaster in 1967") are safer.

No float `==` comparisons. The geometry tolerance (0.15 px, lines 139–140) is fine for drawing checks.

## Guess

- Options: `neither` (the tempting wrong answer, "Religion is only opinion, so nothing about it can be known"), `believer`, `both` (right). The wrong picks are plausible learner views. The reveal explains "both" correctly, and the "why" text and scene notes match the picture ("You said neither…", "You said only the believer…").
- The tempting answer rests on the Ofsted claim (pupils in English schools) which is unverified. Adult learners may not hold it. The research note said so (section 14, item 4). Keep, but the reveal should not lean on the Ofsted sentence until error 1 is fixed.

## Sources

| claim | source | status | note |
| --- | --- | --- | --- |
| Smart's seven parts, in order (doctrinal … material) | en.wikipedia.org/wiki/Ninian_Smart | confirmed | Wikipedia's list matches. Plain names (what is taught, etc.) are our wording, not Smart's. |
| Smart: "avoids the problem of defining altogether" | Ninian_Smart | confirmed | |
| Smart: first UK department of religious studies, Lancaster, 1967 | Ninian_Smart | confirmed | |
| Smart: agnostic on the truth of religious claims; interested in why people believe | Ninian_Smart | confirmed | |
| Intro: "you describe what … it means to the people who do it" attributed to Smart | Ninian_Smart | mismatch | error 2 |
| Pike coined emic and etic, 1954 | en.wikipedia.org/wiki/Emic_and_etic | confirmed | |
| Pike, Harris and others: insiders and outsiders can each give either kind; "some researchers" | Emic_and_etic | confirmed | Source's own hedge kept. |
| Durkheim, 1912, the book | Elementary_Forms_of_Religious_Life | confirmed | secondary; UNVERIFIED 2701-6 |
| Durkheim: essence is the sacred, "things set apart" | Elementary_Forms_of_Religious_Life | confirmed | |
| Durkheim: religion traced to communal security | Elementary_Forms_of_Religious_Life | weaker | "emotional" dropped; error 8 |
| No scholarly consensus on defining religion | en.wikipedia.org/wiki/Religion | confirmed | |
| Marx's two-sentence quote, as Wikipedia renders it | en.wikipedia.org/wiki/Opium_of_the_people | confirmed | Exact match to Wikipedia's rendering. Primary text unreachable. |
| Marx wrote 1843; introduction published February 1844 in Deutsch-Französische Jahrbücher | Opium_of_the_people; Contribution_to_the_Critique… | confirmed | Both articles agree. |
| Translation "A. Jolin and J. O'Malley (1970)" | Wikipedia citation only; marxists.org and cambridge.org unreachable (000) | unreachable | Search summaries conflict on credit and publisher (improve 5). UNVERIFIED 2701-2. |
| "expression of real suffering and a protest" paraphrased as "a sign … and also a protest" | Opium_of_the_people | weaker | improve 3 |
| "Opium was widely used as a medicine then" | Laudanum | weaker | source says laudanum "widely prescribed"; improve 4 |
| Readers take the line more than one way | Opium_of_the_people (several readings listed) | confirmed | Not quoted; consistent with the article. |
| Later leaders, Lenin among them, repeated the line | en.wikipedia.org/wiki/Marxism_and_religion | confirmed | "In The Attitude of the Workers' Party to Religion, Lenin repeated that religion is the 'opium of the people'" |
| Ofsted 2021 review: "treating science as fact … can lead pupils to doubt religion's credibility" | churchtimes.co.uk/articles/2021/14-may/… (000); gov.uk (000) | unreachable | error 1. WebSearch found the review's gov.uk page (published 12 May 2021) but not the passage. UNVERIFIED 2701-1. |
| Church Times article as the source for the Ofsted sentence (URL) | churchtimes.co.uk | unreachable | The URL has not been seen in any result. Sources list already says we could not open it. |
| "the schools inspector for England" | none (gov.uk 000) | none | Ofsted's remit is English schools; general knowledge, minor. |
| McKinnon 2005 (not on the page) | abdn.elsevierpure.com, doi.org, hdl.handle.net (all 000) | unreachable, not relied on | Page does not cite McKinnon now; "medicine" comes from Laudanum. UNVERIFIED 2701-3. |
| Cyril Smith "Karl Marx and Religion" (not on the page) | marxists.org (000) | unreachable, not relied on | UNVERIFIED 2701-4. |
| "Usually it is the middle one" (Try card) | none | none | Teaching remark. UNVERIFIED 2701-8. |
| Remember card: flags agreed in advance (001) | src/pages/000/001.js | confirmed | 001 uses the harbor master's code book "agreed in advance". |
| Outro: 2702 stories, 2712 practice, 2703–2709 traditions | src/catalog/2700.json | confirmed | 2702 Mythology, 2712 Ritual, prayer and pilgrimage, 2703–2709 are traditions. |

## Wording

Five at most; only what blocks reading.

1. Card 6 and practice 2 list the parts with "and" inside each item: "…what people feel, groups and leaders and things and places." Use semicolons or a list.
2. Card 6's tag ("A scheme of study") and the parts-scene label ("Smart's") name the real thing before the Names card, which breaks "real name last". Use a plain tag ("Seven parts to study").
3. Reveal card: "credibility" is not a common word here. "Believable" or "trusted" would do.
4. The source label "Smart's ... siding with no truth claim" (sources list, entry 1) is unclear. Use "agnostic about whether religious claims are true" (link label only).
5. Try card: "Usually it is the middle one." is an unsourced generalisation. Use "Often" or give the reason (see UNVERIFIED 2701-8).

## Confirmed

Re-derived and found right, by computing and reading the source:

- Crowd: 12 = 5 + 4 + 3, so 12 − 5 − 4 = 3. Tally strokes (11 upright and one slash for the fifth of the basin group), the tally readout at every step, the caption "made up". Practice 1 answer 3.
- Parts: 7 listed, 7 − 3 = 4 unseen (doctrinal, mythological, ethical, experiential). Readout 7/3/4. Practice 2 answer 4.
- Dates: Durkheim 1912; Pike 1954; Lancaster 1967; Marx written 1843, published February 1844; Ofsted "2021" (the review was published 12 May 2021, per a search summary; the Church Times link date is 14 May 2021).
- Smart's list, Pike's coinage and Harris line, "Some researchers", Religion's "no scholarly consensus", Lenin, the Marx quote text, Laudanum (partly), the 1843/1844 Critique dates.
- The page's `2701.check.py` passes 90 of 90 (`python tests.py answers 2701`). The engine's family header is correct in `/home/user/src` (`Math.floor(code/100)` gives class 27, "Religion and belief", "The Temple Steps", hue 283). The engine bug in `build.md` is not in the real source.

## Unverified log (work/UNVERIFIED.md)

At 21:45:03 UTC, while this audit ran, another writer rewrote `work/UNVERIFIED.md`. It now holds only ten 3201 rows. The title, the 4201 section, the 2701 section and the 3201 heading are gone. I did not write to the file, to avoid racing that writer. The replacement text for the 2701 rows is below, ready to paste back under a restored title. The conductor should restore 4201 and 2701 from the earlier copy and confirm the 3201 rows.

Replacement for 2701-1, 2701-2, 2701-3 and 2701-6 (status and "have" cells), and new rows 2701-7 and 2701-8:

- **2701-1** | Ofsted 2021 RE review: treating science as fact and religion as opinion can lead pupils to doubt religion's credibility | Card 3 and Sources. Church Times, search summary only; churchtimes.co.uk and gov.uk both STATUS 000 (2026-11-29). WebSearch found the gov.uk review page (published 12 May 2021) but not the passage. Research note quotes the review as "a lack of attention to the nature of knowledge can lead pupils to doubt religion's credibility", with the science/religion pair as the example. Card 3 makes the example the cause. | Open the review text on gov.uk or a PDF copy; open the Church Times article; set card 3 to the review's wording, or drop the sentence | open (wording mismatch; primary unreachable)
- **2701-2** | Marx passage and its translation (Jolin and O'Malley 1970); February 1844 publication; print run about 1,000 | Wikipedia (opened 2026-11-29). The two-sentence quote matches Wikipedia's rendering word for word. Wikipedia's citation: "[1843] 1970 … translated by A. Jolin and J. O'Malley, edited by J. O'Malley. Cambridge University Press". WebSearch summaries conflict: one marxists.org copy credits O'Malley alone with Oxford University Press, 1970; another credits Jolin and O'Malley; Cambridge's 1994 "Marx: Early Political Writings" lists O'Malley. No 1970 Cambridge edition confirmed. Copyright not checked. marxists.org and cambridge.org 000. | Open a primary text; confirm the 1970 edition, publisher and credit; confirm copyright or use a public-domain translation. Page quotes only the two-sentence line, attributed as quoted on Wikipedia. | open
- **2701-3** | McKinnon 2005 | Search summary only. abdn.elsevierpure.com, doi.org, hdl.handle.net all 000 (2026-11-29). Not cited on the page now; "medicine" rests on the Laudanum article. | Open the paper or abstract | open (not relied on)
- **2701-6** | Durkheim (1912): essence is the sacred; traced to communal life | Wikipedia (Elementary Forms), re-read 2026-11-29: "things set apart and forbidden"; "emotional security attained through communal living". Page drops "emotional". archive.org and gutenberg.org 000. | Open Durkheim (1912, English translation or French) | open (Wikipedia wording matched; primary not opened)
- **2701-7** | Mapping of the steps picture onto three of Smart's parts (climb = ritual, board = institutional, basin and steps = material), so four parts are "not shown" | Card 6 and practice 2 ("4"). Our own choice; code says so, card does not. | Say on the card that this is our reading of the picture, or drop the counts | open (design choice)
- **2701-8** | "Usually it is the middle one" (Try card) | No source; teaching remark | Reword to "often" with a reason, or drop "usually" | open (no source)

Logging: `AUDIT-FIX` (two errors, several weaker sources, unreachable primaries). No headline number is wrong, so not `AUDIT-WRONG`.
