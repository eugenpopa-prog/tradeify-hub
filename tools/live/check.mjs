// Live sections check: makes sure pages in this hub don't ship their own copy of things
// that must match the tradeify.co homepage (pricing, offer banner, menu link, payout figure).
// No internet and no packages needed. See docs/live-sections.md.
//
//   node tools/live/check.mjs                 every page under pages/ and every component
//   node tools/live/check.mjs --page <file>   one page
//   node tools/live/check.mjs --strict        also fail when the data files are too old (use before a handoff)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const args = process.argv.slice(2);
const strict = args.includes('--strict');
const pageArg = args.includes('--page') ? args[args.indexOf('--page') + 1] : null;

const readJson = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const live = readJson('data/futures-live.json');
const nums = readJson('data/futures-numbers.json');
const paidOut = nums.values.paid_out?.value;            // e.g. "$500M+"
const paidOutWords = nums.values.paid_out_words?.value; // e.g. "$500 million"

const fails = [];
const warns = [];
const fail = (file, why) => fails.push(`${file}: ${why}`);
const warn = (file, why) => warns.push(`${file}: ${why}`);

// 1. Are the data files fresh enough?
const ageDays = (d) => Math.floor((Date.now() - new Date(d + 'T00:00:00Z').getTime()) / 864e5);
const maxAge = live.max_age_days ?? 14;
for (const [file, date] of [['data/futures-live.json', live.checked], ['data/futures-numbers.json', nums.updated]]) {
  const age = ageDays(date);
  if (age > maxAge) (strict ? fail : warn)(file, `last checked against tradeify.co ${age} days ago (${date}). Refresh it before a handoff: see docs/live-sections.md.`);
}

// 2. Which files to look at
const walk = (dir) => !fs.existsSync(dir) ? [] : fs.readdirSync(dir, { withFileTypes: true })
  .flatMap((e) => e.isDirectory() ? (e.name === 'node_modules' || e.name === 'shots' ? [] : walk(path.join(dir, e.name))) : /\.html?$/.test(e.name) ? [path.join(dir, e.name)] : []);
const files = pageArg ? [path.resolve(pageArg)] : [...walk(path.join(ROOT, 'pages')), ...walk(path.join(ROOT, 'components'))];

