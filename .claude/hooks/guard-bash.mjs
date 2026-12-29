#!/usr/bin/env node
// Tradeify hub guard for shell commands (PreToolUse, Bash).
// Blocks: committing on main, pushing to main, force pushes, and adding font files with git.
// Exit 2 = blocked; the message goes back to Claude.
import { execSync } from 'node:child_process';

let input = '';
for await (const chunk of process.stdin) input += chunk;
const cmd = (JSON.parse(input || '{}').tool_input?.command || '').trim();
if (!cmd) process.exit(0);

const branch = (() => {
  try { return execSync('git rev-parse --abbrev-ref HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { return ''; }
})();
const onMain = branch === 'main' || branch === 'master';
const block = (why) => { process.stderr.write(`Blocked by the Tradeify hub rules: ${why}\n`); process.exit(2); };

// split on && ; || | so each part is checked
for (const part of cmd.split(/&&|\|\||;|\|/).map((s) => s.trim())) {
  if (/^git\s+commit\b/.test(part) && onMain) block('never commit on main. Create a branch first: git switch -c <short-name>.');
  if (/^git\s+push\b/.test(part)) {
    if (/\s(--force|-f)(\s|$)|--force-with-lease|\s\+\S/.test(part)) block('no force pushes.');
    if (/\s(origin\s+)?(HEAD:)?(refs\/heads\/)?(main|master)(\s|$)/.test(part) || /:\s*(main|master)\b/.test(part)) block('never push to main. Push your branch and open a pull request.');
    const args = part.replace(/^git\s+push/, '').split(/\s+/).filter((t) => t && !t.startsWith('-'));
    if (onMain && args.length < 2) block('you are on main: this would push main. Create a branch, then push it.');
  }
  if (/^git\s+add\b/.test(part) && /\.(woff2?|ttf|otf|eot)(\s|$)/i.test(part)) block('no font files in the repo.');
}
process.exit(0);
