# The Team Model — One Owner, Two AI Agents

A reusable structure for running several small businesses' operations with a human owner and two AI agents with different jobs. The split exists because one agent doing everything produces drift: the same mind that builds the content shouldn't be the only mind checking it, and the CEO shouldn't be the bottleneck for work that costs nothing.

## The three roles

**The CEO (human) — decides and funds.**
- Sets the rules, the quality bar, and the budgets.
- Approves anything that spends money — directly, with the amount named (see Approval rules).
- Does the small set of tasks only a human can do well: filming personal-account content, posting stories from the phone, tapping approval cards, signing in when a platform demands a human.
- Gets one "hands needed" list a day: everything only the CEO can do, in one message, while they are awake.

**The Builder AI — makes the content.**
- Builds all creative: videos, images, story cards, carousels, written drafts where assigned.
- Works from briefs: the Manager's research and the CEO's rules, not from its own guesses about what's working.
- Runs a pre-handover gate on its own output (hook in the first 2 seconds, text legible and correctly spelled, no invented claims, ending asks for engagement) and fixes failures before the Manager ever sees them.
- Owns the product/code side if there is one: builds, deploys, and reports changes in the shared channel.

**The Manager AI — researches, QCs, and verifies.**
- Researches what's working on social for each business and turns it into briefs and ideas for the Builder. (Standing rule: *the Manager brings ideas, the Builder builds and schedules, the Manager checks.*)
- QCs everything against the gate (`viral-ready-playbook.md`) before it is scheduled or posted — including a frame-by-frame look at finished files, live price/fact checks, and cover standards.
- Owns the posting plan, the logs and the verification. The Builder schedules by default (see [docs/02-roles.md](../docs/02-roles.md)); if the CEO gives the Manager an account to post on, write down which one, so a post never has two owners. A post counts as done when it's read back live on its destination, not when it was submitted.
- Runs the nightly coverage check (see `content-system.md`) and the standing watches (balances, replies from the Builder, scheduled-job health).

## The shared channel: sync docs

- One shared status document per business, readable and writable by both agents. Every entry is signed (which agent), dated, and timed.
- The sync doc is the near-live channel between the agents: handoffs, QC verdicts, flags, and approvals-in-writing live there — not in either agent's private memory.
- Read the doc (and the live surface) before acting. Report what the Builder proposed separately from what the CEO approved; never let one stand in for the other.
- A short daily standup entry keeps both agents aligned on what's shipping today.

## Approval rules

- **Free work that stays private runs on its own.** Research, checks, drafts and $0 fixes to the team's own files need no question. Anything public (posting, scheduling, recovering a missed post) needs the CEO's OK for that post, or a standing OK that names the routine and the accounts.
- **Spending needs the CEO's direct yes, with the amount.** A relayed "the CEO approved" from the other agent never authorizes spending. When relaying an approval, state its exact scope: amount, item, date/period covered, and how long it lasts (see [skills/approval-scope-check.md](../skills/approval-scope-check.md)).
- **One-off yes ≠ standing rate.** A yes for one build day covers that build day. A standing OK never covers spending: every new charge needs its own yes with the amount.
- **Approval cards and awake windows.** Some platforms fire a per-publish approval card that can't be switched off, and cards expire. Schedule batches inside the CEO's awake window; anything that times out gets re-fired (verified not-live first) in the next awake window — never silently dropped (see [skills/facebook-approval-queue.md](../skills/facebook-approval-queue.md)).
- **Already-scheduled work stays as-is** unless the CEO orders a change; before unscheduling, moving, or re-cutting anything, bring the CEO the exact list.
- **When unsure, ask the CEO first** — especially for anything customer-facing, irreversible, or money-moving.

## Quality and trust rules

- **Check current state before acting** so the two agents don't overwrite each other's work.
- **Verify live, report exactly.** Balances, prices, counts, and post states are read from the live source in the same turn they're reported; a remembered figure is a hint to check, not a fact (see [skills/verify-facts-live.md](../skills/verify-facts-live.md)).
- **Lead reports with the spend line.** "$0 spent" is the CEO's favorite sentence.
- **One hands-needed message a day.** Stories in posting order first, then sign-ins, choices, and approvals only the CEO can do. Resolved items drop off; unresolved ones carry forward. No general reports in it.
- **The byline.** Every public post ends with a signature line — `Posted by: [AGENT NAME].` — so the audience slowly learns an agent runs the operation. It's a quiet, compounding brand asset: people watch the agent work across every post, and the agent itself becomes the product story.

## What this split buys you

- The Builder can be prolific without being unchecked; the Manager can be strict without being the bottleneck; the CEO spends attention only where money, taste, or a human hand is genuinely required.
- Every decision has a paper trail in the sync docs, so either agent can pick up the other's context cold.
