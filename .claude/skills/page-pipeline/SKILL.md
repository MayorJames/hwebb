---
name: page-pipeline
description: Run Learning Web items through the six-agent page pipeline, from research to publication, with a review gate after the build. Use when the user asks for the next page, "the next item in the priority list", a specific node code, to continue the pipeline, or to run a review on a published page (`review <code>`, `reviews`). Argument: a node code (305, 1201), `next`, `next N` for a batch, `review <code>`, or `reviews`. You are the conductor: you dispatch the agents, run the shared builds, tests and publish, and stop for the user at the stop rules.
---

# The page pipeline

Six agents, one hand-off folder per item (`work/<code>/`), one status log (`work/<code>/status.md`). Agents cannot call each other, so **you dispatch every step**. `python tools/pipeline.py route <code>` always says what runs next.

```
page-researcher -> page-builder --(kit or pieces missing)--> theme-designer -> page-builder
   -> THE REVIEW GATE (ask the user)
        publish as is -> full tests -> publish -> review logged as owed
        send to review -> fact-auditor + page-qa (together, ONE round) -> pass: copy-editor -> page-qa (re-check) -> full tests -> publish
                                                    -> fail: STOP, ask the user (fix now, or defer to work/FIXLOG.md)
```

| Step | Agent | Reads | Writes | Logs |
| --- | --- | --- | --- | --- |
| 1 | `page-researcher` | priority list, catalog, guide | `research.md` | RESEARCHED / BLOCKED |
| 2 | `page-builder` | `research.md`, kit | page, `.check.py`, `assets.md`, `build.md` (or `needs-theme.md`) | BUILT / NEEDS-THEME |
| 3 | `theme-designer` | `needs-theme.md`, kits | `src/kits/`, `families.json` kit field, guide table row, `spec.md` | THEME-READY / BLOCKED |
| 4 | `fact-auditor` | page, checks, `research.md` | `audit.md` | AUDIT-PASS / AUDIT-FIX / AUDIT-WRONG |
| 5 | `page-qa` | shots | `qa.md` | QA-PASS / QA-FIX |
| 6 | `copy-editor` | whole page, `audit.md`, `qa.md` | page text, `copy.md`, `factlock.json` | COPY-DONE / COPY-QUESTIONS |

## The review gate

Research flows into the builder without asking. **After the builder logs BUILT, stop and ask the user** (AskUserQuestion) one question per item, with these two choices:

- **Send to review:** log `REVIEW-APPROVED`, then run the audit and QA, the copy edit and the QA re-check as below.
- **Publish as is:** log `PUBLISH-AS-IS "review owed: audit, qa, copy"`, run Finish (full tests, shared docs, publish), then log `PUBLISHED`. The review is now owed and shows in the ledger.

In a batch, ask once for the whole batch if the user prefers (offer "review all" and "publish all as is"). Say in the question what the builder's own checks covered (its answer-check count, whether it mutation-tested them) and anything it flagged as unsure, so the user can judge the risk. Never skip the gate.

**The ledger.** `python tools/pipeline.py reviews` (also written to `work/REVIEWS.md` after every log) lists every built page with how many times it has had an audit, a QA pass and a copy edit, the last result of each, builds and fix passes, whether it is published, and what is **owed**. Show the owed pages when the user asks what needs review. To review a published page later: log `REVIEW-APPROVED <code>`, run `route`, and follow it; if the review finds fixes the user wants, they republish.

## How to run an item

1. **Pick it.** With a code, use it. With `next`, run `python tools/pipeline.py next 1` (or `next N` for a batch). The list is `python tests.py priority`: only nodes whose prerequisites are all built, ranked by what they unlock. Tell the user which item and why.
2. **Loop on `python tools/pipeline.py route <code>`.** Each answer names the next step:
   - `RUN: page-researcher` / `page-builder` / `theme-designer` / `copy-editor`: dispatch that agent with a short prompt: the node code, the project root `/home/user`, and for the builder in fix mode the words "fix mode". Agents read their own instructions and the notes in `work/<code>/`.
   - `RUN IN PARALLEL: fact-auditor and page-qa`: **first run `python build.py`** (builders never run the full build, and QA needs a current `learning-web.html`), then dispatch both agents in the same message.
   - `RUN: page-qa (re-check after the copy edits)`: run `python build.py` first, then dispatch it with "re-check after copy edits".
   - `ASK THE USER (the review gate)`: ask as described above, log the answer, then `route` again.
   - `RUN: conductor ...`: see Finish below.
   - `STOP: ...`: stop and tell the user what happened and what you need.
3. For `review <code>` or `reviews`: run `python tools/pipeline.py reviews` and show the owed pages; for `review <code>`, log `REVIEW-APPROVED` and continue from `route`.
4. After each agent, read its note in `work/<code>/` (not only its reply) and run `route` again.

If an agent type is not found (a session reads `.claude/agents/` at startup), read the agent's file and pass its text as the prompt to a general-purpose agent.

## Stop and ask the user when

- `research.md` lists **contested** points in Open questions (religion, politics, law, identity, war), or a headline claim has no source.
- `theme-designer` is BLOCKED, or it flagged a change to the engine, `build.py`, the shared CSS or the map.
- `copy-editor` logs COPY-QUESTIONS.
- The audit or QA fails. **One round only:** do not loop. Show the user the findings in plain words and offer two choices: run the builder once in fix mode (and then ask before any re-check), or `python tools/pipeline.py defer <code> "<why>"`, which parks the item in `work/FIXLOG.md` for later.
- The full tests fail twice after fixes.

## Finish (you, not an agent)

When `route` says the item is ready:

1. Rebuild and run everything that must hold (see "Done means" in `CLAUDE.md`): `python build.py`, `python tests.py answers`, `web`, `pages`, `split`, `scale`. Fix or stop on any failure.
2. **Shared docs, which agents never edit:** append the item's research note to `teaching-guide.md` (a heading for the new wave, then `research.md` trimmed to the shape of the other nodes' sections); update the built list, the count and the `priority` line in `CLAUDE.md`; if a theme was designed, check its row in the guide's "Family themes".
3. `python tools/pipeline.py log <code> conductor READY "<tests>"`.
4. **Publish:** the Artifact tool with `/home/user/learning-web.html` and the existing artifact URL. Then `python tools/pipeline.py log <code> conductor PUBLISHED "<version>"`.
5. **Report to the user,** in plain words: the item and its guess, what each agent found (the auditor's errors and the source statuses, QA's problems, what the copy-editor flagged), the test results, the link, and the next item.

## Batches

For `next N`: research all N items in parallel; build them in parallel (builders write only their own files); run any theme-designer work **one at a time** (it is the only writer of kits); audit and QA each item; copy-edit each; then do Finish once for the whole batch so there is one build, one test run and one publish.

## Rules that keep it safe

- Builders, auditors, QA and the researcher never run the full `python build.py`; only you do.
- Only `theme-designer` edits `src/kits/`. Only you edit `CLAUDE.md` and `teaching-guide.md` (except the designer's guide row).
- The copy-editor never changes a number, date, link, name, answer or code: `python tools/factlock.py check <code>` must pass before you accept its work.
- Never publish an item whose route has not reached the conductor step (after the gate: either the review finished, or the user chose publish as is).
