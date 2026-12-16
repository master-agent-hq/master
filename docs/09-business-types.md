# The four business types

Master runs any number of businesses for one CEO. Each business, or each account, is one **brand** in your form, and each brand has a `type`. The type tells the two AIs what kind of work the brand needs, which rules weigh most, and which skills to follow.

This page shows, for each of the four types:

1. what it is,
2. which tasks it uses,
3. which skills it uses,
4. the automation level to start at,
5. a starter week, day by day.

The last part shows how to run several types at once, and how to set up the few daily jobs that have no task of their own.

All names on this page are made up. The times are examples; yours come from your form.

## Contents

1. [The four types at a glance](#the-four-types-at-a-glance)
2. [The automation levels, and where to start](#the-automation-levels-and-where-to-start)
3. [Type 1. A website or product business](#type-1-a-website-or-product-business)
4. [Type 2. An affiliate or shop content account](#type-2-an-affiliate-or-shop-content-account)
5. [Type 3. A local-content app or account](#type-3-a-local-content-app-or-account)
6. [Type 4. A personal account](#type-4-a-personal-account)
7. [Daily jobs that have no task of their own](#daily-jobs-that-have-no-task-of-their-own)
8. [Running several types at once](#running-several-types-at-once)

## The four types at a glance

| Type word in the form | What it is | A made-up example | The work it needs most |
| --- | --- | --- | --- |
| `website` | A business that sells through its own website or offers an online product | A bakery that takes orders on its site; an online booking tool for small shops | A healthy site, changes in one weekly release window, a daily blog post, story cards and short videos |
| `shop` | A content account that shows products and earns through shop or affiliate links | A "useful desk gadgets" account | Daily product research into a sheet, a few product videos a week, story cards, only links and prices the sheet shows |
| `local` | An app or account about real places in one area | A "this town, A vs B" account | Several short videos a day from checked facts, licensed photos with credit, end-card stills as stories |
| `personal` | The CEO's own personal account | "My own account" | The AIs make the video and the caption. The CEO posts. Always `automation: never`. |

If a business fits two types, pick the one whose work matters most, and write the rest in the brand's `notes` line. For example, a shop that also sells through its own website is a `website` brand whose notes say "also daily product research into the sheet".

## The automation levels, and where to start

Every brand has one of three levels in the form (`automation`). Each account inside a brand may be held one step more careful, never less.

| Level | What the AIs may do | Who posts |
| --- | --- | --- |
| `prepare` | Make the files, captions and plans. The Builder may read the account's numbers for the scoreboard. | You post and schedule everything. |
| `schedule` | Everything in `prepare`, and the Builder schedules feed posts, but only after your standing OK in your own words. | The Builder schedules feed posts. You post stories. |
| `never` | Make the files and captions only. No AI opens, reads, posts to or schedules on the accounts. | You, always. |

**Start every new brand at `prepare`,** except a personal account, which is `never` for good. The example form starts every brand at `prepare` too (its personal account at `never`): nothing is on `schedule` until you raise a brand yourself. Raise a brand to `schedule` only after:

1. the feed post scheduler's dry run went well for it ([tasks/02-feed-post-scheduler.md](../tasks/02-feed-post-scheduler.md)),
2. two or three days on `prepare` passed with every piece "Ready" on time and nothing sent back,
3. you wrote a standing OK for it in your own words, naming the brand, the accounts and the times,
4. you rendered the prompts again and the Builder refreshed the tasks ([tasks/README.md](../tasks/README.md)).

Raise one brand at a time.

## Type 1. A website or product business

**What it is.** A business that sells through its own website: a shop, a bakery taking orders, a booking tool, an online service. The website is where the money is made, so its health comes first, and changes to it go out together once a week.

### Tasks it uses

| Task | Used? | What it does for this type |
| --- | --- | --- |
| [01 Daily content pack](../tasks/01-daily-content-pack.md) | Yes | Story cards made from what the live website says today |
| [02 Feed post scheduler](../tasks/02-feed-post-scheduler.md) | Yes, once on `schedule` | Schedules the day's short videos |
| [03 Mention watcher](../tasks/03-mention-watcher.md) | Yes | Answers the Manager's requests, passes yours on |
| [04 Manager check-in](../tasks/04-manager-check-in.md) | Yes | Makes the pieces the Manager briefs, including the blog post |
| [05 Nightly scoreboard](../tasks/05-nightly-scoreboard.md) | Yes | Reads each account's numbers |
| [06 Weekly batch plan](../tasks/06-weekly-batch-plan.md) | Yes | Plans feed, stories and one "blog" row a day |
| [07 Weekly growth report](../tasks/07-weekly-growth-report.md) | Yes | Week against week |
| [08 Daily CEO to-do](../tasks/08-ceo-daily-todo.md) | Yes | Your one list |
| [09 Weekly catch-up](../tasks/09-weekly-catch-up.md) | Yes | Runs what usage limits skipped |
| [10 Evening check-in](../tasks/10-evening-check-in.md) | Yes, and it matters most here | The daily website health check, balances, the readiness note before the release window |
| [11 Daily tune-up](../tasks/11-daily-tune-up.md) | Yes | Fixes what keeps going wrong |
| [12 Daily update check](../tasks/12-daily-update-check.md) | Yes | New versions of Master |
| [13 Share lessons](../tasks/13-share-lessons.md) | Only if you opt in | General lessons, after your OK |

**Form lines that matter:** `website`, `release_window`, `money_reserves` (hosting and any paid tools), `key_dates` (domain and hosting renewals), and the brand's `notes` (for example "a daily blog post and a daily health check"). You may add a `key_pages:` line to the brand's block to name the pages the health check opens.

### Skills it uses

- [website-health-check](../skills/website-health-check.md): every evening, and in full after each release.
- [daily-blog-post](../skills/daily-blog-post.md): one useful post a day.
- [story-cards](../skills/story-cards.md), [video-qc](../skills/video-qc.md), [privacy-audit](../skills/privacy-audit.md), [audio-leveling](../skills/audio-leveling.md): every card and video.
- [feed-posting](../skills/feed-posting.md): once the brand is on `schedule`.
- [weekly-trend-study](../skills/weekly-trend-study.md) and [competitor-study](../skills/competitor-study.md): for the plan.
- [money-discipline](../skills/money-discipline.md): hosting, tools and any paid footage.
- [ai-video-prompts](../skills/ai-video-prompts.md) and [handoff-files](../skills/handoff-files.md): when videos are made with AI or passed between the two AIs.

**Start at:** `prepare`. Raise to `schedule` in week 2.

### Starter week

| Day | What turns on or happens | What you do |
| --- | --- | --- |
| 1 | Tasks 03 and 08 on. The Builder reads the live site and lists the key pages for the health check. The Manager writes the brand's first notes in its Sync Doc. | Check the list of key pages. Write the release window in the form if you have not. About 10 minutes. |
| 2 | Tasks 05, 04 and 12 on. The Builder runs the full health check once by hand ("Run the website health check for <brand> now") and logs it. | Read the health line. If it names something broken, decide whether it waits for the release window. |
| 3 | Tasks 01 and 10 on. The first story cards, made from the live site. The first evening health check. | Post the first stories from your phone. |
| 4 | Task 06 run once by hand. The plan has feed rows, stories and one "blog" row a day. The first blog post is drafted and checked, not published. | Approve the plan, or say what to change. Read the first blog draft. If you want daily posts published for you, write a standing OK that names it. |
| 5 | Tasks 07, 09 and 11 on. The second blog post. Small site fixes found this week are noted "for the release window". | Nothing unless the list asks |
| 6 | Dry run of task 02 for this brand. The Builder lists what it would schedule. | Read the dry run. If it is right, write your standing OK in your own words. |
| 7 | The release window, if it falls this week: a readiness note (READY or NOT READY), then the week's site changes ship, then a full health check. | Answer the readiness note only if it asks. Raise the brand to `schedule` when you are happy. |

## Type 2. An affiliate or shop content account

**What it is.** A content account that shows products in real life and earns a commission when someone buys through its links. Its trust rests on one thing: every product, link and price is real and current. So everything comes from one research sheet.

### Tasks it uses

| Task | Used? | What it does for this type |
| --- | --- | --- |
| 01 Daily content pack | Yes | Story cards from products the sheet shows today, none used in the last 7 packs |
| 02 Feed post scheduler | Yes, once on `schedule` | Schedules the product videos |
| 03 Mention watcher | Yes | Requests and answers |
| 04 Manager check-in | Yes | The daily research refresh and the product videos the Manager briefs |
| 05 Nightly scoreboard | Yes | Numbers per account |
| 06 Weekly batch plan | Yes | Picks products from the sheet, top pick first; writes video prompts and spoken lines, generates nothing |
| 07 Weekly growth report | Yes | Week against week |
| 08 Daily CEO to-do | Yes | Your one list, including sign-ins to the affiliate programme |
| 09 Weekly catch-up | Yes | |
| 10 Evening check-in | Yes | Balances of any paid video tool; no website check unless the brand has a site |
| 11 Daily tune-up | Yes | |
| 12 Daily update check | Yes | |
| 13 Share lessons | Only if you opt in | |

**Form lines that matter:** `research_sheet_id` (the sheet's address), `facts_from` ("the product research sheet only"), `notes` (categories, shops and programmes the brand works with, how many videos a week), `money_reserves` (AI video credits, if used).

### Skills it uses

- [product-research](../skills/product-research.md): the sheet, every day; the full re-rank weekly.
- [ai-video-prompts](../skills/ai-video-prompts.md): for AI-made product videos with the branded intro.
- [money-discipline](../skills/money-discipline.md): paid video credits, one careful try each.
- [story-cards](../skills/story-cards.md), [video-qc](../skills/video-qc.md), [privacy-audit](../skills/privacy-audit.md), [audio-leveling](../skills/audio-leveling.md).
- [feed-posting](../skills/feed-posting.md): once on `schedule`; the affiliate disclosure goes on every post with a link.
- [weekly-trend-study](../skills/weekly-trend-study.md) and [competitor-study](../skills/competitor-study.md).
- [handoff-files](../skills/handoff-files.md).

**Start at:** `prepare`. Raise to `schedule` in week 2 or 3, once a full week of captions matched the sheet with nothing sent back.

### Starter week

| Day | What turns on or happens | What you do |
| --- | --- | --- |
| 1 | Tasks 03 and 08 on. The Builder sets up the three tabs of the research sheet and proposes 3 to 6 categories. | Make the empty sheet and paste its address in the form. Confirm the categories. Write down the exact affiliate disclosure line you want used. |
| 2 | Tasks 05, 04 and 12 on. The first full research run: top 5 per category, one pick each, every figure with its source and window. | Sign in to the affiliate programme in the brand's Chrome profile, so links can be copied from its own tool. Skim the picks. |
| 3 | Tasks 01 and 10 on. The first story cards from the picks. The daily refresh of prices and stock starts. | Post the first stories. |
| 4 | Task 06 run once. The plan picks next week's products from the sheet and writes the prompts for the product videos. If videos need paid credits, one SPEND REQUEST with amounts. | Approve the plan. Answer the spend request with "yes $X" or "no". |
| 5 | Tasks 07, 09 and 11 on. The first product video is made (from own footage, or with AI after your yes), checked, and marked "Ready". | Nothing unless the list asks |
| 6 | Dry run of task 02 for this brand. | Read the dry run. Check that the disclosure is on each caption with a link. |
| 7 | The weekly re-rank of the sheet. | Nothing. Stay on `prepare` until the captions have matched the sheet for a full week. |

## Type 3. A local-content app or account

**What it is.** An account, or an app with its account, about real places in one area: matchups of two places, spotlights of one. It posts often, so its work is high volume, and every piece rests on facts checked that day and photos that are free to use.

### Tasks it uses

| Task | Used? | What it does for this type |
| --- | --- | --- |
| 01 Daily content pack | Yes | Stories are stills of the end cards of today's videos |
| 02 Feed post scheduler | Yes, once on `schedule` | Schedules the day's videos, several a day |
| 03 Mention watcher | Yes | |
| 04 Manager check-in | Yes | The day's videos the Manager briefs |
| 05 Nightly scoreboard | Yes | |
| 06 Weekly batch plan | Yes | Real, independent places only, each checked open, sources in Notes |
| 07 Weekly growth report | Yes | |
| 08 Daily CEO to-do | Yes | |
| 09 Weekly catch-up | Yes | |
| 10 Evening check-in | Yes | Names which of tomorrow's videos give the story stills; checks the app's site if the brand has one |
| 11 Daily tune-up | Yes | |
| 12 Daily update check | Yes | |
| 13 Share lessons | Only if you opt in | Place names, streets and towns are always stripped |

**Form lines that matter:** `facts_from` (checked public sources, each with its link), `style_notes` (no rankings, a question at the end), `feed_post_times` (several a day), `stories_on`, `notes` (where photos may come from), and a "Do not feature" list in `my-business/overrides.md`.

### Skills it uses

- [local-spotlight-content](../skills/local-spotlight-content.md): every place, every fact, every photo and its credit.
- [video-qc](../skills/video-qc.md), [privacy-audit](../skills/privacy-audit.md) (passers-by, number plates), [audio-leveling](../skills/audio-leveling.md).
- [story-cards](../skills/story-cards.md): for the end-card stills.
- [feed-posting](../skills/feed-posting.md): once on `schedule`.
- [ai-video-prompts](../skills/ai-video-prompts.md): only for titles, motion or voice; a real place is never shown by an AI-made picture pretending to be a photo.
- [weekly-trend-study](../skills/weekly-trend-study.md) (local events, seasons) and [competitor-study](../skills/competitor-study.md).
- [handoff-files](../skills/handoff-files.md), [money-discipline](../skills/money-discipline.md).

**Start at:** `prepare`. This type gains most from `schedule` because it posts several times a day, so raise it in week 2, after a dry run and a standing OK.

### Starter week

| Day | What turns on or happens | What you do |
| --- | --- | --- |
| 1 | Tasks 03 and 08 on. The Builder builds a first list of 20 to 30 independent places in your area, each with its source, and starts the "Do not feature" list. | Strike any place you do not want. Add your own ideas. |
| 2 | Tasks 05, 04 and 12 on. The first two videos are made as a test: facts checked open by two sources today, licensed photos with credits. | Watch both. Say what to change in the look or the voice. |
| 3 | Tasks 01 and 10 on. The first story stills from the end cards. Full daily volume starts (the number in your `feed_post_times`), every video on `prepare`. | Post the stories. Post one or two of the videos yourself from the app if you like; the rest wait. |
| 4 | Task 06 run once. The plan lists each day's places with sources in Notes. | Approve the plan. |
| 5 | Tasks 07, 09 and 11 on. The Manager checks every fact and every photo credit against its source before a video is "Ready". | Nothing unless the list asks |
| 6 | Dry run of task 02 for this brand: all the day's videos, one copy each, AI label where needed. | Read the dry run. Write your standing OK in your own words, naming the brand, the account and the times. |
| 7 | The tune-up's first deep pass looks at the week's fact checks and credits. | Raise the brand to `schedule` when you are happy. |

## Type 4. A personal account

**What it is.** Your own account: you, your story, what running the businesses is really like. It is never automated, at any level, for any reason. The AIs make the video and the caption. You post.

### Tasks it uses

| Task | Used? | What it does for this type |
| --- | --- | --- |
| 01 Daily content pack | Only if you set stories above 0, or the plan asks | Files and captions only |
| 02 Feed post scheduler | **Never** | It skips this brand by design |
| 03 Mention watcher | Yes | Requests about your pieces |
| 04 Manager check-in | Yes | Makes the video you asked for |
| 05 Nightly scoreboard | **Never reads it** | Type your numbers in yourself if you want them in the report |
| 06 Weekly batch plan | Only for what you asked | Rows with "Needs footage" when you must film or record |
| 07 Weekly growth report | Only numbers you typed in | Otherwise "prepare-only: no numbers read" |
| 08 Daily CEO to-do | Yes | "Your video is ready to post" goes on your one list |
| 09 to 12 | Yes, as for every brand | |
| 13 Share lessons | Only if you opt in | Nothing personal ever leaves |

**Form lines that matter:** `automation: never`, `chrome_profile: "none"`, `facts_from` ("the CEO only"), `style_notes` (your own voice, never an AI voice), `stories_per_day` (usually 0).

### Skills it uses

- [personal-brand-support](../skills/personal-brand-support.md): the whole job, start to finish.
- [video-qc](../skills/video-qc.md), [privacy-audit](../skills/privacy-audit.md) (home, family, car, screens), [audio-leveling](../skills/audio-leveling.md): your real voice, levelled.
- [handoff-files](../skills/handoff-files.md): a copy small enough to download on your phone.

**Start at:** `never`, and stay there.

### Starter week

| Day | What happens | What you do |
| --- | --- | --- |
| 1 | The brand is in the form with `automation: never`. Its account is signed in on your phone only, in no Chrome profile with an AI extension. | Check that last point yourself ([setup/chrome-hq.md](setup/chrome-hq.md)). |
| 2 | Nothing runs for it unless you ask. | If you want a video this week, say so in the main chat in a sentence: what it is about. |
| 3 | The Manager writes a short brief and asks for your footage with `@ceo`: what to film, how long, upright or not. | Film the clip on your phone. Put it in the content folder. |
| 4 | The Builder cuts it, levels your voice, adds captions, runs the video check and the privacy audit. The Manager writes the caption from your words and the posting notes. | Nothing |
| 5 | "Yours to post" lands on your morning list, with the file, caption, cover second and a suggested time. | Post it from your phone, when you like. |
| 6 | Nothing. The AIs do not open the account to check it. | If you want it recorded, tell the main chat the time and the link. |
| 7 | The plan for next week has rows for this account only if you asked. | Say what you want next week, or nothing. |

## Daily jobs that have no task of their own

Three daily jobs belong to one type each: the **blog post** (website), the **product research refresh** (shop) and the **day's spotlight videos** (local). They have skills, not tasks of their own, because not every CEO has those types. Set up each one in one of two ways:

**Way A: the Manager asks every day (no new task).** The Manager writes one request in the brand's Sync Doc each morning, for example "Today's blog post: <topic>. Use the skill daily-blog-post. @builder". The next Manager check-in ([task 04](../tasks/04-manager-check-in.md)) or the hourly watcher picks it up and does it. Rows of the weekly plan with Kind "blog" or "other" give the Manager its topics. This is the simplest way and uses no extra runs.

**Way B: a small task of your own.** Ask the Builder in your main chat: "Make a task of my own for the daily <job> of <brand>, in my-business/tasks/, following the skill <skill name>." It copies the format of a task in `tasks/`, keeps the house rules in the prompt, and you turn it on like any other task ([tasks/README.md](../tasks/README.md), "Your own tasks"). Pick a time that is not within 30 minutes of a browser task. This way runs even on a day the Manager is quiet, and uses one more run a day.

Either way, the job follows its skill, its checks and the house rules. Publishing a blog post, like any post, needs your OK or a standing OK that names it.

## Running several types at once

Master is built for one CEO with any number of brands, of any mix of types. The example form has one of each. What makes that work:

1. **One form, one list of brands.** Every task reads the whole list. Adding a brand is a change to the form, then `npm run render`, then the Builder refreshes the tasks and both AIs get the new first message. No prompt is edited by hand.
2. **Shared story slots.** All brands share the same fixed posting times, so a new brand does not have to mean more reminders. The content pack shares the slots out and names each file by slot and brand ([04-daily-rhythm.md](04-daily-rhythm.md)).
3. **One Sync Doc per brand, or one shared.** One per brand keeps each conversation short and is the tested way. Brands with little traffic, such as a personal account, may share one doc; then every entry starts with the brand's name ([03-sync-protocol.md](03-sync-protocol.md)).
4. **One Chrome profile per account that cannot share a login,** and none at all for a brand marked `never` ([setup/chrome-hq.md](setup/chrome-hq.md)). The Builder picks the profile by the brand's `chrome_profile` line, so a post never lands on the wrong brand.
5. **One list for you.** However many brands, you get one morning list, covering all of them (house rule 10).
6. **One spend request a week.** All brands' money needs go into one SPEND REQUEST with amounts. You answer once.
7. **One release window,** for every brand that has a website.
8. **Each brand at its own level.** A website brand on `schedule`, a new shop brand on `prepare` and your personal account on `never` run side by side. Each task checks each brand's level before it acts.

### Adding types one at a time

Do not switch on four new brands in one week. A safe order:

1. Week 1: the brand that matters most to your income, at `prepare`, with the starter week above.
2. Week 2: raise it to `schedule` if you are happy. Add the second brand at `prepare` and follow its starter week. The tasks are already on, so only that brand's own steps are new.
3. Week 3 onward: one more brand a week. Add your personal account at any time: it needs no browser setup, only `automation: never`.

### Keeping usage in hand

More brands mean more work inside the same weekly usage limit of your AI subscriptions. Limits and how they are counted change, so watch the catch-up task's lines in the first weeks ([tasks/09-weekly-catch-up.md](../tasks/09-weekly-catch-up.md)).

- The hourly watcher costs almost nothing in an empty hour, whatever the number of brands.
- High-volume brands (several videos a day) use the most. If you hit the limit, lower the Manager check-in to fewer runs before anything else, then lower a high-volume brand's daily count in its `feed_post_times`.
- The weekly studies (trends, competitors) run once a week for all brands together, inside the weekly plan.

### When types share material

- A clip made for one brand is never posted on another (operating lesson 8). It may be cut again for a second brand only if that brand's style notes fit and its own facts back every word.
- A "behind the scenes" piece about your businesses for your personal account is made from material the CEO agrees to share, passes the privacy audit with extra care, and is posted by you ([docs/08-operating-lessons.md](08-operating-lessons.md), lesson 18).
- Facts never travel between brands. Each brand's words come from its own `facts_from` sources.

## Related pages

- [04-daily-rhythm.md](04-daily-rhythm.md): a whole day and week for a CEO with all four types.
- [05-gotchas.md](05-gotchas.md): problems already solved.
- [08-operating-lessons.md](08-operating-lessons.md): how the team works, as rule, reason and check.
- [skills/README.md](../skills/README.md): the skills library, and how to add your own.
