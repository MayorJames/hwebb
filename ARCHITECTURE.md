# Learning Web: architecture, and how it grows to 100,000 nodes

This file explains how the project is laid out and why, and what changes as the catalog grows from 100 nodes to 10,000 and then 100,000. `CLAUDE.md` has the day-to-day how-to.

## The short version

- **Sources live in `src/`, one file per thing.** That covers each page, each drawing kit, the page engine, the map app, and the catalog split by family. Nothing is hand-edited inside `learning-web.html` any more.
- **`build.py` assembles and checks.**
  - `python build.py` writes `learning-web.html`, one self-contained file that opens from disk with no server. It also checks the catalog and every source file.
  - `python build.py --split` writes `dist/`, an `index.html` (about 260 KB today, with all 757 themes and their topic lists) plus one file per page, kit and runtime piece. Those files load only when a node opens. This is the layout that scales.
- **Codes are hierarchical, like library call numbers.**
  - `302` is a trunk node. `302.1`, `302.14` and so on are its branches.
  - A code's family is the trunk code divided by 100 (`302` is in family 3, `1201` in family 12), so families 0–9 use 3-digit codes and families 10–99 use 4-digit codes. That gives up to 100 families of 99 themes each.
  - Families sit in realms (`realm` in `families.json`, names in `realms.json`). Family numbers are permanent and have no gaps; realms can regroup them without renumbering.
  - The first 100 codes never changed. New, finer topics nest under the code they refine, so there is room for any number of them without renumbering.
- **The map never draws more than one level at a time.**
  - The whole web shows trunk nodes as dots on eleven realm arms.
  - A realm shows one arm per family (3 to 9 of them), with the same dots.
  - A family shows its trunk nodes as a branch diagram.
  - A trunk node with branches opens into its own branch diagram.
  - Each view stays readable however big the catalog gets.
- **Each page gets only its own corner of the catalog.** That means itself, what it builds on, what builds on it and what sits nearby, not all 100,000 records.

## Layout

```
src/
  app/        shell.html (markup + build markers), app.css, app.js (map, panel, console, page overlay, page assembly)
  catalog/    families.json; 000.json … 900.json, one file of node records per family (any *.json under catalog/ is read)
  page/       style.css and engine.js: the runtime every node page shares (paired scrolling, guesses, rail, settings)
  kits/       one drawing kit per family: harbor, market, workshop, field, station, fair, shop
  pages/      000/001.js, 300/308.js …: one scrolling page per node, grouped by family
              000/001.check.py …: that page's answer checks, beside it
  calc/       body.html + calc.js: Calculus by Scrolling (nodes 401–413)
build.py      check src/, write learning-web.html (and dist/ with --split)
tests.py      answers · web · pages · shots · priority · split · scale
tools/        sheet.py (contact sheets of screenshots)
```

### A node record

```json
{"code": "308", "title": "Angles from ratios", "real": "Trigonometric ratios",
 "blurb": "Sine, cosine and tangent from a right triangle.",
 "buildsOn": ["302", "307"], "nearby": ["309"]}
```

Optional fields:
- `"page": "calc#ch3"` points at a non-standard page.
- `"kits": ["field", "market"]` lets a page borrow other families' kits.
- `"topics": [...]` lists a theme's planned topics in order (from `CURRICULUM.md`). The page shows them as **Inside this theme**, and briefs show them too. When topics become real branch nodes (`302.1` …), they replace this list.

A node counts as built when `src/pages/<family>/<code>.js` exists. Nobody keeps a list of built nodes by hand.

### What `build.py` checks

- Codes look like `302` or `302.1`, are unique, and belong to a family that exists.
- Every `buildsOn` and `nearby` code exists.
- There are no loops in `buildsOn`.
- A branch's trunk exists.
- Every page file has a catalog record and sits in its family's folder. A page with no `.check.py` beside it gets a warning.
- No source contains `</script` or `<!--`. Either would end an inline block early.
- Every family's kit file exists.

## How a page is put together

1. The map calls `buildDoc(code)`.
2. `buildDoc` gathers the shared stylesheet, the page engine, the family's kit and the page script.
   - In the one-file build these are inline `<script type="text/x-src">` blocks.
   - In the split build each is a small file that calls `LW_SRC(id, text)`. It is loaded with a plain `<script src>`, which also works when the page is opened from disk.
3. It adds a catalog slice for that node.
4. It sets the result as the `srcdoc` of an iframe.

## Growth plan

| Size | What changes | Status |
| --- | --- | --- |
| **100 nodes** | One-file build for sharing. Split build available. | Done |
| **757 trunk nodes, about 56,000 planned** (now) | 11 realms, 59 families, 757 themes, each with about 8 topics listed (`CURRICULUM-WIDE.md`). Only 57 have pages. The one-file build is 1.4 MB. | Done: `python tests.py web` opens all 11 realms and all 59 families at both sizes |
| **~700 pages** | The one-file build passes 16 MB (about 22 KB per page), the limit for a single artifact. Publish the split build instead. | Ready: `--split` exists and is tested |
| **1,000 trunk nodes** | 99 trunk codes per family (`301`–`399`). The whole web draws 1,000 dots, so the map is still quick. A family view lays out up to 99 nodes in rows; long families scroll. | Tested: `python tests.py scale` builds a made-up 19,800-node catalog. It checks load time, that only trunk nodes are drawn, that labels never overlap, branch views, and search. |
| **10,000 nodes** | Most new nodes are branches (`302.1` …). Keep the trunk catalog inline (about 1,000 records) and move branch records into per-trunk shards (`src/catalog/300/302.json`). They already build; the next step is to load them on demand in the split build. Search needs a small index of code and title per shard. | Catalog format and validator ready; on-demand shard loading not yet written |
| **100,000 nodes** | Branches of branches (`302.14`) use the same renderer. Pages load from `dist/src/pages/<family>/` on demand. Author pages in per-family workspaces. Run `build.py --check` in CI on every change. Run answer checks per family (`python tests.py answers 302` already runs one). | Plan |

