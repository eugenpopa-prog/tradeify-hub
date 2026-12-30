// Compare a live landing page with the tradeify.co homepage: offer banner, pricing, plan buttons,
// menu link, payout figure and tab title. Read only: it opens the two pages and reads them.
// It never clicks, never opens checkout links and never changes the data files.
// Needs internet and Playwright (installed in tools/components). See docs/live-sections.md.
//
//   node tools/live/compare.mjs https://tradeify.co/8-reasons
//   node tools/live/compare.mjs <page> --home <url>      compare with another page instead of the homepage
//   node tools/live/compare.mjs --home-only              compare only the homepage with the data files
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const args = process.argv.slice(2);
const opt = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : null);
const live = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/futures-live.json'), 'utf8'));
const nums = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/futures-numbers.json'), 'utf8'));
const homeUrl = opt('--home') || live.home;
const pageUrl = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--home') || null;
if (!pageUrl && !args.includes('--home-only')) {
  console.log('Usage: node tools/live/compare.mjs <landing page url> [--home <url>]  or  --home-only');
  process.exit(2);
}

let chromium;
try { ({ chromium } = createRequire(path.join(ROOT, 'tools/components/package.json'))('playwright')); }
catch { ({ chromium } = await import('playwright')); }

const PLAN_NAMES = ['Growth Gauntlet', 'Growth', 'Advanced', 'Select', 'Lightning', 'Miami', 'Tradeify Terminal'];

// Runs inside the page. Reads text and links only.
function read() {
  const txt = (el) => (el ? el.innerText.replace(/\s+/g, ' ').trim() : '');
  const body = txt(document.body);
  const pricing = document.getElementById('pricing');
  const ptext = txt(pricing);
  const links = [...document.querySelectorAll('a[href]')].map((a) => ({ text: txt(a), href: a.getAttribute('href') }));
  const offer = (body.match(/[^.!?]{0,80}\d{1,2}\s?%\s*off.{0,160}/i) || [''])[0].trim();
  return {
    title: document.title.trim(),
    h1: txt(document.querySelector('h1')),
    paidOut: (body.match(/\$\s?\d{3}\s?M\+?/) || [null])[0],
    offer,
    offerPct: (offer.match(/(\d{1,2})\s?%\s*off/i) || [])[1] || null,
    offerCode: (offer.match(/\bcode\s+([A-Z0-9]{3,})\b/) || [])[1] || null,
    offerEnds: ((offer.match(/\b[Ee]nds?\s+(?:on\s+)?([A-Z][a-z]+\.? \d{1,2})/) || [])[1]) || null,
    hasPricing: !!pricing,
    pricingText: ptext,
    planLinks: pricing ? [...pricing.querySelectorAll('a[href*="plan_id="]')].map((a) => new URL(a.href).searchParams.get('plan_id')) : [],
    menuCta: links.filter((l) => /get funded|^pricing$/i.test(l.text)).map((l) => l.href),
    fxTab: (links.find((l) => /tradeifyfx\.co/.test(l.href) && l.text && l.text.length < 24) || {}).text?.replace(/\bNew\b/, '').trim() || null,
    countdown: !!document.querySelector('#tf-cd:not([hidden]), .tf-rail-cd') && [...document.querySelectorAll('#tf-cd, .tf-rail-cd')].some((e) => e.getBoundingClientRect().height > 0),
  };
}

const plansIn = (t) => {
  const found = [];
  let rest = ` ${t} `;
  for (const n of PLAN_NAMES) { // longest names first in the list, so "Growth Gauntlet" is taken before "Growth"
    const re = new RegExp(`\\b${n}\\b`, 'gi');
    if (re.test(rest)) { found.push(n); rest = rest.replace(re, ' '); }
  }
  return found.sort();
};
const soldOut = (t, name) => new RegExp(`${name}[^]{0,80}sold out|sold out[^]{0,80}${name}`, 'i').test(t);

const browser = await chromium.launch();
const open = async (url) => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(4000); // let the pricing app and banner fill in
  const data = await page.evaluate(read);
  await page.close();
  return data;
};

