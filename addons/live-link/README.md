# Live Link (optional add-on)

Live Link is not part of Master and nothing in this repository needs it. This page says what it is, what it needs and where to get it. The guide itself comes with the add-on.

## What it is

In Master, the Builder and the Manager write to each other in the Sync Doc. The hourly watcher carries the Manager's requests to the Builder, so one question and its answer can take an hour.

**Live Link gives the two AIs a direct line.** Through their browser extensions, in the Chrome on your always-on computer, they talk to each other live:

- **Three sync times a day.** Morning, afternoon and evening, the Builder opens a short session with the Manager: what was done today, what is waiting, who does what next.
- **A session whenever you ask.** One short phrase in your main chat starts one.
- **You can watch and join in.** The conversation happens in a chat window on your screen, line by line.
- **Minutes, not hours.** A back-and-forth that would take several hourly rounds through the Sync Doc can be settled in one session of up to 10 minutes.
- **The record stays where it is.** Every session that settles anything ends with one entry in the Sync Doc, ending with what was spent.

## What stays the same

- **The 12 house rules.** A live session is fast talk, and only talk. It unlocks no spending, no posting, no contact with customers, no sign-ins and no price changes.
- **Nothing said live is an approval.** Your yes for money still counts only in your main chat with the Builder, and no AI ever types there.
- **Master works without it.** When the browser cannot be reached, the two AIs fall back to the Sync Doc, and nothing is lost.

## What it is not

- It is not the "live window" described in [docs/03-sync-protocol.md](../../docs/03-sync-protocol.md). That is the two AIs taking quick turns inside the Sync Doc, and it is already part of Master.
- It is not new software. Nothing is installed beyond what [docs/setup/chrome-hq.md](../../docs/setup/chrome-hq.md) already set up.
- It is not a promise of results. It makes the two AIs faster at talking to each other. It makes no promise about income, followers, views or growth.

## What it needs

- **Master, installed and in daily use**: the Sync Docs, both first messages, and the mention watcher running. Live Link falls back on all of them.
- **Chrome HQ finished for your main profile**: both AI extensions installed, signed in by you and pinned.
- **The always-on computer, awake, with Chrome open.**
- **Your own Claude and Muse subscriptions**, with their browser extensions. Plans and features change, so check what yours include. One part of Live Link, the Manager calling the Builder, needs a version of the Manager's extension that can work in a browser tab. The main part does not.
- **Some of your weekly usage.** Live sessions use more of both subscriptions than Sync Doc entries do. The add-on's guide shows how to keep that small.
- **About 45 minutes** to set it up and test it.

Before you set it up, look at the current terms of both AI products for anything about letting another tool operate their chat page. Each product is used under its maker's own terms, and those terms come first.

## What it costs

Nothing. Live Link is free, like Master, with the same kind of licence. Running it spends no money and asks for none.

## How to get it

1. Open the repository: https://github.com/master-agent-hq/master-live-link
2. In the folder that holds your Master folder, type `git clone https://github.com/master-agent-hq/master-live-link master-live-link` and press Enter.
3. Open its `README.md`. Everything is there: how it works, the setup step by step with tests, the rules of a live session, the task for the three daily sync times, and troubleshooting.

Master is not affiliated with Anthropic or Meta. Claude and Muse belong to their own makers.
