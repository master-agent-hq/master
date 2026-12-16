---
name: "weekly-trend-study"
used_by: "the Builder in task 06, the weekly batch plan (step 2). The Manager, when it prepares next week's plan or briefs a piece."
---

# Weekly trend study

Once a week, find out at $0 what is working now on each platform for each brand's kind of business: formats, topics, openings, sounds and dates. Every finding has a dated source. Then turn the findings into rows for next week's plan.

## When to use

- Every week, as step 2 of the weekly batch plan ([tasks/06-weekly-batch-plan.md](../tasks/06-weekly-batch-plan.md)). The plan task runs this skill itself; you do not need to start it separately.
- When the Manager briefs a piece and wants to know whether a format or sound is still current.
- When the CEO asks "what's trending for <brand>?"

House rules that apply: 1 and 12 ($0, no paid trend tools), 2 (the study posts nothing), 3 (public pages only, no sign-in), 6 (truth only: every finding has a source and a date), 9 (no tricks to ride a trend). Operating lessons 1, 13 and 17 ([docs/08-operating-lessons.md](../docs/08-operating-lessons.md)).

## Steps

### 1. Set the week and the brands

1. The study covers the week the plan is for: the seven days that start on the next `week_starts_on` day in the form.
2. Make one short list per brand from the brands list: its kind of business, its platforms, its town if it is local, its style notes. A brand marked `automation: never` gets a study only if the CEO has asked for pieces next week.

### 2. Gather at $0, from dated public sources

Read in **new tabs**, without signing in. Close what you opened.

Good sources, in this order:

1. **The platforms' own public trend and creator pages.** Several platforms publish pages about trending hashtags, sounds, topics and formats, and help pages about what their feed favours. Names and addresses of these pages change, so search for "<platform> creative center trends" or "<platform> creators best practices" and use what the platform itself publishes today.
2. **The platforms' own sound or music library** as it shows up in the upload screen. A business account may be limited to a commercial library of sounds cleared for business use. Note which sounds are in that library; a sound outside it is not proposed for a business account.
3. **Trusted recent write-ups**: marketing news sites, the platforms' own blogs, trade magazines for the brand's line of business. Only pieces dated in the last 14 days count as "now".
4. **Public search interest**: free public tools that show how searches for a topic rise and fall, for products and seasonal topics.
5. **The calendar**: holidays, school dates, local events for a local brand, the `key_dates` in the form, and the seasons of the next 2 to 3 weeks.
6. **This brand's own numbers**: the Scoreboard for the last 7 days against the 7 before. What already works for this brand weighs more than anything general.
7. **Competitors' public accounts**, for format and rhythm only, as [skills/competitor-study.md](competitor-study.md) describes. In the weekly study, look at no more than 3 accounts per brand.

For each source write down: the address, the title or name of the page, its own date if it shows one, and the date and time you read it.

If a page asks for sign-in, or shows a "prove you're human" puzzle, skip it and write "skipped: asked for a person". Do not try another way in.

### 3. Sort what you found

Write each finding as one line:

```
Finding: <what is working, in plain words>. Fits: <brand or brands>. Source: <address>, dated <date>, read <date and time>. Strength: <seen in one source | seen in two or more | seen in our own numbers>.
```

Then sort:

- **Use:** seen in two or more independent sources dated in the last 14 days, or seen in this brand's own numbers, and it fits the brand's style notes.
- **Watch:** seen in one source only, or older than 14 days. It may be named in the summary but does not become a plan row.
- **Skip:** a trend built on a tragedy, a hoax, a risky or dangerous challenge, a real person's likeness, mocking someone, or anything that breaks the brand's style notes or the house rules. Write it under "Skipped" with one word of reason, so nobody proposes it again next week.

### 4. Turn findings into plan rows

For every "Use" finding, write at least one row idea in the content calendar's own columns (see [templates/content-calendar.csv](../templates/content-calendar.csv)). The weekly batch plan writes the rows; this step gives it what it needs:

| Column | What the trend study gives it |
| --- | --- |
| Post date, Time | A day that fits the finding, for example the day before a holiday, at one of the brand's usual feed times |
| Brand, Accounts | The brand and the accounts where the finding applies |
| Kind | feed, stories, blog or other |
| Hook or title | The opening line in the brand's voice, landing in the first 2 seconds |
| Brief or footage | The format in plain words, the length, the brand's own material it uses, and the sound if any: "a sound from the platform's commercial library at upload, about 20 to 30% under the voice" |
| Made with AI | yes, no or partly |
| Notes | `Trend: <finding in a few words>. Sources: <addresses>, read <date>.` |

Status is set by the plan task: "Awaiting approval", or "Needs footage" when the CEO must film or record first. A trend study never sets "Approved" and never schedules anything.

Keep the share sensible: about one row in three for a brand comes from a trend. The rest is the brand's own steady content.

### 5. Save the study

Save a doc in the content folder, inside the folder "Studies" (create it if needed), named:

`Trend study <first day of the planned week as YYYY-MM-DD>`

Its parts: the week covered; one section per brand with its "Use", "Watch" and "Skipped" lines; the row ideas; every source with its dates. In a run of task 06, the plan's own summary links to this doc.

### 6. Write in the Sync Doc

If task 06 ran the study, its plan entry is enough: add one line to it, "Trend study: <doc name>". If the study ran on its own, one entry per Sync Doc it concerns, kind `update`:

```
BUILDER — Mar 7, 8:40 AM PT (update): Trend study for the week of Mar 9: Sunny Side Bakery 2 findings to use, 1 to watch; Brand C 1 to use. 4 row ideas for the weekly plan, all from our own material. Note: Studies/Trend study 2026-03-09. No reply needed. $0 spent.
```

## Checks

- [ ] Every finding has at least one source address, with the source's own date and the date and time it was read.
- [ ] Nothing in "Use" rests on a single source, unless that source is this brand's own numbers.
- [ ] No source older than 14 days is presented as "now".
- [ ] Every row idea uses the brand's own material and facts, and fits its style notes.
- [ ] Every proposed sound comes from the platform's own library, and a business account's sound is one that account is allowed to use.
- [ ] Nothing was posted, scheduled, followed, liked or commented on. No sign-in, no puzzle solved.
- [ ] No paid tool was used, and no row needs one without saying so.
- [ ] The "Skipped" list holds anything harmful, risky or off-brand, with its reason.
- [ ] Every tab opened for the study was closed.

## Never

- Never present a trend without a dated source, and never invent a trend, a view count or a "goes viral" claim.
- Never pay for a trend tool, a report or an account upgrade to see trends. Any such idea goes into the week's one SPEND REQUEST and waits for the CEO's yes.
- Never join a trend about a tragedy, a hoax, a dangerous challenge or a real person's private life.
- Never copy a creator's version of a trend: their words, their face, their edit or their footage. Use the format with the brand's own material.
- Never use a sound from outside the platform's own library, and never a sound a business account is not allowed to use.
- Never delete and re-post, or post the same piece again and again, to catch a trend (house rule 9).
- Never let a trend change a price, an offer or a policy. Those are the CEO's (house rule 4).

## Cost

$0. Public pages, free public tools and one AI run inside the weekly plan. If a row idea would need paid footage or a paid tool, the plan writes it into the week's one SPEND REQUEST with the amount, as [skills/money-discipline.md](money-discipline.md) describes. Nothing is bought in this run.
