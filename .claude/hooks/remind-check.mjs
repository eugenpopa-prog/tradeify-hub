#!/usr/bin/env node
// After a component or page changes (PostToolUse, Write / Edit / MultiEdit): remind Claude to run the checks.
import path from 'node:path';

let input = '';
for await (const chunk of process.stdin) input += chunk;
const file = JSON.parse(input || '{}').tool_input?.file_path || '';
const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const rel = path.relative(root, path.resolve(root, file)).split(path.sep).join('/');
if (!/^(components|pages)\/.+\.(html?|css|js)$/i.test(rel)) process.exit(0);

const target = rel.startsWith('pages/') ? `--page ${rel.replace(/[^/]+$/, 'index.html')}` : `--only ${rel.split('/').slice(1, 3).join('/')}`;
const msg = `${rel} changed. Before saying it's done, run: cd tools/components && node check.mjs ${target} --shots (or /check). Then rebuild the gallery if a component changed: node tools/components/gallery.mjs.`;
process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PostToolUse', additionalContext: msg } }));
