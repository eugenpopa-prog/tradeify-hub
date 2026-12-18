# QA: resizes and taps

Use this before calling a page or component done. It comes from the Futures story page check on December 18, 2026, where a decorative hero glow sat on top of the main button on mobile and tablet, so taps did nothing.

## Widths

Check every width below, at minimum. Each pair sits on both sides of a Webflow breakpoint.

| Range | Widths to check |
|---|---|
| Large desktop | 1920, 1440 |
| Desktop (1280+) | 1280, 1279 |
| Small desktop (992–1279) | 1200, 1024, 992 |
| Tablet (768–991) | 991, 820, 768 |
| Large phone (480–767) | 767, 600, 480 |
| Phone (below 480) | 479, 414, 393, 375, 360, 320 |

When comparing with the live site in a desktop browser, the browser's scrollbar (about 15px) counts toward the breakpoint but not the layout. A 1280px window lays out 1265px of content at the 1280+ breakpoint.

## Taps

- Every button and link must be the top element at its own centre. Decorative layers (glows, gradients, textures, chart art) get `pointer-events: none`, including their children.
- Use touch emulation for phone widths. Check the menu opens and closes, its links are tappable, and the page buttons still work after a resize.
- A link that wraps onto two lines can look blocked at its centre. Check each line instead.

## Console check

Paste this into the browser console at each width. It scrolls through the page and lists buttons and links that something else covers, including ones inside shadow roots.

```js
(async () => {
  document.documentElement.style.scrollBehavior = 'auto';
  const roots = [document, ...[...document.querySelectorAll('*')].filter(e => e.shadowRoot).map(e => e.shadowRoot)];
  const blocked = [];
  for (const root of roots) for (const a of root.querySelectorAll('a, button, [role=button], summary')) {
    let r = a.getBoundingClientRect(); if (!r.width || !r.height) continue;
    scrollTo(0, r.top + scrollY - innerHeight / 2);
    await new Promise(res => requestAnimationFrame(() => requestAnimationFrame(res)));
    for (const line of a.getClientRects()) {
      const x = line.x + line.width / 2, y = line.y + line.height / 2;
      if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) continue;
      let hit = document.elementFromPoint(x, y);
      while (hit && hit.shadowRoot) { const i = hit.shadowRoot.elementFromPoint(x, y); if (!i || i === hit) break; hit = i; }
      if (!(hit === a || a.contains(hit))) { blocked.push([a.textContent.trim().slice(0, 30), hit]); break; }
    }
  }
  scrollTo(0, 0); console.table(blocked); return blocked.length;
})();
```
