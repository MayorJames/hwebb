# Curriculum plan: filling 10,000 nodes

This is a draft plan for growing Learning Web from 100 nodes to about 10,000. It sets out:
- how the subject is divided up
- how each part is ordered from simple to complex
- how prerequisites stay honest at that size
- the order we fill it in

The second half lists all 131 themes, each with its builds-on themes and its topics, simplest first.

**This file covers the first 131 themes (maths, physics and engineering).** The wider plan, with 49 more families and 622 more themes outside STEM, is in `CURRICULUM-WIDE.md`; its structure (realms above families, 4-digit codes from family 10) supersedes the *Family* row in the table below.

Nothing here has changed the catalog yet. Decisions that need your call are in **Open decisions**. For ten of the themes written out three levels deep (every topic with 6 lessons), see `CURRICULUM-SAMPLES.md`.

## The shape: organized like a library, connected like a web

The catalog is a tree for finding things and a web for learning order.
- **The tree** (family → theme → topic → lesson) decides where a node lives and what its code is.
- **The web** (`buildsOn` links) decides what you must know first. Those links can cross anywhere in the tree.

| Level | What it is | How many | Code | What the map shows |
| --- | --- | --- | --- | --- |
| Family | One of the ten settings (Harbor, Market …) | 10 | `300` | An arm of the orb web |
| Theme | A whole subject, such as *Fractions* or *Circuits* | 131 | `103` (trunk code) | A node in the family's branch diagram |
| Topic | One idea inside the subject, such as *Equivalent fractions* | about 1,180 | `103.4` | A node in the theme's branch diagram |
| Lesson | One page-sized step inside a topic | about 9,400 | `103.4.2` | A node in the topic's branch diagram |
| **Total** | | **about 10,700** | | |

**Why it works this way:**
- **No renumbering.** Every one of today's 100 nodes becomes a theme's front door (its *gateway*), so all its codes and links keep working. The 35 new themes take the next free trunk codes in their family (`011`, `111`, `817` …).
- **The map stays readable.** No view ever shows more than about 20 nodes: a family shows its 10–20 themes, a theme its ~9 topics, a topic its ~8 lessons. Any lesson is three taps from the whole web. The map already supports this (`302` → `302.1` → `302.1.4`), and `python tests.py scale` already tests it.
- **Room to grow.** At 100,000 nodes, lessons get facets (`103.4.2.1`) with the same renderer and the same rules.

A few themes are made of several of today's nodes: `401`–`403`, `406`–`407` and `410`–`411`. They keep all those trunk codes. The first code is the gateway, and each topic hangs under whichever trunk node fits it.

## Ordering inside a theme: the idea ladder

Every theme's topics climb the same seven rungs. This is the page's teaching loop scaled up to a whole subject.

| Rung | Question it answers | Example (Fractions) |
| --- | --- | --- |
| 1 Notice | What is this thing, in the world? | Equal parts, fair shares |
| 2 Name and measure | How do we write it down and compare it? | Unit fractions; the number line |
| 3 The core rule | What is the one relationship everything else uses? | Equivalent fractions |
| 4 Tools | What can we do with it? | Comparing, adding, multiplying, dividing |
| 5 Why | Why do the tools work? | Multiplying by n/n changes nothing |
| 6 Use | Where does it earn its keep? | Recipes, scales, probability |
| 7 Stretch | Where does it bend, break or lead on? | Mixed numbers; decimals and ratios next |

Rungs fix the order of topic codes: `103.1` sits on rung 1 and higher numbers sit higher. The topic lists below are already in rung order.

## Ordering inside a topic: the lesson ladder

A topic holds about 8 lessons, each a page-sized step, usually in this order:

| Lesson | Kind | Job |
| --- | --- | --- |
| `.1` | First look | A concrete situation, no symbols yet |
| `.2` | The picture | The model or diagram everyone will reuse |
| `.3` | The rule | The relationship, stated plainly |
| `.4` | Doing it | The procedure, worked slowly |
| `.5` | Harder cases | Variations, special cases, bigger numbers |
| `.6` | Why it works | The justification or proof |
| `.7` | Using it | Applications and word problems |
| `.8` | Where it stops | Limits and the classic mistakes |

A topic may skip a kind or add a bridge lesson (`.9`). Every lesson is its own idea, not a section of a longer page. Each one still runs the full page loop (remember, hook, guess, watch, name, break, practice).

**Example from the bottom of the web: topic 103.4 Equivalent fractions**

| Code | Lesson | Builds on |
| --- | --- | --- |
| 103.4.1 | Same amount, different cuts (a pie cut in 2 or in 4) | 103.3 |
| 103.4.2 | The fraction wall | 103.4.1 |
| 103.4.3 | Multiply top and bottom by the same number | 103.4.2 |
| 103.4.4 | Simplifying: dividing out common factors | 103.4.3, **108.1** (factors, from the Primes theme) |
| 103.4.5 | Finding a common denominator | 103.4.4 |
| 103.4.6 | Why it works: n/n is 1 | 103.4.3 |
| 103.4.7 | Equivalent fractions in recipes and maps | 103.4.5 |
| 103.4.8 | The trap: adding the same number to top and bottom | 103.4.6 |

**Example from the top of the web: topic 908.4 Entanglement**

