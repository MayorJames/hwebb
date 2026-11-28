# The wider web: every subject, not just STEM

`CURRICULUM.md` planned 131 themes, all of them mathematics, physics and engineering. This file widens the plan to everything people learn. It adds **622 themes in 49 new families**, grouped into **11 realms**, and the catalog now holds all of them (757 trunk nodes).

Nothing here changed the 57 pages already built, their codes or their links.

## What changed, in short

| | Before | Now |
| --- | --- | --- |
| Realms (new level, the broad areas) | none | **11** |
| Families (one subject area, one arm of a realm) | 10 | **59** |
| Themes (trunk nodes) | 135 | **757** |
| Planned topics (each theme lists about 8) | about 1,180 | **about 6,150** |
| Projected lessons (about 8 per topic) | about 9,400 | **about 49,000** |
| Projected total | about 10,700 | **about 56,000** |

That is inside the 10,000–100,000 range the architecture was built for.

## How we checked it is wide enough

A list of subjects can always feel complete to the person who wrote it. So every family was checked against three outside classification systems, written from memory (worth a second look before anyone quotes them):

| Library of Congress class | Where it lives here |
| --- | --- |
| A General works | 41 Media (libraries, information), 23 Thinking and knowing |
| B Philosophy, psychology, religion | 26 Philosophy, 24 Psychology, 25 Brain, 27 Religion |
| C Auxiliary sciences of history | 42 Doing history (archaeology, sources, dating) |
| D World history | 43 Ancient, 44 Medieval to 1800, 45 Modern, 46 Regions |
| E–F History of the Americas | 46 Regions (North America, Latin America), 43 and 44 (the Americas before Columbus) |
| G Geography, anthropology, recreation | 39 Geography, 38 Society (anthropology), 57 Sports and games, 58 Outdoors |
| H Social sciences | 33 Economics, 34 Business, 38 Sociology, 40 Culture, 54 Personal money |
| J Political science | 35 Politics, 37 War and peace |
| K Law | 36 Law |
| L Education | 28 Education |
| M Music | 50 Music |
| N Fine arts | 48 Visual arts, 49 Design, 51 Stage and film, 52 Crafts |
| P Language and literature | 29 Linguistics, 30 Writing, 31 Literature, 32 World languages |
| Q Science | 000–900 (math and physics), 10, 12, 13, 15, 16 |
| R Medicine | 17 Body and medicine, 19 Health |
| S Agriculture | 18 Farming and food |
| T Technology | 11 Engineering, 20–22 Computing, 52 Crafts, 53 Cooking |
| U Military science | 37 War and peace |
| V Naval science | 37 War and peace, 11 (ships) |
| Z Bibliography, library science | 41 Media |

The UNESCO fields of education (ISCED-F 2013) have 11 broad fields; each has a home too: generic and personal skills (23, 30, 54–56), education (28), arts and humanities (26–27, 29–32, 42–52), social sciences and information (24, 33, 35, 38–41), business and law (34, 36), natural sciences and mathematics (000–900, 10, 12–16), computing (20–22), engineering and construction (11, 49, 52), agriculture and veterinary (18), health and welfare (17, 19), and services such as hospitality, transport and security (53, 55, 57, 58, 37).

The Dewey ten classes line up as well: 000 computing and information (20–22, 41), 100 philosophy and psychology (23–26), 200 religion (27), 300 social sciences (28, 33–41), 400 language (29, 30, 32), 500 science (all the STEM families), 600 technology and home (11, 17–19, 34, 53, 55), 700 arts and recreation (48–52, 57, 58), 800 literature (31), 900 history and geography (39, 42–47).

**What the check found.** Nothing in those lists is left without a family. A few things sit in two places on purpose (for example *climate* is in Earth science and again in Environment, and *cooking* touches both food science and the kitchen), and the duplicates cross-link as "nearby".

## The structure

