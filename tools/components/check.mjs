// Component checks for the Tradeify hub: overlapping text, sideways overflow, blocked taps, fonts that did not load,
// and numbers that are not in Tradeify Metric. Optionally takes the desktop and mobile pictures.
//
//   cd tools/components && npm install && npx playwright install chromium
//   node check.mjs                      # every component, every width in docs/qa-resize-and-tap.md
//   node check.mjs --only perps/header  # one component, a brand (--only fx), or a comma list
//   node check.mjs --shots              # also write shots/desktop.png and shots/mobile.png
//   node check.mjs --page pages/perps/my-page/index.html   # a page (comma list allowed)
// Without --only or --page it checks every component and every page under pages/.
//
// Needs internet for fonts and CDN styles. Without it, the font check fails on purpose and the pictures show a stand-in font.
import { chromium } from 'playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i < 0 ? null : args[i + 1]; };
const ONLY = opt('--only');
const PAGES = opt('--page');
const SHOTS = args.includes('--shots');
const CACHE = opt('--cache'); // optional: folder with index.json {url: file}, for offline runs
const WIDTHS = (opt('--widths') || '1920,1440,1280,1279,1200,1024,992,991,820,768,767,600,480,479,414,393,375,360,320').split(',').map(Number);
const MOBILE = 480; // below this: touch emulation, as the QA doc asks