| Code | Lesson | Builds on |
| --- | --- | --- |
| 908.4.1 | Two coins that always match | 908.3, 702.5 (independence) |
| 908.4.2 | Two-qubit states | 908.4.1, 602.3 (matrix products) |
| 908.4.3 | Entangled or not: product states | 908.4.2 |
| 908.4.4 | Making entanglement with gates | 908.4.3, 908.3 |
| 908.4.5 | Measure one, know the other | 908.4.4 |
| 908.4.6 | Bell's inequality: why hidden instructions fail | 908.4.5 |
| 908.4.7 | Uses: teleportation and shared keys | 908.4.6 |
| 908.4.8 | The trap: no faster-than-light messages | 908.4.6 |

## What each level's page does (agreed)

Each level's page does a different job, so nothing is taught twice.

| Level | Page | Its job | Who writes it |
| --- | --- | --- | --- |
| Theme (`302`) | A **tour**: a full scroll page of about 10 cards | Why the subject matters, its one core idea taught once at entry level, and what's inside | Written. Today's pages are tours. |
| Topic (`302.4`) | A **hub** | The lessons in order, a one-picture recap, mixed review drawn from those lessons' practice problems | Generated from lesson data; never written by hand |
| Lesson (`302.4.3`) | A **lesson**: a scroll page | One idea with the full teaching loop | Written, as a full or short page |

Four rules keep the levels from repeating each other:
1. A tour teaches the core idea once. Lessons start from the tour's picture and go deeper; they never re-teach it from scratch.
2. Each hook and locked guess is used once per theme. The theme's research note lists them.
3. Once lessons exist, each tour card links down to the lesson that expands it.
4. A theme may end with a short "put it together" lesson: a capstone, not a repeat.

**Themes vary in size.** Most carry about 9 topics × 8 lessons.
- **Thin themes** stay at about 5 topics × 5 lessons: 109, 001, 604, 907 and 203. 907 may fold into 906.
- **Fat themes** get 12 to 15 topics, or split: 705, 712, 608, 802, 813 and 911. 911 may split into astrophysics and cosmology, and 813 into electromagnetic waves and optics.

The total stays near 10,000.

## Difficulty bands

Each node gets a band, so the web fills in evenly from simple to complex. Bands are levels of idea, not school grades; the ages are only a guide.

| Band | Roughly | Example |
| --- | --- | --- |
| A | Ages 5–7 | Counting, more and fewer |
| B | 7–9 | Adding, simple fractions |
| C | 9–11 | Long division, area, decimals |
| D | 11–14 | Ratio, negative numbers, first algebra |
| E | 14–16 | Linear functions, Pythagoras, probability |
| F | 16–18 | Trigonometry, first calculus, mechanics |
| G | University, first years | Multivariable calculus, linear algebra, circuits |
| H | University, advanced | PDEs, quantum mechanics, abstract algebra |

Bands can later become the orb web's rings, so each wave of building lights up one more ring.

## Prerequisite rules (what keeps 10,000 links honest)

1. **Themes first.** Each theme lists the themes it builds on (the tables below), and the theme graph has no loops. Node links may only point into a theme the node's own theme builds on, or into an earlier part of its own theme.
2. **Doors, not windows.**
   - Within a theme, a lesson may build on any earlier lesson.
   - A link into another theme must point at a topic's *exit*, its last lesson (or the topic as a whole), never into the middle.
   - Exits are the promises a topic makes, so cross links stay few and meaningful.
3. **Never backwards in difficulty.** A node's band is at least the band of everything it builds on.
4. **Few parents.** At most four `buildsOn` links per node. More than that means the node is too big and should be split.
5. **One root.** Only `001` builds on nothing. Every other node can be reached from the center of the web.

`build.py` already checks codes, missing links and loops. Rules 1–4 are new checks to add before the topic records go in.

## How we fill it

| Phase | What gets written | Size | Result |
| --- | --- | --- | --- |
| 1 Skeleton | `themes.json`: all 131 themes with gateway code, band range and builds-on themes | 131 records | The family views show every theme |
| 2 Topics | Topic records (title, real name, blurb, builds-on, band), one family at a time, checked by `build.py` | about 1,180 | Every theme opens into its topics, as briefs |
| 3 Lessons | Lesson records plus **one research note per theme** (sources, documented mistakes, history) | about 9,400 | The full web exists, as briefs |
| 4 Pages | Pages built in waves by band (A, then B …), choosing within each band with `python tests.py priority` | ongoing | The web lights up ring by ring |

Doing research once per theme, rather than once per page, is what makes phase 3 practical. The research note feeds every page in the theme.

**Page tiers.** At today's depth (about seven full scrolling pages per working session), 10,000 full pages is a very long road. A three-tier approach gets the whole web teachable much sooner:

| Tier | What it is | Used for |
| --- | --- | --- |
| 1 Full page | Today's pages: several scenes, a locked guess, breaks, three practice problems | Theme tours (131), plus key lessons |
| 2 Short page | One scene, one guess, one practice set, built from a template for each lesson kind | Most lessons |
| 3 Brief | Generated from the catalog (what it is, what it needs, what it opens) | Anything not built yet |

### What the tools need before phase 2

- Catalog:
  - `src/catalog/themes.json`.
  - `band` and `theme` fields on records.
  - One shard file per theme (`src/catalog/100/103.json`) so no file gets huge.
- `build.py`: checks for rules 1–4, and a report of nodes per theme and band.
- Map:
  - The family view shows themes.
  - Optionally, rings by band.
  - Search over all levels: the 19,800-node scale test already covers search reaching a branch.
