// Fill real figures into components and pages from data/<brand>-numbers.json.
// Any element with data-num="key" gets its text set to the value; null values are left as they are (X placeholder).
// Usage: node tools/numbers/apply.mjs [--check]   (--check only reports what would change)
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const check = process.argv.includes('--check');
const brands = fs.readdirSync(path.join(root, 'data')).filter((f) => /-numbers\.json$/.test(f));
let changed = 0, missing = new Set(), files = 0;
for (const f of brands) {
  const data = JSON.parse(fs.readFileSync(path.join(root, 'data', f), 'utf8'));
  const vals = data.values;
  const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(dir, e.name)) : /\.html$/.test(e.name) ? [path.join(dir, e.name)] : []);
  const targets = [path.join(root, 'components', data.brand), ...fs.existsSync(path.join(root, 'pages', data.brand)) ? [path.join(root, 'pages', data.brand)] : []].flatMap(walk);
  for (const file of targets) {
    const src = fs.readFileSync(file, 'utf8');
    const out = src.replace(/(<([a-z0-9]+)\b[^>]*\bdata-num="([\w-]+)"[^>]*>)([^<]*)(<\/\2>)/g, (m, open, tag, key, text, close) => {
      if (!(key in vals)) { missing.add(key); return m; }
      const v = vals[key].value;
      if (v == null || v === text) return m;
      changed++; return open + v + close;
    });
    if (out !== src) { files++; if (!check) fs.writeFileSync(file, out); }
  }
}
console.log(`${check ? 'Would change' : 'Changed'} ${changed} numbers in ${files} files.`);
if (missing.size) { console.log('Keys not in the data file: ' + [...missing].join(', ')); process.exitCode = 1; }