const MIME = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.json': 'application/json', '.tsx': 'text/plain', '.ts': 'text/plain' };
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}`;

const comps = [];
for (const brand of fs.readdirSync(path.join(ROOT, 'components'))) {
  const bd = path.join(ROOT, 'components', brand);
  if (!fs.statSync(bd).isDirectory()) continue;
  for (const slug of fs.readdirSync(bd)) {
    const f = path.join(bd, slug, 'component.json');
    if (!fs.existsSync(f)) continue;
    const c = JSON.parse(fs.readFileSync(f, 'utf8'));
    if (ONLY && !ONLY.split(',').some((o) => `${brand}/${slug}` === o || brand === o)) continue;
    if (c.preview) comps.push(c);
  }
}

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : e.name === 'index.html' ? [path.join(d, e.name)] : []);
const pageList = PAGES ? PAGES.split(',') : ONLY ? [] : (fs.existsSync(path.join(ROOT, 'pages')) ? walk(path.join(ROOT, 'pages')).map((f) => path.relative(ROOT, f)) : []);
if (PAGES && !ONLY) comps.length = 0;
for (const p of pageList) comps.push({ brand: 'page', slug: path.dirname(p), url: p.split(path.sep).join('/'), status: 'page' });

const cache = CACHE ? JSON.parse(fs.readFileSync(path.join(CACHE, 'index.json'), 'utf8')) : null;
const missingExternal = new Set();

// --- in-page checks -------------------------------------------------------
const scan = () => {
  const shown = (el) => el && el.checkVisibility({ opacityProperty: true, visibilityProperty: true, contentVisibilityAuto: true }) && !el.closest('[aria-hidden="true"],[inert],.sr-only,.vh,.fx-sr-only,.visually-hidden');
  const clipped = (el) => { const r = el.getBoundingClientRect(); return r.width < 2 || r.height < 2; };
  const boxes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    const el = n.parentElement;
    if (!n.textContent.trim() || !shown(el) || clipped(el) || el.closest('#hub-font-note,script,style,noscript')) continue;
    const range = document.createRange(); range.selectNodeContents(n);
    // Text scrolled inside a box that hides overflow (a ticker, a carousel) is cut at that box's edge.
    let clip = null;
    for (let a = el; a && a !== document.body; a = a.parentElement) {
      const cs = getComputedStyle(a);
      if (cs.overflowX === 'visible' && cs.overflowY === 'visible') continue;
      const r = a.getBoundingClientRect();
      clip = clip ? { l: Math.max(clip.l, r.left), t: Math.max(clip.t, r.top), r: Math.min(clip.r, r.right), b: Math.min(clip.b, r.bottom) } : { l: r.left, t: r.top, r: r.right, b: r.bottom };
    }
    for (const b0 of range.getClientRects()) {
      const b = clip ? { left: Math.max(b0.left, clip.l), top: Math.max(b0.top, clip.t), right: Math.min(b0.right, clip.r), bottom: Math.min(b0.bottom, clip.b) } : b0;
      const w = b.right - b.left, h = b.bottom - b.top;
      if (w > 1 && h > 1) boxes.push({ t: n.textContent.trim().slice(0, 28), el, x: b.left, y: b.top + scrollY, r: b.right, b: b.bottom + scrollY });
    }
  }
  const over = new Set();
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i], c = boxes[j];
    if (a.el === c.el || a.el.contains(c.el) || c.el.contains(a.el)) continue;
    const ox = Math.min(a.r, c.r) - Math.max(a.x, c.x), oy = Math.min(a.b, c.b) - Math.max(a.y, c.y);
    if (ox > 2 && oy > 3) over.add(`"${a.t}" / "${c.t}"`);
  }
  const wide = [];
  const sw = document.documentElement.scrollWidth;
  if (sw > innerWidth + 1) {
    wide.push(`page is ${sw}px wide in a ${innerWidth}px window`);
    for (const el of document.body.querySelectorAll('*')) { const r = el.getBoundingClientRect(); if (r.right > innerWidth + 1 && shown(el) && r.width > 0) { wide.push(`${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} ends at ${Math.round(r.right)}px`); if (wide.length > 4) break; } }
  }
  // fonts: first family of the text actually shown
  const generic = /^(serif|sans-serif|monospace|system-ui|ui-sans-serif|ui-monospace|ui-serif|arial|helvetica|-apple-system|blinkmacsystemfont|sf mono|menlo|courier new|segoe ui)$/i;
  const loaded = new Set([...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/["']/g, '').toLowerCase()));
  const missing = new Set();
  const numbersOff = new Set();
  const NUM = /^[−\-+]?[$€£]?\d[\d.,]*\s?(%|K|M|B|k|x|×)?$/;
  for (const b of boxes) {
    const fam = getComputedStyle(b.el).fontFamily.split(',').map((s) => s.trim().replace(/["']/g, ''));
    const first = fam.find((f) => loaded.has(f.toLowerCase()) || generic.test(f));
    if (!first || generic.test(first)) missing.add(fam[0]);
    const metric = /tradeify metric/i.test(fam[0]);
    // headings, buttons and labels stay in Mona Sans (AGENTS.md: Tradeify Metric rule)
    if (NUM.test(b.t) && !b.el.closest('a,button,[role=tab],[role=radio],[aria-current],h1,h2,h3,h4,h5,h6') && !metric) numbersOff.add(b.t);
    if (metric) {
      const cs = getComputedStyle(b.el);
      if (+cs.fontWeight > 700 || +cs.fontWeight < 400) numbersOff.add(`${b.t} (weight ${cs.fontWeight}; Metric is 400 to 700)`);
      if (!/tabular-nums/.test(cs.fontVariantNumeric) || cs.fontKerning !== 'none') numbersOff.add(`${b.t} (needs tabular-nums and font-kerning: none)`);
      if (/(^|\s)-[$€£]?\d/.test(b.t)) numbersOff.add(`${b.t} (use a true minus −)`);
    }
  }
  for (const el of document.querySelectorAll('input,textarea,[contenteditable]'))
    if (/tradeify metric/i.test(getComputedStyle(el).fontFamily.split(',')[0])) numbersOff.add('typed text in Tradeify Metric: ' + (el.name || el.id || el.tagName.toLowerCase()));
  return { over: [...over], wide, missingFonts: [...missing].filter((f) => !/tradeify metric/i.test(f)), numbersOff: [...numbersOff], hubFont: document.documentElement.getAttribute('data-hub-font') };
};

const taps = async () => {
  const blocked = [];
  const roots = [document, ...[...document.querySelectorAll('*')].filter((e) => e.shadowRoot).map((e) => e.shadowRoot)];
  for (const root of roots) for (const a of root.querySelectorAll('a, button, [role=button], summary, input, select, label[for]')) {
    if (!a.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || a.closest('[aria-hidden="true"],[inert]')) continue;
    let r = a.getBoundingClientRect(); if (r.width < 2 || r.height < 2) continue;
    a.scrollIntoView({ block: 'center', inline: 'nearest' }); // also scrolls tab tracks and other side-scrolling rows
    await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
    for (const line of a.getClientRects()) {
      const x = line.x + line.width / 2, y = line.y + line.height / 2;
      if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) continue;
      let hit = document.elementFromPoint(x, y);
      while (hit && hit.shadowRoot) { const i = hit.shadowRoot.elementFromPoint(x, y); if (!i || i === hit) break; hit = i; }
      if (!(hit === a || a.contains(hit) || (hit && hit.closest('label') && hit.closest('label').control === a))) {
        blocked.push(`${(a.textContent.trim() || a.getAttribute('aria-label') || a.tagName).slice(0, 28)} <- ${hit ? hit.tagName.toLowerCase() + '.' + String(hit.className).split(' ')[0] : 'nothing'}`); break;
      }
    }
  }
  scrollTo(0, 0);
  return blocked;
};

// --- run -------------------------------------------------------------------
const launch = () => chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME, args: ['--no-sandbox'] } : {});
let browser = await launch();
const report = [];
let problems = 0;
async function open(c, width, height) {
  const touch = width < MOBILE;
  const ctx = await browser.newContext({ viewport: { width, height }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message.slice(0, 120)));
  await page.route('**/*', async (route) => {
    const u = route.request().url();
    if (u.startsWith(BASE)) return route.continue();
    // customer images (payout certificates, trader photos) never go into the pictures
    if (route.request().resourceType() === 'image' && /certificate|portrait|avatar|trader-photo/i.test(u)) return route.abort();
    if (cache) {
      const f = cache[u];
      if (f) return route.fulfill({ path: path.join(CACHE, f.file), contentType: f.type, headers: { 'access-control-allow-origin': '*' } });
      missingExternal.add(u);
      return route.abort();
    }
    return route.continue();
  });
  await page.goto(c.url ? `${BASE}/${c.url}` : `${BASE}/components/${c.brand}/${c.slug}/${c.preview}`, { waitUntil: 'load', timeout: 45000 }).catch((e) => errors.push('load: ' + e.message.slice(0, 80)));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1200);
  // Without Mona Sans, the brands' stylistic-set settings make some fallback fonts draw odd glyphs.
  // Turn them off for the stand-in only; the yellow font bar already says the font is wrong.
  const standin = await page.evaluate(() => ![...document.fonts].some((f) => /mona ?sans|monasans/i.test(f.family) && f.status === 'loaded')).catch(() => false);
  if (standin) await page.addStyleTag({ content: '*{font-feature-settings:normal!important}' }).catch(() => {});
  return { ctx, page, errors };
}

for (const c of comps) {
  const res = { id: c.url || `${c.brand}/${c.slug}`, status: c.status, widths: {} };
  for (const width of WIDTHS) {
    if (!browser.isConnected()) browser = await launch();
    let ctx, page, errors, s, b;
    try {
      ({ ctx, page, errors } = await open(c, width, 900));
      s = await page.evaluate(scan);
      b = await page.evaluate(taps);
    } catch (e) {
      s = { over: [], wide: [], missingFonts: [], numbersOff: [], hubFont: null };
      b = [];
      errors = [...(errors || []), 'check could not run: ' + e.message.split('\n')[0].slice(0, 100)];
      if (!browser.isConnected()) browser = await launch();
    }
    const issues = [
      ...s.over.map((o) => 'overlap: ' + o),
      ...s.wide.map((o) => 'sideways: ' + o),
      ...b.map((o) => 'blocked tap: ' + o),
      ...errors.map((e) => 'error: ' + e),
    ];
    res.widths[width] = { issues, missingFonts: s.missingFonts, numbersOff: s.numbersOff, hubFont: s.hubFont };
    problems += issues.length;
    await ctx?.close().catch(() => {});
  }
  const fontMiss = new Set(Object.values(res.widths).flatMap((w) => w.missingFonts));
  const numOff = new Set(Object.values(res.widths).flatMap((w) => w.numbersOff));
  const bad = Object.entries(res.widths).filter(([, w]) => w.issues.length);
  console.log(`${bad.length ? 'FAIL' : 'ok  '} ${res.id} (${c.status})${fontMiss.size ? '  fonts not loaded: ' + [...fontMiss].join(', ') : ''}${numOff.size ? `  number font issues: ${numOff.size}` : ''}`);
  for (const [w, r] of bad) for (const i of r.issues.slice(0, 6)) console.log(`       ${w}px  ${i}`);
  res.fontsNotLoaded = [...fontMiss]; res.numbersNotMetric = [...numOff];
  report.push(res);

  if (SHOTS) {
    const dir = c.url ? path.join(ROOT, c.slug, 'shots') : path.join(ROOT, 'components', c.brand, c.slug, 'shots');
    fs.mkdirSync(dir, { recursive: true });
    for (const [name, w, h] of [['desktop', 1440, 900], ['mobile', 393, 852]]) {
      if (!browser.isConnected()) browser = await launch();
      try {
        const { ctx, page } = await open(c, w, h);
        await page.screenshot({ path: path.join(dir, `${name}.png`), fullPage: true, animations: 'disabled' });
        await ctx.close();
      } catch (e) { console.log(`       picture ${name} failed: ${e.message.split('\n')[0]}`); }
    }
  }
}
fs.writeFileSync(path.join(ROOT, 'tools/components/last-report.json'), JSON.stringify(report, null, 1));
if (missingExternal.size) fs.writeFileSync(path.join(ROOT, 'tools/components/missing-external.txt'), [...missingExternal].join('\n') + '\n');
console.log(`\n${comps.length} components and pages, ${WIDTHS.length} widths, ${problems} layout problems. Details: tools/components/last-report.json`);
await browser.close();
server.close();
process.exit(problems ? 1 : 0);