- **Realm → family → theme → topic → lesson.** A realm is a broad area (*Life and health*). A family is one subject in it (*Human body and medicine*). Everything from theme down works as before.
- **Codes.** A code's family is the code divided by 100. `302` is in family 3 as before; `1201` is theme 1 of family 12 (Chemistry). Families 0–9 keep their 3-digit codes, families 10–58 use 4 digits. Nothing already built moved.
- **Family numbers are permanent and have no gaps** (`build.py` checks this). New families go on the end; realm membership lives in `families.json` (`realm`) and `realms.json`, not in the number.
- **The map shows one level at a time.** The whole web has one arm per realm (11). Tapping a realm shows one arm per family (3–9). Tapping a family opens the branch diagram, as before. Back steps up one level.

## Prerequisites: what we fixed on the way

The first draft linked subjects to each other too freely, so a history theme ended up needing chemistry, and the web grew 45 steps deep. The rule now:

- A theme **builds on** (a real prerequisite) only the earlier themes in its own family, plus a few real needs across subjects.
- Other links between subjects are **nearby**: related, but you could start without it.
- Every family starts at shallow anchors (`001`–`012`, `111`, `305`, `707` …) so that it begins near the center of the web.
- Subjects that really do sit on top of deep maths or physics (Higher mathematics, Engineering, quantum chemistry, deep learning) keep those links.

Result: the deepest new chain is 27 steps, shorter than the existing calculus-to-physics chain (29). The longest chains are in Chemistry, Engineering and Higher mathematics. Most families are 2 to 12 steps deep.

## The 49 new families (and the 10 existing)

### Mathematics and logic

| Family | Setting | Themes | A few of them |
| --- | --- | --- | --- |
| `000` Symbols and reasoning (existing) | The Harbor | 12 | Marks that stand for things, How many?, A line of numbers, Ones, tens, hundreds |
| `100` Number and arithmetic (existing) | The Market | 12 | Putting together, taking away, Groups of groups, Parts of a whole, Tenths and hundredths |
| `200` Algebra and functions (existing) | The Workshop | 12 | A box for an unknown, Balancing both sides, More than, less than, A machine for numbers |
| `300` Shape and space (existing) | The Surveyor's Field | 13 | Points, lines, angles, Right triangles, Round things, How much space |
| `400` Calculus (existing) | The Waterworks | 15 | Two things changing together, A steady rate, and rate times time, Piling up when the rate changes, How good is your guess? |
| `500` Advanced calculus (existing) | The Weather Station | 13 | Adding up forever, Paths drawn by time, Surfaces over a map, Steepness in every direction |
| `600` Linear algebra and discrete math (existing) | The Rail Yard | 12 | Length and lining up, Grids of numbers that act, Stretching space, How much area changes |
| `700` Chance and data (existing) | The County Fair | 13 | Ways to choose, How likely?, Numbers that come out of chance, Center and spread |
| `1000` Higher mathematics | The Study | 13 | Collections and their rules, Whole numbers, deeply, Making limits exact, Number systems made of rules |

### Physics and engineering

| Family | Setting | Themes | A few of them |
| --- | --- | --- | --- |
| `800` Classical physics and engineering (existing) | The Machine Shop | 20 | Where, how fast, how fast that changes, Pushes and pulls, Lifting and moving costs, Hits and bounces |
| `900` Modern physics (existing) | The Observatory | 13 | Fast clocks run slow, Light comes in lumps, Fingerprints of atoms, Wave or particle? |
| `1100` Engineering and technology | The Works | 14 | Making things that work, Stuff that holds up, Holding things up, Moving and storing water |

### Chemistry, Earth and space

| Family | Setting | Themes | A few of them |
| --- | --- | --- | --- |
| `1200` Chemistry | The Laboratory | 15 | Stuff and its states, Atoms and the table, How atoms stick, Counting atoms |
| `1300` Earth science | The Quarry | 12 | Our rocky planet, Rocks and minerals, Shaping the surface, Reading the past in rock |
| `1400` Environment and sustainability | The Wetland | 10 | How nature fits together, Energy for everything, Dirty air, water and ground, Warming world |
| `1500` Astronomy and space | The Star Deck | 10 | The sky above, Our solar system, Telescopes and light from far away, Stars |

### Life and health