- `tests.py priority`: rank within the current band, and treat a theme's gateway and its rung-3 topic as must-builds.
- The split build loads catalog shards on demand (already planned in `ARCHITECTURE.md`).

## Open decisions

1. **Themes keep today's codes** (recommended), rather than renumbering everything into library-style decades. Keeping them means no broken links. The cost is that a family's codes aren't grouped by theme.
2. **Bands as drawn**, or tied to a specific school system?
3. **Page tiers**: is a short page acceptable for most lessons?
4. **Scope**: computing (600), data science (700) and engineering (800) themes are included below. Add anything (music and math, chemistry, finance in depth) or cut anything before phase 2.

---

## The 131 themes

The **Bands** column gives each theme's span from first to last topic. **Builds on** lists theme codes. **Topics** run from simple to complex in rung order; each topic gets a code `theme.1`, `theme.2` … and about 8 lessons. Themes marked *new* need a new trunk code.

### 000 · The Harbor: symbols and reasoning (12 themes)

| Theme | Bands | Builds on | Topics, simple → complex |
| --- | --- | --- | --- |
| **001** Marks that stand for things (symbols and writing) | A–C | (none; the root) | marks and meaning · alphabets and sounds · numerals across cultures · math symbols (=, +, <) · names for unknowns · notation habits (subscripts, Greek letters) · diagrams as symbols · reading math aloud · inventing a notation |
| **002** How many? (counting and number sense) | A–B | 001 | one-to-one matching · counting words in order · the last number is how many · seeing small groups at a glance · counting on and back · skip counting · more and fewer · zero · counting big piles by grouping |
| **003** A line of numbers (the number line) | A–C | 002 | order · equal spacing · halfway points · rounding · scales and ticks · intervals · distance between numbers · zooming in between whole numbers · going left of zero |
| **004** Ones, tens, hundreds (place value) | A–C | 002 | bundling by tens · ones, tens, hundreds · zero holds a place · thousands and beyond · regrouping · expanded form · comparing big numbers · other bases · places after the point |
| **005** And, or, not (logic) | C–F | 001 | true or false · and, or, not · truth tables · if–then · converse and contrapositive · De Morgan's laws · all and some · logic gates · valid versus true |
| **006** Groups of things (sets) | C–F | 005 | members · Venn diagrams · union and intersection · complement · subsets · the empty set · counting overlaps · pairs and relations · sizes of infinity |
| **007** What comes next? (patterns and sequences) | A–E | 002 | repeating patterns · growing patterns · number rules · adding the same each time · multiplying the same each time · shape numbers · rules that use the last term · Fibonacci · adding up a sequence |
| **008** How big, how long, how heavy (measurement) | A–E | 002 | comparing directly · everyday units · metric units · time · mass and volume · converting · precision and error · compound units (speed) · checking with units |
| **009** Reading a picture of numbers (graphs and tables) | B–D | 003 | tallies and tables · pictographs and bar charts · line graphs · reading scales · misleading graphs · scatter plots · pie charts · choosing a display · graphs of change |
| **010** Showing it must be true (proof) | D–G | 005 | examples aren't proof · counterexamples · direct proof · proof by cases · proof by contradiction · induction · geometry proofs · proofs without words · what a theorem is |
| **011** Cracking a problem (problem solving) *new* | B–F | 002, 005 | understand the question · draw it · work backwards · make a table · find the pattern · try a smaller case · look for what never changes · Fermi estimates · check the answer |
| **012** Secret messages (codes and information) *new* | C–F | 001, 004 | substitution ciphers · binary numbers · text as numbers · check digits · squeezing data · bits and bytes · pictures as numbers · QR codes · modern encryption (preview) |

### 100 · The Market: number and arithmetic (12 themes)

| Theme | Bands | Builds on | Topics, simple → complex |
| --- | --- | --- | --- |
| **101** Putting together, taking away (addition and subtraction) | A–C | 003 | joining and separating · number bonds · counting on · fact families · making ten · column addition · regrouping and borrowing · subtraction as difference · estimating sums |
| **102** Groups of groups (multiplication and division) | B–C | 101 | equal groups · arrays · times tables · order and splitting rules · multi-digit multiplying · sharing and grouping · remainders · long division · multiplying by 10 and 100 |
| **103** Parts of a whole (fractions) | B–D | 102 | equal parts · unit fractions · fractions on the number line · equivalent fractions · comparing · adding and subtracting · multiplying · dividing · mixed numbers |
| **104** Tenths and hundredths (decimals and percent) | C–D | 103, 004 | tenths and hundredths · decimal places · comparing decimals · decimal arithmetic · fractions to decimals · percent · percent of an amount · percent change · repeating decimals |
| **105** Below zero (negative numbers) | C–D | 003, 101 | temperature and debt · the whole number line · adding with negatives · subtracting with negatives · multiplying signs · dividing signs · absolute value · ordering negatives · negatives on a grid |
| **106** For every one of these (ratio and proportion) | C–D | 103 | comparing amounts · ratio tables · equivalent ratios · unit rates · proportional relationships · scaling recipes · percent as a ratio · inverse proportion · rates in science (density, speed) |
| **107** Multiplying by itself (exponents and roots) | C–E | 102 | repeated multiplying · squares and cubes · exponent laws · zero and negative exponents · square roots · cube roots · fractional exponents · estimating roots · powers of ten |
| **108** Building blocks of numbers (primes and factors) | C–E | 102 | factors and multiples · divisibility tests · primes and composites · prime factorization · greatest common factor and least common multiple · Euclid's algorithm · infinitely many primes · the sieve of Eratosthenes · prime puzzles |
| **109** Which step first? (order of operations) | C–D | 102 | grouping symbols · what goes first · left to right · powers before products · nested brackets · how calculators read it · expressions and equations · substituting values · writing it unambiguously |
| **110** Very big, very small (estimation and scientific notation) | D–E | 104, 107 | rounding · estimation strategies · orders of magnitude · scientific notation · calculating with it · significant figures · Fermi problems · log scales (preview) · how errors grow |
| **111** Prices and interest (money and financial math) *new* | C–F | 104, 106 | money and change · budgets · unit pricing · discounts and tax · simple interest · compound interest · loans and mortgages · inflation · investing and risk |
| **112** Kinds of number (number systems) *new* | D–G | 004, 105, 107 | counting numbers to integers · rationals · irrational numbers (√2) · the real line · between any two numbers · binary and hexadecimal · historical systems · infinite decimals · countable and uncountable |