// Visible text only: drop scripts, styles and comments, then tags.
const visible = (html) => html
  .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
  .replace(/<!--[\s\S]*?-->/g, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;|&#160;/g, ' ')
  .replace(/\s+/g, ' ');

const HOME_PRICING = /href="(?:https?:)?\/\/(?:www\.)?tradeify\.co\/?#pricing"|href="\/#pricing"/i;

for (const abs of files) {
  const rel = path.relative(ROOT, abs).split(path.sep).join('/');
  const html = fs.readFileSync(abs, 'utf8');
  const isPage = rel.startsWith('pages/') || !!pageArg;
  const isStarter = rel.startsWith('pages/_starters/');
  const brand = (rel.match(/^(?:components|pages(?:\/_starters)?)\/(futures|perps|fx)\//) || [])[1];
  const text = visible(html);

  // 2a. Menu link. A page with its own pricing section must keep people on the page.
  const hasPricing = /\bid=["']pricing["']/i.test(html);
  if (isPage && hasPricing && HOME_PRICING.test(html)) {
    const n = (html.match(new RegExp(HOME_PRICING.source, 'gi')) || []).length;
    fail(rel, `${n} link(s) send people to the homepage pricing (tradeify.co/#pricing), but this page has its own pricing section. Use href="#pricing" so visitors and campaign tags stay on the page.`);
  }
  if (isPage && !isStarter && !hasPricing && /href=["']#pricing["']/i.test(html)) {
    fail(rel, 'links to #pricing, but the page has no element with id="pricing". Add the homepage pricing section, or link to the homepage pricing.');
  }

  // 2b. No hand-made plan buttons on pages. Pricing comes from the homepage section.
  if (isPage && /accounts\/checkout|[?&]plan_id=/i.test(html)) {
    fail(rel, 'has its own checkout or plan links. Plans change and old links break ("This plan is no longer available"). Use the homepage pricing section instead.');
  }

  // 2c. Sale prices, codes and deadlines never live in the repo.
  if (isPage) {
    // "Use code CODE" is the starters' placeholder slot: allowed. A real code is not.
    const sale = [/\b\d{1,2}\s?%\s*off\b/i, /coupon_code=/i, /\b(?:use|with|promo) code\s+(?!CODE\b)[A-Z0-9]{3,}\b/];
    const hit = sale.find((r) => r.test(text));
    const excepted = /data-live-exception=["']offer_banner:/i.test(html);
    if (hit && !excepted) fail(rel, `has a sale price or code (${hit}). The offer banner is a live section: use the homepage banner, unless Tradeify said otherwise (data-live-exception).`);
  }

  // 2d. Payout figure must match the data file (Futures only: that's the brand with a data file).
  if (brand === 'futures' || (pageArg && !brand)) {
    for (const m of text.matchAll(/\$\s?(\d{3})\s?M\+?/g)) {
      if (paidOut && m[0].replace(/\s/g, '') !== paidOut && m[0].replace(/\s/g, '') + '+' !== paidOut) {
        fail(rel, `shows "${m[0]}" but the payout figure is ${paidOut} (data/futures-numbers.json). Use data-num="paid_out".`);
      }
    }
    for (const m of text.matchAll(/\$\s?(\d{3}) million\b/gi)) {
      if (paidOutWords && m[0] !== paidOutWords) fail(rel, `shows "${m[0]}" but the payout figure is ${paidOutWords}. Use data-num="paid_out_words".`);
    }
  }

  // 2d2. Offer banner that has already ended (a stale promo left in the page).
  for (const m of html.matchAll(/data-(?:promo-expires|end)=["'](\d{4}-\d{2}-\d{2}T[\d:.]+Z?)["']/g)) {
    if (Date.parse(m[1]) < Date.now()) fail(rel, `has an offer that ended on ${m[1]}. Use the homepage banner as it is today.`);
  }

  // 2d3. Header: the homepage has no countdown version of the top bar. The old one hid the product tabs on desktop
  // and left an empty block on tablet (8 Reasons, Dec 2026).
  if (isPage && (/class=["'][^"']*\btf-rail-promo\b/.test(html) || /\bid=["']tf-cd["']/.test(html)) && !/data-live-exception=["']header:/i.test(html)) {
    warn(rel, 'uses the countdown version of the top bar (tf-rail-promo / #tf-cd). The homepage shows product tabs, offer line and code chip instead. See docs/live-sections.md (Header).');
  }

  // 2d4. Product tab labels must match the homepage (data/futures-live.json, sections.header.tabs).
  const tabs = live.sections.header?.tabs || [];
  for (const m of html.matchAll(/<a\b[^>]*href=["'][^"']*tradeifyfx\.co[^"']*["'][^>]*>([\s\S]{0,300}?)<\/a>/g)) {
    const label = m[1].replace(/<[^>]+>/g, ' ').replace(/\bNew\b/g, ' ').replace(/\s+/g, ' ').trim();
    if (label && label.length < 30 && tabs.length && !tabs.includes(label) && /^Tradeify FX$/i.test(label)) {
      fail(rel, `product tab says "${label}", the homepage says "${tabs[2] || 'Forex'}".`);
    }
  }

  // 2d5. Plan names in the copy: the old "Growth" plan is now "Growth Gauntlet".
  if (isPage && (brand === 'futures' || pageArg)) {
    const old = [...text.matchAll(/\bGrowth\b(?!\s+Gauntlet)(?!\s+(?:Sans|Display|page|journey))(?!,\s*Advanced)/g)].length;
    if (old) warn(rel, `names the old "Growth" plan ${old} time(s) in the copy. The homepage sells "Growth Gauntlet": check plan names and rules (data/futures-live.json, plans). Legal disclosures can keep their wording.`);
  }

  // 2e. Tab title almost the same as the main heading, but not quite: likely a typo (catches "8 Reason" vs "8 Reasons").
  const title = (html.match(/<title>([^<]*)<\/title>/i) || [])[1];
  const h1 = (html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i) || [])[1];
  if (isPage && !isStarter && title && h1) {
    const norm = (t) => t.replace(/<[^>]+>/g, ' ').split(/\s[·|–-]\s/)[0].replace(/\s+/g, ' ').trim().toLowerCase();
    const lev = (a, b) => { const d = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { let prev = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = t; } } return d[b.length]; };
    const dist = lev(norm(title), norm(h1));
    if (dist > 0 && dist <= 3) warn(rel, `tab title "${norm(title)}" differs from the heading "${norm(h1)}". Check for typos.`);
  }

  // 2f. Placeholder page title left in a real page.
  if (isPage && !isStarter && /<title>\s*Page title\b/i.test(html)) fail(rel, 'still has the starter\'s "Page title". Write the real title.');
}

// 3. Report
console.log(`Live sections check: ${files.length} file(s). Data checked ${live.checked}, numbers updated ${nums.updated}.`);
for (const w of warns) console.log('  WARN  ' + w);
for (const f of fails) console.log('  FAIL  ' + f);
if (!fails.length) console.log(warns.length ? 'Passed, with warnings.' : 'Passed.');
else { console.log(`${fails.length} problem(s). Fix them before the handoff.`); process.exitCode = 1; }
