# 111 assets (kit: market, `MK`)

Checked 2026-11-28 against `src/kits/market.js`. Nothing blocks the build, so no `needs-theme.md`. The research note classed the savings box and the till as one-off candidates; they were drawn in the page, as it said.

| piece | where it comes from |
| --- | --- |
| counter under the box | kit: `MK.counter` |
| notes and coins (money going in, the extra pile) | kit: `MK.note`, `MK.coin` |
| price tags, "5% a year" tag, hatched "year 2: ?" and "year 10: ?" tags | kit: `MK.tag` (with `hatch`, `col`, `textCol`) |
| bars (year balances, loan balances, price bars, ups and downs, the real-value bars) | kit: `MK.bar`; the per-year row with the amount reading up the bar is drawn in the page (`yearBars`, about 10 lines) |
| bracket and number line (inflation ruler, years rulers) | kit: `MK.bracket`, `MK.rule`, `MK.X` |
| basket of goods | kit: `MK.sack` |
| hatching | kit: `MK.HATCH` |
| the locked savings box (lid, lock plate, planks) | drawn in page (`box`, 12 lines). Candidate for the kit: 3301 and 3401 would reuse it |
| year-end bell | drawn in page (`bell`, 4 lines). One-off |
| "20% off" and "×0.80" multiplier chips | drawn in page (`chip` inside `S.tags`, 2 lines). One-off |
| two growth curves with doubling dots (the "years" plot) | drawn in page from `seg`, `txt`, `dot` and `MK.rule` |
| name rows (formula and its parts) | drawn in page as text |
| till drawer with a number display | not drawn. The notes (`MK.note`) carry the amounts instead. Still a good kit candidate for 3301 and 3401 |
| `MK.seller` with `MK.bubble` | not used; the tags scene is a before/after strip |
