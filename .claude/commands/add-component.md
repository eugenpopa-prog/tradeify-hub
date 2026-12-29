---
description: Add a component to one brand's folder, with preview, pictures, note and gallery entry
argument-hint: <futures|perps|fx> <component-name> <source: live URL, design system, Figma or file>
---
Add a component: $ARGUMENTS

1. Read CLAUDE.md and docs/components.md. Work on a branch, not main.
2. The first word is the brand. FX: ask the owner first. Never use another brand's files or styles.
3. Check the gallery first: if the component already exists, update it instead of adding a copy.
4. Create `components/<brand>/<component-name>/` with:
   - `index.html`: a working preview that links only `../_shared/` files of the same brand
   - `README.md`: what it is, when to use it, its source (link and version or capture date), its status (draft until the owner approves), and a snapshot note for any prices, promos or legal copy
   - `component.json`: brand, slug, title, status, preview, core (header, footer, buttons or pricing, if it is one), updated, source
5. No font files, customer images, credentials or sale prices. Load images from the production CDN.
6. Run `cd tools/components && node check.mjs --only <brand>/<component-name> --shots`, fix every flagged line, then `node gallery.mjs`.
7. Commit, push the branch, open a pull request. Don't merge. Report what you couldn't check.
