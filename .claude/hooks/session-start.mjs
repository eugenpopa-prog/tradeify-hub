#!/usr/bin/env node
// At the start of a session: say which branch this is, and warn when it's main.
import { execSync } from 'node:child_process';
const sh = (c) => { try { return execSync(c, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { return ''; } };
const branch = sh('git rev-parse --abbrev-ref HEAD');
const dirty = sh('git status --porcelain').split('\n').filter(Boolean).length;
const lines = [`Tradeify hub. Branch: ${branch || 'unknown'}${dirty ? `, ${dirty} uncommitted change(s)` : ''}.`];
if (branch === 'main' || branch === 'master') lines.push('You are on main: create a branch (git switch -c <short-name>) before changing files. Never commit or push to main.');
lines.push('Read CLAUDE.md first. Commands: /new-page, /add-component, /check, /review, /handoff.');
process.stdout.write(lines.join('\n') + '\n');
