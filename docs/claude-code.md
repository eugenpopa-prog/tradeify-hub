# Claude Code setup

The repo's `.claude/` folder sets up Claude Code for this hub. It loads by itself when you open the repo in Claude Code. It needs Node 18 or newer.

## Commands

| Command | What it does |
|---|---|
| `/new-page <brand> <name> [brief]` | Builds a new page from the brand's starter and components, checks it, opens a pull request |
| `/add-component <brand> <name> <source>` | Adds a component with its preview, pictures, note and gallery entry |
| `/check [target]` | Runs the checks on what changed on this branch, or on a target, and reports |
| `/review <path>` | The QA reviewer checks a page or component against the rules and reports. It doesn't fix |
| `/handoff` | Writes the handoff for the branch and adds new lessons to HANDOFF.md |

## Guards (hooks)

These stop Claude before it breaks a rule. The message tells it what to do instead.

| Blocked | Why |
|---|---|
| Committing on `main`, pushing to `main`, force pushes | Work on branches with pull requests |
| Font files, or fonts embedded as base64 | No font files in the repo |
| "% off", "use code", "with code", `coupon_code=` in component and page code | Full prices only |
| A file in one brand's folder linking another brand's `components/<brand>/` | Never mix brands |
| Anything that looks like a credential (API keys, tokens, private keys) | Never store credentials |

Notes (READMEs) can mention these words to explain the rules. Only code is checked.

Also:

- When a session starts, Claude is told the branch, and warned if it's on `main`.
- After a component or page changes, Claude is reminded to run the checks.
- Merging, rebasing, `git reset --hard` and `rm -rf` always ask you first.
- Claude can't read `.env`, `.pem` or `.key` files.

## Limits

- The guards catch what Claude writes with its file tools and git commands. A file written by a shell script isn't checked. The GitHub check and review still matter.
- A full rewrite of `components/futures/pricing-v2/Tradeify-Futures-Pricing-v2.html` is blocked, because its app code still has a "with code" label. Small edits work.

Your own settings, such as extra permissions, go in `.claude/settings.local.json`. It's not committed.