### 200 · The Workshop: algebra and functions (12 themes)

| Theme | Bands | Builds on | Topics, simple → complex |
| --- | --- | --- | --- |
| **201** A box for an unknown (variables and expressions) | D | 109 | letters for numbers · writing expressions · like terms · the distributive law · substituting · formulas · factoring out · expanding brackets · describing patterns with letters |
| **202** Balancing both sides (equations) | D–E | 201 | the balance · one-step equations · two-step equations · unknowns on both sides · rearranging formulas · equations with fractions · word problems · literal equations · checking solutions |
| **203** More than, less than (inequalities) | D–E | 202, 105 | inequality symbols · solutions on a line · solving · flipping the sign · compound inequalities · absolute value inequalities · regions in the plane · linear programming (preview) · budgets and limits |
| **204** A machine for numbers (functions) | D–E | 201, 009 | input–output machines · tables, graphs and rules · domain and range · function notation · composition · inverse functions · piecewise functions · moving and stretching graphs · families of functions |
| **205** A steady rate (linear functions) | D–E | 204, 106 | constant rate · slope · intercept · y = mx + b · point-slope form · parallel and perpendicular · fitting a line · direct variation · piecewise-linear models |
| **206** Two rules at once (systems of equations) | E | 202, 205 | two unknowns · solving by graph · substitution · elimination · no solution or many · word problems · three unknowns · matrices (preview) · systems of inequalities |
| **207** The shape of a thrown ball (quadratics) | E | 205, 107 | area models · parabolas · vertex form · factoring · completing the square · the quadratic formula · the discriminant · projectile models · quadratic inequalities |
| **208** Sums of powers (polynomials) | E–F | 207, 108 | terms and degree · adding and multiplying · long division · the factor theorem · roots and multiplicity · end behavior · cubic graphs · the remainder theorem · polynomial models |
| **209** Growing by a factor (exponentials and logarithms) | E–F | 107, 204 | growth by a factor · exponential functions · decay and half-life · compound interest · logarithms undo exponentials · log laws · solving with logs · log scales (decibels, pH, earthquakes) · meet e |
| **210** Getting close to a line (rational functions) | F | 208 | ratios of polynomials · asymptotes · holes · simplifying · rational equations · inverse variation · sketching · partial fractions (preview) · shared-work problems |
| **211** Choosing a model (function modeling) *new* | E–G | 205, 207, 209 | which family fits? · fitting to data · transformations · repeating models · piecewise models · the modeling cycle · residuals · comparing models · when models lie |
| **212** Adding up patterns (sequences and series) *new* | E–F | 007, 201 | arithmetic formula · geometric formula · sigma notation · arithmetic sums · geometric sums · infinite geometric sums · recursive definitions · proof by induction · loans and annuities |

### 300 · The Surveyor's Field: shape and space (13 themes)

| Theme | Bands | Builds on | Topics, simple → complex |
| --- | --- | --- | --- |
| **301** Points, lines, angles (basic geometry) | B–D | 001 | points, lines, planes · angles · measuring angles · parallel lines cut by a line · polygons · triangle angle sum · compass constructions · congruence · the words of geometry |
| **302** Right triangles (Pythagoras) | D–E | 301, 107 | the theorem · its converse · triples · the distance formula · diagonals in 3D · special triangles · proofs of Pythagoras · uses · irrational lengths |
| **303** Round things (circles and π) | C–E | 301, 103 | circumference and π · area · arcs and sectors · chords and tangents · inscribed angles · circle theorems · the circle's equation · radians (preview) · the hunt for π |
| **304** How much space (area and volume) | C–E | 102, 301 | around versus inside · rectangles and triangles · parallelograms and trapezoids · composite shapes · surface area · prisms and cylinders · pyramids and cones · spheres · Cavalieri's principle |
| **305** A grid for the plane (coordinates) | C–E | 003, 301 | the coordinate plane · plotting · distance and midpoint · slope on the grid · equations of lines · proofs with coordinates · polar coordinates (preview) · 3D coordinates · transformations by coordinates |
| **306** Slide, turn, flip (transformations and symmetry) | C–F | 305 | translations · reflections · rotations · enlargements · kinds of symmetry · tilings · combining moves · frieze and wallpaper patterns · symmetry groups (preview) |
| **307** Same shape, different size (similarity and scale) | D–E | 106, 301 | scale drawings · similar triangles · tests for similarity · scale factor for area and volume · measuring the unreachable · maps · fractals (preview) · the golden ratio · the square–cube law |
| **308** Angles from ratios (trigonometric ratios) | E | 302, 307 | sine, cosine, tangent · solving right triangles · angles of elevation · inverse trig · law of sines · law of cosines · area by trig · bearings and navigation · first identities |
| **309** Going round and round (unit circle and waves) | E–F | 308, 303 | the unit circle · radians · sine and cosine graphs · amplitude and period · phase shift · the tangent graph · identities · inverse functions · modeling cycles |
| **310** Arrows with size and direction (vectors in the plane) | E–F | 305, 302 | arrows · adding tip to tail · components · size and direction · scaling · forces and velocities · dot product (preview) · vectors in 3D · lines as moving points |
| **311** Shapes with depth (solid geometry) *new* | C–F | 304, 302 | polyhedra · nets · Euler's formula · Platonic solids · cross-sections · distance in 3D · planes in space · spheres and great circles · perspective drawing |
| **312** Slices of a cone (conic sections) *new* | F–G | 305, 207 | slicing a cone · circles · parabola, focus and directrix · ellipses · hyperbolas · reflecting properties · equations by completing the square · eccentricity · orbits (preview) |
| **313** Geometry beyond the flat (non-Euclidean and topology) *new* | E–H | 301, 010 | Euclid's postulates · the parallel postulate · geometry on a sphere · hyperbolic geometry · curvature · rubber-sheet geometry · surfaces and the Möbius strip · knots · map projections |

