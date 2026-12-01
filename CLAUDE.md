# Learning Web

A map of what people learn (11 realms, 59 families, 757 themes, from counting to quantum physics, chemistry, history, music and cooking). Built nodes open as scrolling, animated lessons in a blueprint / *Thing Explainer* style; the rest show a brief. 62 pages exist: families 0–9, plus the first tours of families 27, 32 and 42 (2701, 3201, 4201) (`python tools/pipeline.py reviews` lists them).

## Where things are

- `src/` is the source of truth: `catalog/` (families, realms, one shard per family), `pages/<family code>/<code>.js` + `.check.py`, `kits/` (one drawing kit per family), `page/` (engine, CSS), `app/` (the map), `calc/`.
- `learning-web.html` is **generated**. Never edit it; run `python build.py` (`--check` only checks, `--split` writes `dist/`).
- A code's family is the trunk code ÷ 100 (`302` is family 3, `1201` is family 12; families 10+ use 4 digits and live in `src/pages/1200/`). Family numbers are permanent, no gaps. A node is built when its page file exists.
- Read before writing a page: `teaching-guide.md` (loop, voice, family settings, plans for built nodes). Layout, the map, and the PAGE format: `ARCHITECTURE.md`. Plans: `CURRICULUM.md`, `CURRICULUM-WIDE.md`.

## Rules

- **Teaching loop:** Remember → Hook (everyday object, no symbols) → locked Guess (tempting wrong answer is an option) → Watch → Name → Breaks/Try → Practice.
- **Voice:** common words, short sentences, second person, real name last. Rate is sky (`--rate`), amount is coral (`--amt`), hatching marks the unknown.
- **Facts:** every claim has a source in `PAGE.sources`; every number shown is computed once in code and recomputed in `<code>.check.py`. Keep the source's hedges.
- No `</script` or `<!--` in `src/pages|kits|page|calc`. Every page works at 390 and 1280 px, both sheets, both motion modes, no sideways scroll, no script errors.
- **Done means:** `python build.py`, `tests.py answers`, `web` (207 checks), `pages`, `split`, `scale` all pass. Run `python tests.py -h`. Playwright: `pip install playwright==1.63.0`, `PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers`.

## Page pipeline

Six agents (`.claude/agents/`: page-researcher, page-builder, theme-designer, fact-auditor, page-qa, copy-editor, all haiku except page-builder (sonnet), high effort) driven by the `/page-pipeline` skill. Route: research → build (or theme → build) → **review gate (ask the user)** → audit + QA, **one round** → copy edit → QA re-check → full tests → publish. A failed review stops and asks: fix once, or defer (`work/FIXLOG.md`). Notes pass through `work/<code>/`; `python tools/pipeline.py` has `next`, `route`, `status`, `log`, `defer`, `reviews`, `handoff`. Builders write only their page and check; only `theme-designer` edits kits; only the conductor edits docs, builds, tests and publishes. Agents read web sources with `tools/fetch.py` (WebFetch does not work here; only allowed hosts resolve).

**Starting a fresh context:** read `work/NEXT-BATCH.md` (made by `python tools/pipeline.py handoff`, from `tools/handoff-template.md`) and follow it.
