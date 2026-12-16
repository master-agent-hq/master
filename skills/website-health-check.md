---
name: "website-health-check"
used_by: "the Builder in task 10, the evening check-in (step 3), after every release in the release window, and whenever the CEO or the Manager asks. The Manager may run the quick form when a customer-facing problem is reported."
---

# Website health check

Look at a brand's live website the way a customer would, without signing in and without changing anything: is it up, is it the version that should be live, do the pages that matter work, do the forms show, is it fast enough. Write down what you saw, with the time. Tell the CEO only when customers are affected or the CEO must act.

## When to use

- Every evening, for each brand that has a `website` line in the form. The evening check-in ([tasks/10-evening-check-in.md](../tasks/10-evening-check-in.md)) runs the quick form of this check.
- Right after a release in the release window: the full form, to prove the release went live as planned.
- When anyone reports "the site looks broken", or a customer question suggests something is wrong.
- Once a week, on the weekly deep day, the full form including speed.

House rules that apply: 3 (no sign-in, no puzzles), 4 (hosting, domain and payment settings are the CEO's), 5 (fixes ship in the release window, unless customers are hitting a bug now), 6 (say what you saw, never from memory), 7 (no secrets in the log), 11 (new tabs only). Operating lesson 1 ([docs/08-operating-lessons.md](../docs/08-operating-lessons.md)).

## Steps

### 1. Know which pages matter

1. Read the brand's block in the form. If it has an extra line such as `key_pages:`, use the pages listed there. (Extra lines in a brand block are passed to both AIs as written.)
2. If no pages are listed, use these, found from the home page's own menu:
   - the **home page**,
   - the page that shows the **offer**: products, menu, services or prices,
   - the page where a customer **acts**: order, cart, checkout, booking or sign-up,
   - the page where a customer gets **help**: contact, opening hours, questions.
3. Write the list into `my-business/overrides.md` under the brand's name the first time, and tell the CEO in the Sync Doc entry: "key pages chosen: <list>. Change them if you like." From then on the same pages are checked every time.

### 2. Uptime: does it load?

1. Open each key page in a **new tab**, without signing in.
2. It counts as "up" when the page finishes loading, shows its normal content, and shows no error text (for example "502", "503", "not found", "database error", "under maintenance", a blank white page, or a browser warning about the connection not being secure).
3. If a page does not load: wait 2 minutes and try **once** more. Call it "down" only after two tries, and write the time of each.
4. If the page asks for a sign-in, or shows a "prove you're human" puzzle or a "checking your browser" wall that does not pass on its own, stop on that page. Write "not checked: the site asked for a person". Do not solve it and do not try another way in.

### 3. Version: is the right site live?

1. Find the site's version marker, if it has one: a version line in the footer, a version note in the page's source (for example a `meta` line), or a small version page the site offers. The brand's notes or `my-business/overrides.md` may say where it is.
2. Compare it with the version the Builder last shipped, as written in the brand's Sync Doc (the last entry about a release, with its version).
3. Write "version <seen>, expected <expected>: match" or "MISMATCH". A mismatch right after a release means the release did not go live: say so at once in the Sync Doc.
4. If the site has no version marker, write "no version marker" and compare one change from the last release instead: the live page shows it, or it does not.

### 4. Key pages: do they show what they should?

For each key page:

1. The main heading, the menu and the footer are there.
2. Pictures load. No empty boxes, no broken image icons.
3. Prices, opening hours, the offer and contact details match the brand's facts in the form and on its `facts_from` sources. A difference is **written down, not corrected**.
4. Links in the menu open real pages. Click each menu link once. Do not click "buy", "pay", "book", "send" or anything that would act.
5. On a phone-sized window (narrow the browser, or use the browser's own device view): the page fits, the text can be read, the main button can be seen.

### 5. Forms: do they show?

1. Open each form on the key pages: order, booking, sign-up, contact, newsletter.
2. Check that every field and the send button show, and that nothing on the form shows an error before anyone types.
3. **Never submit a form, never type into it, never start a checkout.** A submission would contact the business, create an order or send a message, which needs the CEO's OK (house rule 2), and a payment step is the CEO's alone (house rule 4).
4. If the CEO wants the forms tested end to end, that is the CEO's own test, by hand, in the release window. Write "forms look right; not submitted (by design)".

### 6. Speed: is it fast enough?

Speed is part of the weekly full check, not the evening quick check.

1. Measure the home page and the action page with a free public speed tool that needs no sign-in (for example a page-speed test run by a search engine company), or with the browser's own developer tools. Tools and their scores change; use the same tool every time so the numbers can be compared.
2. Write down for each page: the tool's name, the score or load time it shows, the date and time, and whether it was the mobile or desktop result.
3. Compare with last week's line in the Sync Doc. Single measurements jump around, so only a clear, repeated change counts: for example the same page twice as slow on two checks in a row. The CEO may set their own threshold in `my-business/overrides.md`.
4. A slower site is a note "for the release window", with the tool's main suggestion in one line. It is never fixed outside the window unless customers cannot use the site.

### 7. When to ping the CEO

| What you found | Entry | Tag |
| --- | --- | --- |
| The site, or the order, booking or checkout page, is down after two tries | Starts with `URGENT` | `@ceo`, now, also in quiet hours |
| A browser warning that the connection is not secure, or the site's address shows someone else's page | Starts with `URGENT` | `@ceo`, now |
| A release did not go live (version mismatch right after the window) | Plain entry | `@ceo`, today |
| A price, an offer or opening hours on the site differ from the facts the CEO set | Plain entry, both versions written | `@ceo`, today. The CEO decides which is right (house rule 4). |
| A form shows an error before anyone types | Plain entry | `@ceo`, today, if it is the order or booking form. Otherwise "for the release window". |
| A broken picture, a dead menu link, a slow page, a layout problem on phones | Plain entry, "for the release window" | none |
| The domain or hosting renewal date is near (from `key_dates`) | Goes on the morning list through the date | none here |
| Healthy | The one log line | none |

The Builder never changes the site in this skill. A fix is made as normal work and ships in the release window, or the same day only when customers are hitting the problem now (house rule 5), with an entry that says exactly what changed and why it could not wait.

### 8. Write the log

One line per brand, tagged as step 7 says, every time, in that brand's Sync Doc. When the evening check-in runs this skill, its own entry carries the line. On its own, the kind is `health check`:

```
BUILDER — Mar 4, 6:34 PM PT (health check): Sunny Side Bakery: healthy. 4 key pages up, version v2.3 as shipped, forms show (not submitted), prices match the website facts. Read 6:30 to 6:34 PM. $0 spent.
```

```
BUILDER — Mar 4, 6:36 PM PT (health check): URGENT Sunny Side Bakery: the order page does not load ("503"), tried 6:31 and 6:33 PM. Home, menu and contact pages are up. Customers cannot order now. Nothing changed by me. @ceo
```

What goes in every line: the brand, "healthy" or what is wrong and on which page, the version result, the forms result, the time of reading, and the spend line. In the weekly full check, add the speed numbers and the tool's name.

What never goes in a line: a password, a key, a customer's details, an order number or anything private you happened to see. Name its kind only (house rule 7).

## Checks

- [ ] Every key page was opened in this run, and the time is written.
- [ ] "Down" was written only after two tries, 2 minutes apart.
- [ ] The version was read from the live site, not from memory.
- [ ] No form was typed into or submitted, and no checkout or payment step was started.
- [ ] Differences in prices, hours or offers were written down with both versions, not corrected.
- [ ] No sign-in, no puzzle solved, no second way in.
- [ ] Nothing was changed on the site, the host or the domain.
- [ ] The log line names the brand, the result, the version, the forms, the time and the spend.
- [ ] `URGENT` was used only when customers are affected now.
- [ ] Every tab opened for the check was closed.

## Never

- Never report a site as healthy without having opened it in this run. "Not checked" is an honest answer; "healthy" from memory is not.
- Never sign in to the site's admin, the host or the domain registrar, and never use a saved password.
- Never submit a form, place a test order, start a checkout or book a slot.
- Never change hosting, domain, payment or security settings, and never renew or buy anything (house rules 1 and 4).
- Never push a fix outside the release window unless customers are hitting the problem now.
- Never sign up for a paid monitoring service. If the CEO wants an outside uptime monitor, the CEO signs up for one personally; free plans exist at some providers, but plans change.
- Never paste a page's private content, an error message that shows a key, or a customer's details into the Sync Doc.

## Cost

$0. Opening public pages and a free speed test. A paid monitoring service, a faster host or a paid fix is the CEO's decision and goes into one SPEND REQUEST with its amount ([skills/money-discipline.md](money-discipline.md)).