### 400 · The Waterworks: calculus (11 themes)

| Theme | Bands | Builds on | Topics, simple → complex |
| --- | --- | --- | --- |
| **401** (+402, 403) Changing together and piling up (rates and accumulation) | F | 204, 205, 304 | two things changing together · average rate · amount = rate × time · area under a rate graph · chopping time into slices · left, right and midpoint sums · the trapezoid rule · net versus total change · accumulation functions |
| **404** How good is your guess? (limits) | F–G | 401 | closer and closer · limits from graphs · one-sided limits · limit laws · infinite limits · limits at infinity · continuity · the intermediate value theorem · the ε–δ game |
| **405** The exact total (definite integral) | F–G | 404 | the total as a limit · integral notation · properties · net change · average value · integrals from geometry · estimates and error bounds · improper integrals (preview) · totals in context |
| **406** (+407) Steepness at one spot (the derivative) | F | 405, 404, 205 | average versus instant rate · secant to tangent · the derivative at a point · the derivative as a function · reading f′ from f · corners and kinks · higher derivatives · velocity and acceleration · linear approximation |
| **408** Shortcuts for steepness (derivative rules) | F | 406 | power rule · constant and sum rules · product rule · quotient rule · chain rule · trig derivatives · exponential and log derivatives · implicit differentiation · inverse functions |
| **409** Tops, bottoms and linked rates (using derivatives) | F–G | 408 | rising and falling · peaks and valleys · concavity · curve sketching · optimization · related rates · the mean value theorem · L'Hôpital's rule · marginal cost and revenue |
| **410** (+411) Two sides of one coin (fundamental theorem and antiderivatives) | F–G | 405, 408 | the total grows at the rate · FTC part 1 · FTC part 2 · antiderivatives and +C · basic rules · substitution · initial value problems · the net change theorem · motion from acceleration |
| **412** Using it on real things (applications of integrals) | F–G | 410, 304 | area between curves · volumes by slicing · disks and washers · shells · arc length · work · average value · force of water · center of mass |
| **413** Growing by how much you have (growth and e) | F–G | 412, 209 | growth proportional to size · e as a limit · eˣ is its own slope · natural log · continuous compounding · decay and half-life · logistic growth · separable equations (preview) · e in chance |
| **414** Tricks for totals (integration techniques) *new* | G | 410 | substitution in depth · integration by parts · trig integrals · trig substitution · partial fractions · improper integrals · tables and computer algebra · comparison tests · choosing a method |
| **415** Close enough (approximation) *new* | F–G | 409, 413 | linearization · differentials · Newton's method · Euler's method · error bounds · numerical derivatives · Simpson's rule · Taylor polynomials (preview) · when approximations fail |

### 500 · The Weather Station: advanced calculus (13 themes)

