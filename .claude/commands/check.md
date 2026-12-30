---
description: Run the Tradeify checks (overlaps, sideways scroll, blocked taps, fonts, numbers) and report them
argument-hint: [brand, brand/component or pages/.../index.html; empty = what changed on this branch]
---
Run the hub checks for: $ARGUMENTS

1. If no target was given, find what changed on this branch: `git diff --name-only origin/main...HEAD` plus uncommitted files. Turn them into targets: `components/<brand>/<slug>/...` → `--only <brand>/<slug>`, `pages/.../index.html` → `--page <that file>`.
2. Run from tools/components: `node check.mjs <targets> --shots` (install first if needed: `npm install && npx playwright install chromium`).
   Also run `node tools/live/check.mjs` from the repo root (live sections: pricing, banner, menu link, payout figure).
3. Read every flagged line and the end of the output. A check that stopped early has not passed.
4. Report in a short table: target, result, problems by width. Then list:
   - fonts that didn't load (offline or blocked?)
   - numbers not in Tradeify Metric
   - anything you couldn't check, and why
5. Don't fix anything unless asked. Rebuild the gallery (`node gallery.mjs`) if pictures changed.