| Family | Setting | Themes | A few of them |
| --- | --- | --- | --- |
| `1600` Life science | The Greenhouse | 14 | What counts as alive, Cells, Passing it on, The code in every cell |
| `1700` Human body and medicine | The Clinic | 14 | The body's parts, Heart, blood and breath, Fuel in, waste out, Moving and holding |
| `1800` Food, farming and nature | The Farm | 14 | Growing plants, Fields and crops, Raising animals, Pests, weeds and plant disease |
| `1900` Health and wellbeing | The Track | 12 | Eating well, Moving well, Sleeping well, Staying well |

### Computing and information

| Family | Setting | Themes | A few of them |
| --- | --- | --- | --- |
| `2000` Programming and software | The Terminal | 13 | Telling a computer what to do, Remembering things, Deciding and repeating, Packaging steps |
| `2100` Computer systems and networks | The Server Room | 10 | Inside the box, The program that runs programs, Storing bits, Computers talking |
| `2200` AI and data science | The Data Lab | 10 | Getting data in shape, Showing data, Learning from examples, Networks that learn |

### Mind and knowledge

| Family | Setting | Themes | A few of them |
| --- | --- | --- | --- |
| `2300` Thinking and knowing | The Thinking Room | 13 | Is that really true?, Good and bad arguments, How we fool ourselves, How science finds out |
| `2400` Psychology | The Observation Room | 14 | Why people do what they do, Seeing, hearing and sensing, Learning from experience, Remembering and forgetting |
| `2500` Brain and behavior | The Brain Lab | 12 | Neurons, A map of the brain, Senses in the brain, Moving |
| `2600` Philosophy | The Porch | 13 | Questions with no lab, Good reasons, What is real?, How do we know? |
| `2700` Religion and belief | The Temple Steps | 13 | What religion is for, Stories of gods and heroes, Hinduism, Buddhism |
| `2800` Education and learning | The Classroom | 12 | How people learn, Teaching, Making a lesson, Checking what was learned |

### Language and literature

| Family | Setting | Themes | A few of them |
| --- | --- | --- | --- |
| `2900` Language science | The Word Mill | 13 | How we make sounds, Sound patterns, Building words, Building sentences |
| `3000` Reading, writing and speaking | The Writing Desk | 13 | Reading to understand, Words that fit, Sentences that work, A paragraph that holds |
| `3100` Literature and storytelling | The Library | 14 | What a story is, Characters and voice, Plot, setting and theme, Poems |
| `3200` World languages | The Phrasebook | 13 | How to learn a language, Spanish and the Romance languages, English and the Germanic languages, Slavic languages |

### Society and power

| Family | Setting | Themes | A few of them |
| --- | --- | --- | --- |
| `3300` Economics | The Exchange | 15 | Wants, limits and choices, Buyers, sellers and prices, Why prices respond, Businesses and costs |
| `3400` Business and management | The Office | 14 | How a business works, Keeping the books, Money for companies, Finding customers |
| `3500` Government and politics | The Town Hall | 13 | Who decides for us, States and nations, Democracy and elections, Other ways to rule |
| `3600` Law and justice | The Courthouse | 13 | Why rules, Where laws come from, Contracts, Harm and fixing it |
| `3700` War, peace and security | The War Room | 13 | Why nations fight, How wars are fought, Weapons and technology, Diplomacy |
| `3800` Sociology and anthropology | The Village Green | 14 | How groups work, Studying people in groups, Culture, Family and kinship |
| `3900` Geography and places | The Map Room | 12 | Where things are, Making maps, Landforms and climate, People on the land |
| `4000` Culture and identity | The Festival Street | 14 | Who am I?, Belonging to a people, Race, Gender |
| `4100` Communication and media | The Newsroom | 14 | How messages travel, News and reporting, Checking the facts, Telling stories with pictures and sound |

### The past