| Theme | Bands | Builds on | Topics, simple → complex |
| --- | --- | --- | --- |
| **501** Adding up forever (series and Taylor) | G | 404, 208, 007 | sequences that settle · series and partial sums · geometric series · comparison and ratio tests · alternating series · power series · Taylor polynomials · Taylor error · famous series (π, e) |
| **502** Paths drawn by time (parametric and polar) | G | 406, 309 | parametric curves · velocity on a curve · polar coordinates · polar graphs · area in polar · arc length · cycloids · spirals · orbits |
| **503** Surfaces over a map (functions of several variables) | G | 406, 305 | surfaces · contour maps · cross-sections · limits in 2D · continuity · level surfaces · 3D graphing · heat maps · weather models |
| **504** Steepness in every direction (partial derivatives and gradient) | G | 503 | partial derivatives · tangent planes · directional derivatives · the gradient · the multivariable chain rule · critical points · the second-derivative test · Lagrange multipliers · gradient descent |
| **505** Piling up over an area (multiple integrals) | G | 503, 405 | double integrals · iterated integrals · regions · polar double integrals · triple integrals · cylindrical and spherical coordinates · change of variables · mass and centers · probability in 2D |
| **506** Flow and swirl (vector calculus) | G–H | 504, 505, 310 | vector fields · line integrals · work and circulation · conservative fields · Green's theorem · divergence · curl · Stokes' theorem · the divergence theorem |
| **507** Rules about rates (ordinary differential equations) | G | 413, 410 | rate rules · slope fields · Euler's method · separable equations · linear first-order · equilibrium and stability · existence and uniqueness · second-order linear · cooling, mixing, growth |
| **508** Many rates at once (systems and dynamics) | G–H | 507, 602 | systems of ODEs · the phase plane · predator and prey · linearization · eigenvalue methods · limit cycles · bifurcations · chaos · numerical solvers |
| **509** Building waves from waves (Fourier series) | G–H | 501, 309 | periodic functions · Fourier series · finding coefficients · square and sawtooth waves · the Gibbs overshoot · convergence · the Fourier transform (preview) · spectra · music |
| **510** Spreading and rippling (partial differential equations) *new* | H | 507, 504, 509 | what a PDE is · the heat equation · the wave equation · Laplace's equation · boundary conditions · separation of variables · diffusion and random walks · finite differences · weather and climate models |
| **511** Making it airtight (real analysis) *new* | G–H | 404, 501, 010 | completeness of the reals · sequences, rigorously · ε–δ continuity · uniform continuity · the Riemann integral, rigorously · uniform convergence · compactness · metric spaces · measure (preview) |
| **512** Calculus with turns (complex analysis) *new* | H | 606, 506, 501 | complex functions · complex derivatives (Cauchy–Riemann) · conformal maps · complex integrals · Cauchy's theorem · residues · Laurent series · analytic continuation · flows and signals |
| **513** The best possible (optimization and variations) *new* | G–H | 504, 602 | unconstrained optimization · constraints · convexity · gradient methods · linear programming links · calculus of variations · the fastest slide (brachistochrone) · least action · optimal control (preview) |

### 600 · The Rail Yard: linear algebra, discrete math and computing (12 themes)

| Theme | Bands | Builds on | Topics, simple → complex |
| --- | --- | --- | --- |
| **601** Length and lining up (vectors and dot product) | F–G | 310 | vectors in any dimension · the dot product · length and angle · projection · perpendicular vectors · the cross product · lines and planes · vector spaces · work and similarity scores |
| **602** Grids of numbers that act (matrices) | F–G | 601, 206 | tables that act · matrix times vector · matrix times matrix · identity and inverse · Gaussian elimination · row reduction · rank · computer graphics · special matrices |
| **603** Stretching space (linear transformations) | G | 602, 306 | maps as matrices · rotations, reflections, shears · composing maps · kernel and image · basis and coordinates · change of basis · dimension · independence · span |
| **604** How much area changes (determinants) | G | 603 | area scaling · sign and orientation · 2×2 and 3×3 · properties · cofactor expansion · invertibility · Cramer's rule · volume in n dimensions · the Jacobian link |
| **605** Arrows that keep their line (eigenvalues and eigenvectors) | G | 603, 604 | directions that only stretch · eigenvalues · the characteristic polynomial · diagonalizing · powers of matrices · Markov chains · symmetric matrices · SVD (preview) · PageRank |
| **606** Numbers with a turn (complex numbers) | F–G | 105, 309 | i and the plane · arithmetic · size and angle · multiplying turns · polar form · Euler's formula · roots of unity · the fundamental theorem of algebra · AC circuits (preview) |
| **607** Dots and links (graphs and networks) | D–G | 006 | dots and links · degree · paths and cycles · Euler and Hamilton paths · trees · shortest paths · coloring · planar graphs · network flows |
| **608** Step-by-step recipes (algorithms and recursion) | D–G | 007, 607 | recipes · sorting · searching · recursion · divide and conquer · how fast it grows (big O) · greedy algorithms · dynamic programming · hard problems (P vs NP) |
| **609** Clock arithmetic and secrets (number theory and cryptography) *new* | E–G | 108, 608 | clock arithmetic · congruences · Fermat's little theorem · modular inverses · the Chinese remainder theorem · RSA · Diffie–Hellman · hash functions · testing primes |
| **610** The algebra of symmetry (abstract algebra) *new* | G–H | 306, 609 | symmetries as moves · groups · subgroups · cyclic groups · permutations · rings and fields · finite fields · counting with symmetry · Galois theory (preview) |
| **611** Machines that compute (computation theory) *new* | E–H | 005, 608, 012 | logic gates · adding circuits · finite automata · regular languages · Turing machines · the halting problem · complexity classes · languages as math · lambda calculus (preview) |
| **612** Solving big systems (linear optimization and numerical linear algebra) *new* | G–H | 602, 605 | linear programming · the simplex idea · least squares · orthogonalization and QR · iterative solvers · sparse matrices · conditioning · fitting and learning |

### 700 · The County Fair: chance and data (13 themes)

