---
description: Write the handoff for the current branch, and add new lessons to docs/HANDOFF.md
---
Write the handoff for this branch.

1. Look at what changed: `git log --oneline origin/main..HEAD` and `git diff --stat origin/main...HEAD`.
2. Write a short handoff in plain language:
   - what was built or changed, by brand
   - checks run, at which widths, and the results
   - what matched live, and what couldn't be checked (fonts, CDN, live comparison)
   - open decisions for the owner
3. If this work taught something new (a mistake to avoid, or a way that worked), add one row to the right table in docs/HANDOFF.md.
4. Put the handoff in the pull request description if there is one. Don't merge.