| Family | Setting | Themes | A few of them |
| --- | --- | --- | --- |
| `4200` Doing history | The Archive | 10 | What happened, and how do we know, Sources, Telling time, Digging |
| `4300` The ancient world | The Dig Site | 12 | Before writing, The first farmers, Mesopotamia, Egypt |
| `4400` Medieval and early modern world | The Castle Road | 13 | After Rome, Byzantium and the caliphates, Medieval Europe, China, Korea and Japan |
| `4500` The modern world | The Factory Town | 11 | Revolutions in work, Revolutions in government, Nations and empires, Reform and rights |
| `4600` Regions and peoples | The Crossroads | 9 | Africa, The Middle East and North Africa, South Asia, East Asia |
| `4700` Histories of ideas and things | The Museum | 12 | Numbers and counting, How science grew, Tools and technology, How medicine grew |

### Arts and design

| Family | Setting | Themes | A few of them |
| --- | --- | --- | --- |
| `4800` Visual arts | The Studio | 14 | Making marks, Light and form, Color, Arranging a picture |
| `4900` Design and architecture | The Drafting Room | 13 | Designing for people, Letters and layouts, Things you use, Screens and interfaces |
| `5000` Music | The Concert Hall | 14 | Beat and rhythm, High and low, Scales and keys, Stacking notes |
| `5100` Performing arts and film | The Theatre | 13 | Telling stories live, Acting, Staging a show, Dance |
| `5200` Crafts and making | The Craft Shed | 12 | Tools and a safe shop, Wood, Metal, Clay |

### Everyday life

| Family | Setting | Themes | A few of them |
| --- | --- | --- | --- |
| `5300` Food and cooking | The Kitchen | 12 | Kitchen basics, Heat and food, Prep work, Boiling, frying and roasting |
| `5400` Money and personal finance | The Bank Counter | 13 | Earning and spending, Budgets, Saving, Credit and debt |
| `5500` Home and family | The Home | 13 | A place to live, Keeping a home, Simple repairs, Building and DIY |
| `5600` Work and career | The Workplace | 12 | Finding your path, Looking for work, Resumes and interviews, Your first job |
| `5700` Sports, games and play | The Playing Field | 14 | Why we play, Running, jumping and throwing, Ball sports, Racket and bat sports |
| `5800` Outdoors and travel | The Trailhead | 12 | Planning a trip, Finding your way, Reading the weather, Camping |

## What the pages will need

The teaching loop (Remember, Hook, locked Guess, Watch, Name, Break, Practice) works outside STEM, but "every number is computed in code" needs a plain reading there:

- **Where there are numbers** (economics, demography, music rhythm, nutrition, finance, linguistics counts), compute them in the page and in its check file, as now.
- **Where there are dates or places** (history, geography), the check file confirms the dates, orders and distances shown, from cited sources.
- **Where it is interpretation** (literature, philosophy, religion), the locked guess asks about a documented misconception or a checkable fact about the text, never "what is the right opinion".

New drawing kits will be needed. Likely ones: a **timeline and atlas** kit (history, geography, regions), a **staff and keyboard** kit (music), a **stage and screen** kit (performing arts and film), a **specimen** kit (life science, medicine, farming), a **flask and bench** kit (chemistry, kitchen), a **page and print** kit (language, writing, literature, media) and a **ledger** kit (business, personal money). The existing Rail Yard (600) and Observatory (900) kits are still to write.

**Care with contested ground.** Religion, politics, law, identity and war are in the web because they are part of what people learn. Their pages describe what a tradition, party or court says and attribute it. They do not pick a side, and each one cites its sources. The reader should be able to tell what is documented from what is argued.

## Open decisions

1. **Are 59 families the right cut?** Some are small (World languages, Religion), some could split later (Economics into micro and macro). Each theme can move without changing codes inside its family.
2. **Is everyday life in scope?** Cooking, money, home, work, sport and travel are included. They are the easiest to cut if the web should stay academic.
3. **What goes first?** Suggested: Chemistry, Life science and Economics (largest audiences, clear misconceptions, numbers to compute), then History's *Doing history* and *Ancient world*, then Music (needs the staff kit).
4. **Themes written for review.** The 622 new themes and their topics were drafted in one pass. Expect some titles and orderings to change when each family gets its research note.