| Theme | Bands | Builds on | Topics, simple → complex |
| --- | --- | --- | --- |
| **701** Ways to choose (counting) | D–F | 006, 102 | the multiplication principle · arrangements · selections · Pascal's triangle · the binomial theorem · repeats allowed · the pigeonhole principle · inclusion–exclusion · generating functions (preview) |
| **702** How likely? (probability) | C–F | 701, 103 | outcomes and events · equally likely · complements · the addition rule · independence · conditional probability · tree diagrams · the law of large numbers · simulation |
| **703** Numbers that come out of chance (random variables) | F–G | 702, 204 | random variables · discrete distributions · binomial · geometric · Poisson · densities · uniform and exponential · cumulative distributions · simulating them |
| **704** Center and spread (expectation, variance, the normal curve) | F–G | 703, 405, 708 | expected value · variance and standard deviation · linearity of expectation · the normal curve · z-scores · the central limit theorem · sums of random variables · skew and outliers · Chebyshev's bound |
| **705** What the sample says (statistical inference) | F–G | 704, 707 | samples and populations · sampling distributions · confidence intervals · hypothesis tests · p-values · two kinds of error · comparing groups · chi-square tests · power and sample size |
| **706** Surprise, measured (information and entropy) | F–G | 702, 209 | surprise · bits · entropy · coding and compression · Huffman codes · channel capacity · error-correcting codes · mutual information · entropy in physics |
| **707** Asking fair questions (data collection and design) *new* | C–F | 009 | questions and variables · sampling methods · bias · surveys · experiments versus observation · randomizing · controls and blinding · data ethics and privacy · cleaning data |
| **708** Describing a pile of numbers (descriptive statistics) *new* | C–E | 009, 104 | kinds of data · dot plots and histograms · mean, median, mode · range and IQR · box plots · comparing groups · two-way tables · percentiles · showing data well |
| **709** Do they move together? (correlation and regression) *new* | E–G | 708, 205 | scatter plots · correlation · the least-squares line · residuals · correlation isn't causation · multiple regression · logistic regression · overfitting · prediction intervals |
| **710** Changing your mind with evidence (Bayesian reasoning) *new* | E–G | 702 | base rates · Bayes' theorem · medical tests · updating beliefs · priors and posteriors · Bayesian inference · naive Bayes · courtroom fallacies · deciding under uncertainty |
| **711** Wandering at random (random processes) *new* | G–H | 703, 605 | random walks · gambler's ruin · Markov chains · stationary distributions · Poisson processes · queues · Brownian motion · Monte Carlo methods · diffusion |
| **712** Learning from data (machine learning) *new* | F–H | 709, 504 | patterns and prediction · training and testing · nearest neighbors · decision trees · clustering · neural networks · gradient descent at scale · bias and fairness · what learning can't do |
| **713** Playing to win (decisions and games) *new* | E–G | 702, 704 | expected-value decisions · utility · zero-sum games · minimax · Nash equilibrium · the prisoner's dilemma · auctions · voting paradoxes · risk and insurance |

### 800 · The Machine Shop: classical physics and engineering (20 themes)

