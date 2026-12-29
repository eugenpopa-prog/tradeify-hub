#!/usr/bin/env node
// Tradeify hub guard for file changes (PreToolUse, Write / Edit / MultiEdit).
// Blocks: font files, embedded fonts, sale prices and codes in components and pages,
// one brand's files linking another brand's, and anything that looks like a credential.
// Exit 2 = blocked; the message goes back to Claude.
import path from 'node:path';

let input = '';
for await (const chunk of process.stdin) input += chunk;
const data = JSON.parse(input || '{}');
const ti = data.tool_input || {};
const file = ti.file_path || '';
const text = [ti.content, ti.new_string, ...(ti.edits || []).map((e) => e.new_string)].filter(Boolean).join('\n');
const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const rel = path.relative(root, path.resolve(root, file)).split(path.sep).join('/');
const block = (why) => { process.stderr.write(`Blocked by the Tradeify hub rules (${rel}): ${why}\n`); process.exit(2); };

// 1. fonts
if (/\.(woff2?|ttf|otf|eot)$/i.test(file)) block('no font files in the repo. Load fonts from Google Fonts or the brand\'s production site.');
if (/data:(font\/|application\/(x-)?font)/i.test(text) || /new FontFace\([^)]*data:/i.test(text)) block('no embedded fonts (base64 data URLs). Load fonts from Google Fonts or the brand\'s production site.');

// 2. credentials
if (/(sk-[A-Za-z0-9_-]{20,}|ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----|xox[abp]-[A-Za-z0-9-]{10,})/.test(text)) block('this looks like a credential. Never store credentials here.');

const inUi = /^(components|pages)\//.test(rel);
const isCode = /\.(html?|css|js|mjs|jsx|tsx?|json|svg)$/i.test(rel);

// 3. sale prices and codes (code in components and pages; notes may explain the rule)
if (inUi && isCode) {
  const sale = [/\b\d{1,2}\s?%\s*off\b/i, /coupon_code=/i, /\buse code\b/i, /\bwith code\b/i, /\bpromo code\b/i, /\bdiscount code\b/i];
  const hit = sale.find((r) => r.test(text));
  if (hit) block(`full prices only: no sale prices, "% off" or promo codes (matched ${hit}). Promos are added by the page that ships, not stored here.`);
}

// 4. never mix brands
const m = rel.match(/^(?:components|pages(?:\/_starters)?)\/(futures|perps|fx)\//);
if (m && isCode) {
  const own = m[1];
  const other = ['futures', 'perps', 'fx'].filter((b) => b !== own).find((b) => new RegExp(`components/${b}/`).test(text));
  if (other) block(`a ${own} file must not use ${other} files (components/${other}/). Never mix brands.`);
}
process.exit(0);