### Why call-number codes?

Three-digit codes give each topic a short, sayable address, and learners already think of them that way. A flat counter would hit 999 and force renumbering. Call-number decimals never run out, and they keep related topics together: everything about right triangles starts with `302`. Older links (`#node-302`) keep working forever.

### Why the map changed

The old map scattered family hubs and drew dozens of crossing threads, which looked busy. It also could not grow past a few hundred nodes.

The new map is an orb web:
- Eleven arms, one per realm, go clockwise from the top. Tapping a realm redraws the web with one arm per family, scaled to that realm's depth.
- A node sits on its family's arm as far out as the longest chain of ideas beneath it. The first ideas sit at the center, and every builds-on link points outward.
- Threads appear only inside the view you are looking at: one family's branch diagram, one node's links, or one route.

That keeps the web look while staying readable. The same branch-diagram renderer draws a family, a trunk's branches or a route at any size.

## Testing at scale

`python tests.py scale` makes a synthetic catalog (99 trunk nodes per family, 19 branches each). It builds it through the real `build.py` code and drives the map in Chromium. It checks:
- the page loads in under 4 s
- only the 990 trunk nodes are drawn on the whole web
- a family opens to 99 nodes with no overlapping labels
- a trunk node offers its branches, and its branch view shows all of them
- the back button steps up a level
- search reaches a branch node

Today it loads in about 0.3 s.

## The map in detail

The map is an orb web with four views:

- **Whole web**
  - Eleven realm arms go clockwise from the top.
  - A node sits on its arm as far out as its longest builds-on chain, so the first ideas are at the center.
  - Built pages are bright dots. Only trunk codes are drawn.
- **One realm**
  - Tap a realm: the web redraws with one arm per family (3 to 9 arms), scaled to that realm's depth.
  - Tap a family arm to open it. Back goes to the whole web.
- **One family (or one trunk's branches)**
  - Nodes unfold into a branch diagram read top to bottom, each idea below what it builds on.
  - Small colored dots on a node are its prerequisites from other families. When the node is picked, the dots get labels and tapping one jumps to that family.
  - Long thin families on phones put labels beside the nodes.
- **A route** (`path A B`)
  - The steps appear in order as one line.
  - Routes follow builds-on links forward when they can.

More about the map:
- State is `mode` (`web`, `group` or `route`), `realm` (-1 for the whole web, else a realm number), `grp` (a family index or a trunk code), `sel` and `route`. `arms()` is the current arms (realms or families), `setScope()` switches between them. `update()` computes layouts and targets, and the `tick()` frame loop eases everything, then sleeps.
- Node elements are created only when needed (`ensure()`).
- Esc, the back button (`#clr` inside `#crumb`) or a tap on empty map calls `back()` one level: node → family → realm → whole web.
- Classes used by tests: `.hub` (family arm), `.nd.open` (shown in the current diagram), `.nd.dim`, `.nd.col`, `.nd.sel`, `.stub[data-go]` (cross-family dot).

## Page format (adding a node page)

1. Write `src/pages/<family>/<code>.js`. Copy a recent page from the same family, such as `300/308.js` or `500/503.js`.
2. Run `python build.py`. It checks everything and regenerates `learning-web.html`. A family with no kit yet needs one first: write `src/kits/<name>.js` and set `"kit"` in `families.json`. Families still without a kit are 600 (Rail Yard), 900 (Observatory) and all 49 new families (10–58); their settings are named in `families.json`, and the kits they need are listed in `CURRICULUM-WIDE.md`. The older settings are in `teaching-guide.md` under "Family themes".
3. Fill in `PAGE`:
   - `code`, `title`, `real`, `intro`.
   - `remember: [fromCode, question, [[label, 1|0]…], explanation]`.
   - `cards: [scene, step, weight, tag, heading, html, guess?, 'try'?]`. A guess looks like `{id, correct, opts: [[value, label]…], ok, no}`, and a scene reads it as `G[CODE + '-' + id]`.
   - `sheets: [[scene, stamp]]`.
   - `prac: [[q, [steps]], [q, answerHtml], [q, answerHtml]]`.
   - `names`, `sources`, `outro`.
4. Write scenes as `S.name = (W, H, step, p, G) => ({svg, read, label})` and end with `window.SCENES = S`.
   - `p` runs 0 → 1 while a card is on screen. Finish the main animation by about `p = 0.8`.
   - `read` is four `cell(label, value, highlight)` calls. Keep values short: about 10 characters on phones.
   - Branch on `W < 520` for phones. Keep phone card text to two short paragraphs.
5. Write `<code>.check.py` beside the page. It is plain Python that calls `ok(condition, 'CODE message')`, with `math`, `Fr` (Fraction) and `product` available. Recompute every number the page shows, then run `python tests.py answers <code>`.
6. Run `python tests.py shots <code> --lock '{"CARD_INDEX":"wrongValue"}'`. Locking a wrong guess shows the wrong-guess reveal. Look at every card at laptop and phone size with `tools/sheet.py`.
7. Add the research and page plan to `teaching-guide.md`.
8. Use `python tests.py priority` to choose what's next. It lists only nodes whose prerequisites are built, ranked by what they unlock, with each node's kit. Today's top is 008, then 111, 4201 (no kit yet), 2701 (no kit yet). Or run `/page-pipeline next`.
