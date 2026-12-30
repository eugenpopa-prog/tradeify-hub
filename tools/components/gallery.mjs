// Builds gallery/index.html from every components/<brand>/<slug>/component.json.
//   node tools/components/gallery.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const BRANDS = [['futures', 'Futures'], ['perps', 'Perps'], ['fx', 'FX']];
const items = [];
for (const [brand] of BRANDS) {
  const bd = path.join(ROOT, 'components', brand);
  if (!fs.existsSync(bd)) continue;
  for (const slug of fs.readdirSync(bd).sort()) {
    const f = path.join(bd, slug, 'component.json');
    if (!fs.existsSync(f)) continue;
    const c = JSON.parse(fs.readFileSync(f, 'utf8'));
    c.hasShot = fs.existsSync(path.join(bd, slug, 'shots', 'desktop.png'));
    items.push(c);
  }
}
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);
const card = (c) => {
  const dir = `../components/${c.brand}/${c.slug}/`;
  const core = c.core ? c.core.split(',').map((x) => `<span class="core">${esc(x)}</span>`).join('') : '';
  return `<li class="card" data-brand="${c.brand}" data-status="${c.status}">
  <a class="thumb" href="${dir}${esc(c.preview)}">${c.hasShot ? `<img src="${dir}shots/desktop.png" alt="" loading="lazy">` : '<span>No picture yet</span>'}</a>
  <div class="meta"><h3><a href="${dir}${esc(c.preview)}">${esc(c.title)}</a></h3>
  <p><span class="status s-${c.status}">${c.status}</span>${core}${c.live ? `<span class="live" title="Stand-in. On a real page this comes from the tradeify.co homepage.">Live: ${esc(c.live)} from homepage</span>` : ''}</p>
  <p class="links"><a href="${dir}README.md">Note</a> · <a href="${dir}shots/desktop.png">Desktop</a> · <a href="${dir}shots/mobile.png">Mobile</a></p></div>
</li>`;
};
const counts = (b) => ['approved', 'draft', 'outdated'].map((s) => `${items.filter((i) => i.brand === b && i.status === s).length} ${s}`).join(' · ');
const sections = BRANDS.map(([b, name]) => `<section id="${b}"><h2>${name} <small>${counts(b)}</small></h2>
${b === 'fx' ? '<p class="warn">FX components are drafts: their source is a candidate design system, not yet confirmed by the FX team.</p>' : ''}
<ul class="grid">${items.filter((i) => i.brand === b).map(card).join('\n')}</ul></section>`).join('\n');

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Tradeify components gallery</title>
<style>
/* Hub UI only: neutral greys, no brand styles. */
:root{color-scheme:dark;--bg:#111214;--card:#1a1b1e;--line:#2a2c30;--ink:#ececed;--mut:#9c9ea4}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.45 system-ui,-apple-system,"Segoe UI",Arial,sans-serif}
header{padding:32px 24px 8px;max-width:1240px;margin:auto}h1{margin:0 0 6px;font-size:26px}header p{margin:0;color:var(--mut);max-width:70ch}
nav{display:flex;flex-wrap:wrap;gap:8px;padding:16px 24px;max-width:1240px;margin:auto}
nav button{font:inherit;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:999px;padding:8px 14px;min-height:40px;cursor:pointer}
nav button[aria-pressed=true]{background:#ececed;color:#111}
section{max-width:1240px;margin:auto;padding:8px 24px 32px}h2{font-size:20px;margin:24px 0 12px}h2 small{color:var(--mut);font-weight:400;font-size:14px;margin-left:8px}
.warn{margin:0 0 14px;color:#f0c674}
.grid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}
.card{background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden;display:flex;flex-direction:column}
.thumb{display:block;aspect-ratio:16/10;background:#0b0b0c;overflow:hidden}.thumb img{width:100%;height:100%;object-fit:cover;object-position:top}
.thumb span{display:grid;place-items:center;height:100%;color:var(--mut)}
.meta{padding:12px 14px 14px}.meta h3{margin:0 0 6px;font-size:16px}.meta a{color:var(--ink)}.meta p{margin:4px 0;display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.links{color:var(--mut);font-size:13px}.links a{color:var(--mut)}
.status,.core{font-size:12px;border-radius:999px;padding:2px 8px;border:1px solid var(--line)}
.s-approved{background:#123d22;border-color:#1f6b3a;color:#b9f3c9}.s-draft{background:#3a3212;border-color:#6b5a1f;color:#f3e3b9}.s-outdated{background:#3d1a1a;border-color:#6b2a2a;color:#f3c0c0}
.core{color:var(--mut)}
.live{font-size:12px;border-radius:999px;padding:2px 8px;border:1px solid #1f4f6b;background:#12303d;color:#b9e3f3}
.hide{display:none}
</style></head><body>
<header><h1>Tradeify components</h1>
<p>Every component in this hub, by brand. Each one has a preview, desktop and mobile pictures and a note with its source. Never mix styles between brands. Serve the repo over localhost to open previews. Built ${new Date().toISOString().slice(0, 10)} from the component.json files.</p></header>
<nav aria-label="Filter">
<button type="button" data-f="all" aria-pressed="true">All</button>
${BRANDS.map(([b, n]) => `<button type="button" data-f="brand:${b}" aria-pressed="false">${n}</button>`).join('')}
<button type="button" data-f="status:approved" aria-pressed="false">Approved</button>
<button type="button" data-f="status:draft" aria-pressed="false">Draft</button>
<button type="button" data-f="status:outdated" aria-pressed="false">Outdated</button>
</nav>
${sections}
<script>
document.querySelector('nav').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
document.querySelectorAll('nav button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
var f=b.dataset.f.split(':');document.querySelectorAll('.card').forEach(function(c){c.classList.toggle('hide',f[0]!=='all'&&c.dataset[f[0]]!==f[1])});
document.querySelectorAll('section').forEach(function(s){s.classList.toggle('hide',!s.querySelector('.card:not(.hide)'))});});
</script>
</body></html>
`;
fs.mkdirSync(path.join(ROOT, 'gallery'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'gallery', 'index.html'), html);
console.log(`gallery: ${items.length} components`);
