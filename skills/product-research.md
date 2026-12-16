---
name: "product-research"
used_by: "the Builder fills the research sheet. The Manager picks from it for the plan and checks every product fact in a caption or video against it. Tasks 01 (content pack) and 06 (weekly batch plan) read the sheet."
---

# Product research

For an affiliate or shop content account: keep one research sheet with the top 5 products in each category and one pick each, built only from real figures that were read on a named page, in a named window. The sheet is the only place product facts, links and prices may come from. If the sheet does not show it, it is not said.

## When to use

- Every day, for each brand of the kind "shop" in the form (an affiliate or shop content account). It is a short refresh on most days and a full re-rank once a week.
- Before the weekly batch plan picks products ([tasks/06-weekly-batch-plan.md](../tasks/06-weekly-batch-plan.md)).
- Before any product appears in a story card, video or caption: the content pack ([tasks/01-daily-content-pack.md](../tasks/01-daily-content-pack.md)) uses only what the sheet shows today.

How the daily run is set up (a Manager brief picked up by the check-in, or the CEO's own small task) is in [docs/09-business-types.md](../docs/09-business-types.md).

House rules that apply: 1 (no buying samples, no paid research tools), 2 (no contacting sellers or brands), 3 (no sign-in: shop and affiliate dashboards are signed in by the CEO), 4 (commission settings and payouts are the CEO's), 6 (truth only: real figures with their source and window, the platform's and the law's disclosure rules), 9 (no fake clicks or reviews), 12 ($0 first). Operating lessons 1 and 6 ([docs/08-operating-lessons.md](../docs/08-operating-lessons.md)).

## Steps

### 1. Set up the sheet (once, with the CEO)

1. The CEO makes an empty spreadsheet in the shared Google account and pastes its address on the brand's `research_sheet_id` line in the form. Then render again ([tasks/README.md](../tasks/README.md)).
2. The Builder adds three tabs and their header rows.

**Tab "Research"**, one row per product per check. Rows are only ever added, never edited, so the history stays.

```
Date checked,Time checked,Category,Rank,Product name (as listed),Maker or brand,Shop,Product page link,Shop link for posts,Price,Currency,Price read where,Rating,Number of ratings,Rating read where,Popularity figure,Popularity window,Popularity read where,Commission shown,Score,Pick,Why (in figures),Used in,Status,Notes
```

**Tab "Current picks"**, one row per category, always the latest:

```
Category,Pick,Product name (as listed),Price,Price read at,Shop link for posts,Why (in figures),Last used in a post,Status
```

**Tab "Categories"**: the brand's 3 to 6 categories and how each is scored. The CEO sets the categories. If none are set, the Builder proposes them from the brand's `about` and `notes` lines and asks "@ceo to confirm".

### 2. Gather candidates from public pages

Read in **new tabs**, without signing in. Close what you opened.

1. For each category, look at the shops and marketplaces the brand works with (its `notes` line or `my-business/overrides.md` names them). Use their public best-seller lists, category pages and search results.
2. Collect 8 to 15 candidates per category. Skip anything out of stock, anything with a recall or safety warning, anything that breaks the brand's style notes, and anything that is not allowed in the brand's affiliate programme.
3. If a page shows a "prove you're human" puzzle or asks for sign-in, stop on that page and note "skipped: asked for a person". Do not solve it and do not try another way in.

### 3. Read the real figures, with source and window

For each candidate, read from the product's own public page, now:

| Figure | How to write it |
| --- | --- |
| Price | The number and currency exactly as shown, with "Price read where" = the page address, and the time in "Time checked". A sale price is written with its end date if the page shows one. |
| Rating | The number shown, the number of ratings, and where it was read. |
| Popularity | Only what the page itself shows: a best-seller rank in a named category, a "bought in the past month" line, a units-sold line. Write the exact figure, the window the page names ("past month", "today") in "Popularity window", and where it was read. |
| Commission | Only if the affiliate programme's public page states it for that category. Otherwise "not shown". |

If a figure is not shown, write `not shown`. Never estimate, round up, average from memory or copy a figure from a third-party list. A blank is honest; a guess is not.

Public search-interest tools may add a figure such as "search interest rising over the last 90 days": write the tool, the window and the date read.

### 4. Score and rank the top 5

1. Use a plain, written score, the same every day, set in the "Categories" tab. A simple start the CEO can change:
   - rating, but only with at least 100 ratings (fewer ratings: rating counts half),
   - popularity figure, compared only within the same shop and the same window,
   - price in the range the brand's audience buys (the CEO sets the range),
   - in stock today, and allowed by the affiliate programme.
2. Rank the candidates by score. Keep the top 5 per category. Write them into "Research" with Rank 1 to 5 and the score.
3. Write "Why (in figures)" for each, for example (made-up figures): "4.6 from 2,300 ratings, best-seller rank 12 in Desk Organisers, $24.99, read Mar 4 9:12 AM".
4. Never rank by commission. Commission may break a tie between two equal products, and the note says so.

### 5. Make one pick per category

1. The pick is normally Rank 1. Pick another of the top 5 only for a reason written in figures or facts: Rank 1 was used in a post in the last 14 days, or its price jumped today, or it does not fit next week's plan.
2. Mark it "yes" in the Pick column and copy it into "Current picks".
3. The Manager may change a pick, with a written reason in the Sync Doc. The plan uses the current pick of each category first.

### 6. The shop link for posts

1. The link used in posts is the affiliate link from the programme's own link tool, in the brand's Chrome profile where the CEO has signed in, or a link the CEO pastes in. If the profile is signed out, stop and write "@ceo: sign in to the affiliate programme in the brand's profile; links for <products> wait". Do not sign in.
2. Copy the link exactly. Never build, shorten or guess an affiliate link by hand.
3. Open it once to check it lands on the right product. Do not click it again and again, and never buy through it: that would be a false click or a false sale.
4. If there is no shop link for a product, write "no link yet". The post then names no link.

### 7. The daily refresh and the weekly re-rank

- **Daily (short):** re-read price, stock and rating for each current pick and each product in this week's plan. Add one row per product to "Research" with today's date. Update "Current picks". If a price changed, a product went out of stock or was recalled: mark it in Status and tell the Manager.
- **Weekly (full), the day before the weekly plan:** steps 2 to 5 for every category.

### 8. Rules for using the sheet in content

- A product, a price, a figure or a link is used in a caption, a card or a video **only as the sheet shows it today**.
- A price older than 24 hours is not used. Re-read it or leave it out. Most posts work without a price.
- Ratings are said as figures with their place: "4.6 stars from 2,300 ratings on <shop>, Mar 4". Never "best", "#1" or "everyone loves it" unless a figure proves exactly that.
- Review text is never copied into content as a quote or testimonial.
- Every post with an affiliate link carries the disclosure the platform and the law require: the platform's own paid-partnership or commission label where it has one, and a plain line such as "I earn a commission if you buy through my link". In the United States the FTC expects a clear disclosure; other countries have their own rules. The CEO decides the exact wording once; it is then used word for word.
- AI-made product videos follow [skills/ai-video-prompts.md](ai-video-prompts.md): the product as it really is, no features it does not have, no on-screen words drawn by the video model, the AI label on.

### 9. Write in the Sync Doc

An example with made-up figures:

```
BUILDER — Mar 4, 9:40 AM PT (update): Brand B research: daily refresh done for 3 picks and 4 planned products, read 9:05 to 9:35 AM. Cable tray price changed $24.99 to $27.99 (shop page, 9:12 AM): Friday's caption has no price, nothing to change. Monitor arm out of stock: replaced as Monitor stands pick by Rank 2, reason in the sheet. Sheet: Research, rows of Mar 4. No reply needed. $0 spent.
```

If something needs the CEO (a sign-in for links, a category list to confirm, a product the brand should not show), end with that item and `@ceo`.

## Checks

- [ ] Every figure in the sheet has a "read where" address and a date and time.
- [ ] Every popularity figure has the window the page named.
- [ ] Every cell without a real figure says `not shown`. No estimates, no figures from memory, no figures from third-party lists.
- [ ] Each category has exactly 5 ranked rows today and exactly one pick, with "Why (in figures)".
- [ ] No ranking by commission.
- [ ] Every shop link was copied from the programme's own tool or from the CEO, opened once, and lands on the right product.
- [ ] Nothing was bought, no sample ordered, no seller or brand contacted, no account signed in.
- [ ] Content made today uses only products, prices and links the sheet shows today, with the disclosure.
- [ ] Rows in "Research" were added, never edited or deleted.

## Never

- Never invent a number, a price, a rating, a link or a product feature. If the sheet does not show it, it is not said anywhere.
- Never build, guess or shorten an affiliate link by hand. Never click your own affiliate links more than the one check, and never buy through them.
- Never buy a product, order a sample or pay for a research tool without the CEO's yes and amount (house rule 1).
- Never sign in to a shop, a marketplace or an affiliate programme, and never solve a puzzle (house rule 3).
- Never contact a seller, a maker or a brand for samples or deals (house rule 2).
- Never copy reviews, product photos or descriptions into content as your own. Show the product with the brand's own footage, or with an AI-made video that shows it truly and carries the AI label.
- Never leave out the affiliate disclosure.
- Never change commission, payout or programme settings (house rule 4).

## Cost

$0: public shop pages, free public tools and the time of one AI run. Product samples, paid research tools and paid product videos are each asked for once in the week's SPEND REQUEST, with amounts ([skills/money-discipline.md](money-discipline.md)).
