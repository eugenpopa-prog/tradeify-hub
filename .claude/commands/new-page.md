---
description: Build a new Tradeify page from a brand starter and that brand's components
argument-hint: <futures|perps|fx> <page-name> [what the page is for]
---
Build a new page: $ARGUMENTS

Follow docs/build-a-page.md step by step:

1. Read CLAUDE.md, AGENTS.md, docs/HANDOFF.md and docs/build-a-page.md.
2. The first word is the brand (futures, perps or fx). If it's missing, ask. If it's fx, stop and ask the owner first: FX components are drafts.
3. Make sure you're on a branch, not main: `git switch -c page/<page-name>` if needed.
4. Copy `pages/_starters/<brand>/index.html` to `pages/<brand>/<page-name>/index.html` and fix the `../` paths (one more level).
5. Plan the sections from the brief. For each one, pick a component of the same brand from gallery/index.html (approved first, then draft, never outdated) and read its README. List any section with no component, and propose the smallest new one in the brand's style. Show the plan to the owner before building if anything is missing or unclear.
6. Build the sections inside `<main id="page-content">`. Numbers use Tradeify Metric (`hub-num` class). Full prices only. No customer images. Decorative layers get `pointer-events: none`.
7. Run `cd tools/components && node check.mjs --page pages/<brand>/<page-name>/index.html --shots` and fix every flagged line.
8. Compare with the live site at 1280, 992, 768 and 480 px plus one width each side. Check hover, focus, the mobile menu and links. Never click buy or checkout.
9. Commit on the branch, push it, and open a pull request. Don't merge.
10. Report in plain, short language: what you built, which components, what matched live, what you couldn't check.