| Theme | Bands | Builds on | Topics, simple → complex |
| --- | --- | --- | --- |
| **801** Where, how fast, how fast that changes (kinematics) | E–F | 406, 205 | position · speed and velocity · acceleration · motion graphs · constant-acceleration equations · free fall · projectiles · relative motion · going round in circles |
| **802** Pushes and pulls (forces and Newton's laws) | E–F | 801, 310 | forces · the first law · F = ma · the third law · free-body diagrams · friction · tension and pulleys · ramps · forces in circles |
| **803** Lifting and moving costs (work and energy) | E–F | 802, 405 | work · kinetic energy · potential energy · conservation · power · spring energy · efficiency · energy diagrams · energy in machines |
| **804** Hits and bounces (momentum and collisions) | E–F | 802 | momentum · impulse · conservation · bouncy and sticky collisions · collisions in 2D · center of mass · rockets · explosions · crash safety |
| **805** Turning things (rotation and torque) | F–G | 802, 308 | turning motion · torque · levers · moment of inertia · rotational energy · angular momentum · gyroscopes · rolling · gears |
| **806** Back and forth (oscillations) | F–G | 802, 309, 507 | springs · pendulums · simple harmonic motion · energy in a swing · damping · driven oscillation · resonance · coupled oscillators · clocks |
| **807** Ripples that travel (waves and sound) | E–F | 806 | kinds of wave · speed, frequency, wavelength · superposition · standing waves · sound and pitch · the Doppler effect · interference · instruments · decibels |
| **808** Pushing on water and air (fluids) | E–G | 802, 304 | pressure · pressure with depth · buoyancy · Pascal's principle · continuity · Bernoulli · viscosity · lift · pumps and pipes |
| **809** Hot and cold (heat and thermodynamics) | E–G | 803, 706 | temperature · conduction, convection, radiation · specific heat · melting and boiling · gas laws · the first law · the second law and entropy · heat engines · refrigerators |
| **810** Charge and its field (electrostatics) | F–G | 802, 310 | charge · Coulomb's law · the electric field · field lines · voltage · capacitors · conductors and insulators · Gauss's law · static and lightning |
| **811** Loops that carry current (circuits) | E–G | 810 | current · voltage · resistance and Ohm's law · series and parallel · Kirchhoff's laws · power · RC circuits · alternating current · wiring safety |
| **812** Moving charge makes magnets (magnetism and induction) | F–G | 811, 506 | magnets · fields from currents · force on a current · electromagnets · motors · Faraday's law · generators · transformers · Maxwell's equations (preview) |
| **813** Light as a wave (electromagnetic waves and optics) | E–G | 812, 807 | electromagnetic waves · the spectrum · reflection · refraction and Snell's law · lenses · mirrors · interference and diffraction · polarization · optical instruments |
| **814** Things that stay put (statics and structures) | F–G | 802, 805 | equilibrium · balancing torques · trusses · beams and bending · stress and strain · columns and buckling · bridges · arches · safety factors |
| **815** Steering by feedback (control systems) | G–H | 507, 811 | feedback · thermostats · block diagrams · PID control · stability · transfer functions · response time · robots · cruise control |
| **816** Signals as sums of waves (signals and the Fourier transform) | G–H | 509, 606 | signals · sampling · the frequency domain · the Fourier transform · filters · convolution · digital audio · images as signals · JPEG and MP3 |
| **817** What keeps the Moon up (gravity and orbits) *new* | E–G | 802, 309, 312 | the apple and the Moon · universal gravitation · Kepler's laws · escape velocity · satellites · tides · weightlessness · gravitational energy · spaceflight |
| **818** What things are made of (materials) *new* | F–G | 814 | elasticity · Hooke's law · stress–strain curves · strength and toughness · metals, ceramics, polymers · fatigue · thermal expansion · composites · choosing a material |
| **819** Circuits that think (electronics) *new* | F–H | 811, 611 | semiconductors · diodes · transistors · amplifiers · logic gates in silicon · integrated circuits · sensors · microcontrollers · power electronics |
| **820** How machines move (mechanisms) *new* | C–G | 805, 803 | simple machines · mechanical advantage · gear trains · linkages · cams · piston engines · bearings and friction · robot mechanisms · the design process |

### 900 · The Observatory: modern physics (13 themes)

| Theme | Bands | Builds on | Topics, simple → complex |
| --- | --- | --- | --- |
| **901** Fast clocks run slow (special relativity) | F–H | 813, 801 | light speed for everyone · simultaneity · time dilation · length contraction · spacetime diagrams · E = mc² · relativistic momentum · the twin paradox · GPS |
| **902** Light comes in lumps (photons) | F–G | 813 | glowing hot things · Planck's quanta · the photoelectric effect · photon energy and color · Compton scattering · lasers · photon momentum · single photons · solar cells |
| **903** Fingerprints of atoms (atoms and spectra) | F–G | 902, 809 | models of the atom · spectral lines · the Bohr model · energy levels · emission and absorption · the periodic table · electron shells · X-rays · spectra of stars |
| **904** Wave or particle? (wave–particle duality) | G | 903, 807 | the double slit · electron diffraction · de Broglie wavelength · complementarity · electron microscopes · matter waves · which-path experiments · the quantum eraser · interpretations |
| **905** A wave of chances (the wave function) | G–H | 904, 606, 702 | amplitudes · probability is amplitude squared · superposition · normalization · measurement · expectation values · a particle in a box · tunneling · operators (preview) |
| **906** How the wave moves (the Schrödinger equation) | H | 905, 507, 605 | the time-dependent equation · stationary states · the quantum harmonic oscillator · the hydrogen atom · spin · quantum numbers · potential wells · the scanning tunneling microscope · solving it numerically |
| **907** You can't pin both (the uncertainty principle) | G–H | 906, 816 | position and momentum · the Fourier link · energy and time · zero-point energy · disturbance or built in? · squeezed states · why atoms don't collapse · uncertainty in optics · what it means |
| **908** Spin, qubits and entanglement (quantum information) | G–H | 907, 602, 706 | qubits · the Bloch sphere · quantum gates · entanglement · Bell's inequality · teleportation · quantum cryptography · quantum algorithms · quantum computers today |
| **909** Inside the nucleus (nuclear and particle physics) *new* | F–H | 903, 803 | the nucleus · radioactivity · half-life · fission · fusion · the particle zoo · quarks and leptons · forces and their carriers · the Standard Model |
| **910** Gravity as curved spacetime (general relativity) *new* | G–H | 901, 817, 506 | the equivalence principle · curved spacetime · clocks slow in gravity · light bends · black holes · gravitational waves · GPS corrections · Einstein's equations (the idea) · the cosmological constant |
| **911** The whole universe (astrophysics and cosmology) *new* | E–H | 817, 903, 910 | distances in space · lives of stars · galaxies · the expanding universe · the Big Bang · the cosmic microwave background · dark matter · dark energy · exoplanets |
| **912** Heat from counting (statistical mechanics) *new* | G–H | 809, 706, 703 | microstates · Boltzmann's idea · entropy as counting · temperature from statistics · the speed distribution of gas molecules · the partition function · Bose and Fermi statistics · phase transitions · information and physics |
| **913** How solids behave (condensed matter) *new* | G–H | 906, 912, 811 | crystals · electrons in solids · energy bands · conductors, insulators, semiconductors · superconductivity · magnetism in materials · quasiparticles · nanomaterials · quantum materials |

---

## Totals

| Family | Themes | New themes | Topics (about 9 each) | Lessons (about 8 each) |
| --- | --- | --- | --- | --- |
| 000 Harbor | 12 | 2 | 108 | 860 |
| 100 Market | 12 | 2 | 108 | 860 |
| 200 Workshop | 12 | 2 | 108 | 860 |
| 300 Field | 13 | 3 | 117 | 940 |
| 400 Waterworks | 11 | 2 | 99 | 790 |
| 500 Weather Station | 13 | 4 | 117 | 940 |
| 600 Rail Yard | 12 | 4 | 108 | 860 |
| 700 County Fair | 13 | 7 | 117 | 940 |
| 800 Machine Shop | 20 | 4 | 180 | 1,440 |
| 900 Observatory | 13 | 5 | 117 | 940 |
| **All** | **131** | **35** | **about 1,180** | **about 9,430** |

With the 135 trunk codes (131 gateways plus the four extra calculus trunks), the total is about **10,740 nodes**.
