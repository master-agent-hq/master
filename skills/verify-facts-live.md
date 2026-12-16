---
name: "verify-facts-live"
used_by: "both AIs, before any number is reported"
---

# Verify facts live

Read a balance, a price or a count from its live source in the same turn you report it.

## When to use

- Before reporting any balance, price, count or post state.

House rules that apply: 6 (truth only), 1 (spending).

## Steps

### Check the live source first

- Read a balance, price, cost, follower count, subscriber count, or site status from the live source in the same turn you report it.
- Treat a remembered figure as a hint to check, not as a fact to report.
- Distinguish an app price from an API price before you quote a per-second or per-generation price, and name the resolution, the duration, and the price source you checked.
- Read a subscriber or follower count from the profile or channel page, and do not read it from a notification count.
- Open a link yourself before you send it, and report only the options the destination actually offers.
- Recompute money arithmetic from the stated price and the stated cost before you report a profit or a loss.
- Check the live site and its uptime record before you call the site clean, and name the time window you checked.
- Use the provider estimate or the real recorded cost for a generation, and do not trust one cost field when it has under-read the real cost before.
- Do not report a balance, credit amount, price or cost from logs, an estimate, a cached dashboard figure or a provider record when the live check failed or was rate limited.
- Price any decision from zero when the live source is unavailable, until a live check or a confirmed top-up settles the figure.

### Re-check after an action

- Reload the page after a post or a schedule action, and report only what the reload shows.
- Report a draft, a scheduled post, and a live post as different states.
- Say plainly when an action did not stick on reload, and tell the CEO when it keeps rolling back.

### Hedge and correct plainly

- Say unverified and name the source still needed when the live source is unavailable, and do not state the figure as settled.
- Concede plainly and fix the record in the same turn when live evidence or the CEO shows a stated fact was wrong.

### Better ways

- Ask the CEO for a live screenshot or a live admin reading when a live source is blocked by a login code or a verification puzzle.
- Batch checked balance news into one decision message instead of one alert per account.

### Last step

- Write one entry in the brand's Sync Doc: what was checked, what was found, what is still open. End it with what was spent.

## Checks

- [ ] Each number has its source and the time it was read.

## Never

- Never report a remembered number as today's.

## Cost

$0.