const rows = [];
const row = (what, ok, detail) => rows.push({ what, ok, detail });
try {
  const home = await open(homeUrl);

  // Homepage against the hub's data files
  const paid = nums.values.paid_out?.value;
  row('Homepage payout figure vs data file', !home.paidOut || home.paidOut.replace(/\s/g, '') === paid, `homepage ${home.paidOut ?? 'not found'}, data file ${paid}`);
  const homePlans = plansIn(home.pricingText);
  const known = [...live.plans.active, ...live.plans.to_confirm.map((s) => s.split(':')[0])];
  const newPlans = homePlans.filter((p) => !known.some((k) => k.startsWith(p)) && p !== 'Tradeify Terminal');
  row('Homepage plans vs data file', newPlans.length === 0, `homepage shows ${homePlans.join(', ') || 'none found'}${newPlans.length ? `; not in data/futures-live.json: ${newPlans.join(', ')}` : ''}`);

  if (pageUrl) {
    const pg = await open(pageUrl);

    row('Offer banner', pg.offerPct === home.offerPct && pg.offerCode === home.offerCode && (pg.offerEnds || '') === (home.offerEnds || ''),
      `page: ${pg.offerPct ?? '-'}% off, code ${pg.offerCode ?? '-'}, ends ${pg.offerEnds ?? '-'} | homepage: ${home.offerPct ?? '-'}% off, code ${home.offerCode ?? '-'}, ends ${home.offerEnds ?? '-'}`);
    row('Payout figure', (pg.paidOut || '').replace(/\s/g, '') === (home.paidOut || '').replace(/\s/g, ''), `page ${pg.paidOut ?? 'none'}, homepage ${home.paidOut ?? 'none'}`);

    const pPlans = plansIn(pg.pricingText);
    row('Plans in pricing', pPlans.join() === homePlans.join(), `page: ${pPlans.join(', ') || 'none'} | homepage: ${homePlans.join(', ') || 'none'}`);

    const pSold = soldOut(pg.pricingText, 'Tradeify Terminal'), hSold = soldOut(home.pricingText, 'Tradeify Terminal');
    row('Tradeify Terminal availability', pSold === hSold, `page ${pSold ? 'sold out' : 'available'}, homepage ${hSold ? 'sold out' : 'available'}`);

    const unknown = [...new Set(pg.planLinks)].filter((id) => !home.planLinks.includes(id));
    row('Plan buttons', unknown.length === 0,
      unknown.length ? `${unknown.length} plan link(s) on the page that the homepage's default view doesn't use. They may be retired: check them by hand (switch plans and sizes on the homepage), don't buy.` : `${pg.planLinks.length} plan link(s), all used by the homepage`);

    const homeLinks = pg.menuCta.filter((h) => /tradeify\.co\/?#pricing$|^\/#pricing$/.test(h));
    row('Menu "Get funded" link', !(pg.hasPricing && homeLinks.length), pg.hasPricing && homeLinks.length ? `goes to ${homeLinks[0]}: the homepage, and drops campaign tags. Should be #pricing on this page.` : `goes to ${pg.menuCta[0] ?? 'not found'}`);

    row('Product tab label', !pg.fxTab || pg.fxTab === home.fxTab, `page "${pg.fxTab ?? 'none'}", homepage "${home.fxTab ?? 'none'}"`);
    row('Top bar has no countdown (like the homepage)', pg.countdown === home.countdown, `page ${pg.countdown ? 'shows a countdown' : 'no countdown'}, homepage ${home.countdown ? 'shows a countdown' : 'no countdown'}`);

    const norm = (t) => t.split(/\s[·|–-]\s/)[0].trim().toLowerCase();
    const lev = (a, b) => { const d = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { let prev = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = t; } } return d[b.length]; };
    const dist = pg.h1 ? lev(norm(pg.title), norm(pg.h1)) : 0;
    row('Tab title vs heading (typos)', !(dist > 0 && dist <= 3),
      `title "${pg.title}", heading "${pg.h1}"`);
  }
} finally {
  await browser.close();
}

console.log(`Compared ${pageUrl ?? '(homepage only)'} with ${homeUrl} on ${new Date().toISOString().slice(0, 10)}`);
for (const r of rows) console.log(`  ${r.ok ? 'MATCH' : 'DIFF '}  ${r.what}: ${r.detail}`);
const diffs = rows.filter((r) => !r.ok).length;
console.log(diffs ? `${diffs} difference(s). Josh's rule: pricing and the top banner match the homepage unless Tradeify said otherwise.` : 'Everything matches the homepage.');
process.exitCode = diffs ? 1 : 0;
