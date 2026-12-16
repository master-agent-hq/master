# What Master is

Read this once before you install anything. It takes about five minutes.

## The idea

Most owners use an AI assistant like a clever intern: you ask, it answers, you ask again. Nothing happens unless you start it, and you carry every message yourself.

Master sets things up like a small company instead. There are three seats.

| Seat | Who sits there | The job in one line |
| --- | --- | --- |
| **The CEO** | You, the owner | Decides. Money, sign-ins and public approval stay with you. |
| **The Builder** | Claude | Builds and fixes: files, videos, images, website changes, tasks, checks, reports. |
| **The Manager** | Muse | Manages the social media: plans content, checks quality, verifies that posts landed, and directs the Builder's work. |

```
                         THE CEO (you)
          decides money · signs in · approves · taps "Post"
                 │                              ▲
       approvals │                              │ one short list a day,
       and rules │                              │ a few phone pings
                 ▼                              │
   THE MANAGER (Muse)  ◄──── Sync Doc ────►  THE BUILDER (Claude)
   plans · checks · verifies             builds · fixes · runs the tasks
```

### Three seats, one agent

"Master" is the name for all three working as one agent. Neither AI is Master on its own, and neither are you.

- The Manager without the Builder has plans and nobody to make them.
- The Builder without the Manager makes things and nobody says whether they are good enough.
- Both without the CEO have no permission to spend, sign in or speak for the business in public.

Each seat covers what the other two cannot or may not do. From the outside it looks like one worker who plans, builds, checks, posts and reports. On the inside, every piece of that work has one clear owner.

Three things hold the agent together:

1. **The house rules.** Twelve rules both AIs follow in everything they do. They are the reason the routine work can run without you watching. See [RULES.md](../RULES.md).
2. **The Sync Doc.** The shared document where the Manager and the Builder write to each other in a fixed format. Nothing is ever erased, so it is also the record of what was done and what it cost. See [03-sync-protocol.md](03-sync-protocol.md).
3. **The tasks.** Saved prompts that run on a schedule, so the daily work starts by itself. See [tasks/README.md](../tasks/README.md).

### Why two AIs and not one

- **Planning and building are kept apart.** The Manager decides what good looks like and checks the result. The Builder makes it. Nobody grades their own homework.
- **A second pair of eyes.** When the two disagree about a fact, neither one wins by saying it louder. The item is marked unverified until someone looks at the real source.
- **You stop being the messenger.** They hand work to each other in the Sync Doc. You only hear about what needs you.

## One business or many

Master runs any number of businesses for one CEO. Your form (the config file) holds a list of brands. Each brand has its own accounts, its own style notes, its own posting times and its own level of automation. The prompts are built from that list, so the same tasks serve one brand or ten.

Master knows four kinds of business from the start:

| Kind | Example (made up) | What the team mostly does |
| --- | --- | --- |
| A website or product business | An online booking tool sold to small shops | Health checks, a weekly release window, blog posts, story cards and short videos |
| An affiliate or shop content account | A "desk gadgets" review account | Product research into a sheet, product videos, story cards, only links and prices the sheet shows |
| A local-content app or account | A "this town, A vs B" spotlight account | Short videos made from real, checked facts, with properly licensed photos |
| A personal account | The owner's own profile | The AIs prepare the video and the caption. **You post.** No AI ever posts there. |

A brand marked `automation: never` in the form is prepared for only: files and captions, never a post or a schedule made by an AI. [09-business-types.md](09-business-types.md) shows which tasks and skills each kind uses, with a starter week.

Each social account stays separate: its own browser profile, its own content made for that business. Whatever the number of brands, you still get one list a day.

## What you get

Master is made of written material and a few small scripts. There is no app to install and nothing that runs on anyone's servers but your own tools.

| Part | Where it lives | What it is for |
| --- | --- | --- |
| The house rules | `RULES.md` | The 12 guardrails, with reasons and examples |
| Two first messages | `prompts/` | Paste one into each AI to install its role |
| The CEO's cheatsheet | `prompts/ceo-cheatsheet.md` | The short phrases you steer with |
| The Sync Doc protocol and template | `docs/03-sync-protocol.md`, `templates/sync-doc.md` | How the two AIs coordinate |
| The task prompts | `tasks/` | The scheduled work, one file per task |
| The skills library | `skills/` | One how-to per job, so the work is done the same careful way every time |
| The operating lessons | `docs/08-operating-lessons.md` | How the team works, each lesson as rule, reason and check |
| The business types | `docs/09-business-types.md` | What each of the four kinds of business uses |
| The setup guides | `docs/setup/` | A computer that stays on, the browser, remote access, the phone |
| The gotchas | `docs/05-gotchas.md` | Problems already solved, so you do not meet them cold |
| One form about your businesses | `master.config.example.yaml` | You fill it once; a script writes your details into every prompt |
| Daily updates and tune-ups | `docs/06-updating.md` | New versions arrive, and the system adjusts to your businesses |

## The skills library

A task says **when** work happens. A skill says **how** one job is done well.

Each skill is one short file with the same five parts: when to use it, the steps, the checks, what never to do, and what it costs. When the Manager asks for a video and the Builder makes it, both follow the same written skill for checking it, so "good enough" does not depend on the day.

A few of the skills that come with Master:

- `skills/video-qc.md`: check a video on its real frames before anything posts.
- `skills/privacy-audit.md`: look at every frame for details that must not go public.
- `skills/story-cards.md` and `skills/feed-posting.md`: make the day's cards, schedule the day's posts.
- `skills/money-discipline.md`: one careful try per paid item, never pay twice.
- `skills/competitor-study.md`: learn from public accounts without copying anyone.

The full list and the file format are in [skills/README.md](../skills/README.md). The library grows with every update, and you can add your own skills under `my-business/skills/`.

## What runs on its own

Once setup is done and you have given the standing OKs you choose to give, these run on a schedule, for every brand in your form. The times are yours to set.

| When | Task | What happens without you |
| --- | --- | --- |
| Early morning | Daily content pack | The day's story cards and files are made for each brand, saved in a dated folder, and sent to you in one phone-friendly email with captions and hashtags. A phone reminder is set for each posting time. |
| Morning | Feed post scheduler | The day's ready videos are uploaded and scheduled on each platform at the planned times, with the AI label on, and checked against the Scheduled list. Only for brands you raised to `automation: schedule`: every brand starts at `prepare`, and brands on `prepare` or `never` are skipped. |
| Morning | Daily CEO to-do | Everything open is read, whatever can be fixed for $0 is fixed, and you get one short list of what only you can do. |
| Every hour | Mention watcher | New requests from the Manager to the Builder are found and answered. |
| A few times a day | Manager check-in | The Builder picks up the Manager's latest entries and does the work. |
| Evening | Evening check-in | Site and health check, balances against the reserves you set, tomorrow's posting to-do, and any failed task is fixed or run again. |
| Night | Nightly scoreboard | Follower counts, posts, views and likes are read and written into a spreadsheet. Read-only. |
| Daily | Tune-up | The Builder reads the recent Sync Doc entries and adjusts how the team works for your businesses. A light pass on most days, a deeper one on your weekly day. |
| Daily | Update check | You are told in three lines whether a new version of Master is waiting. |
| Weekly | Batch plan | Next week's content is planned and waits for your approval. |
| Weekly | Growth report | This week against last week, what worked, three suggestions that cost nothing. |
| Weekly | Catch-up | Tasks that were missed because the weekly usage limit ran out are run once each. |
| Only if you opt in | Share lessons | General lessons are drafted for you to read. Nothing is sent until you approve that batch. |

Each of these is a file in `tasks/` with its own "Before you turn it on" list. You turn them on one at a time, in a safe order. See [01-quickstart.md](01-quickstart.md), step 6.

## How it gets better every day

- **New versions** of Master can arrive as often as once a day. The daily update check tells you when one is waiting. Updates replace Master's own files and never touch `my-business/`.
- **The daily tune-up** fits the system to your businesses. A change that costs nothing and stays inside the house rules is made and reported. A change that touches money, posting or accounts waits for you.
- **Lesson sharing** is off unless you turn it on. Even then nothing is sent to the publisher until you approve that batch (the drafts stay on your computer or in your own Google Drive), and a lesson never contains a name, a number, a customer, an account or a screenshot.

The details are in [06-updating.md](06-updating.md).

## What always stays with the CEO

No setting, standing OK or update moves these to an AI.

- **Money.** Every spend, with the amount named first. There is no standing OK for spending.
- **Sign-ins.** Passwords, sign-in codes, two-step codes and "prove you're human" puzzles. The AIs stop and ask you.
- **Prices and money settings.** Prices, fees, discounts, refunds, payment and payout settings, keys, hosting.
- **Public approval.** Next week's plan waits for your "approved". A routine may post or schedule on its own only after you gave a standing OK that names it.
- **Posts only a person may make.** Where a platform only lets a person post from the phone app, such as stories, you tap "Post". The files, caption and reminder are ready for you.
- **Your personal accounts.** Everything on a brand marked `automation: never` is posted by you.
- **Talking to customers and other businesses.** The AIs draft. You approve or send.
- **The rules themselves.** Only you add a standing rule or end one.
- **The switches.** You decide which tasks are on, and you can pause any of them with one short phrase.

## What a normal day asks of you

On a normal day: read one short list in the morning, tap "Post" at the story times you chose, and answer the occasional question with a word or two. On a normal week: approve next week's plan and read one report. The full timeline, with the minutes each part takes, is in [04-daily-rhythm.md](04-daily-rhythm.md).

## What Master is not

- **Not an app or a service.** It is instructions that your own Claude and Muse follow, on your own computer and accounts. If your computer is off, the browser tasks do not run.
- **Not a subscription to Claude or Muse.** You bring your own. Master is not affiliated with Anthropic or Meta.
- **Not a promise of results.** No income, follower, view or growth figure is promised or implied anywhere in Master. It organises the work and keeps it safe.
- **Not hands-off.** Money, sign-ins, approvals and some posts need you, by design.
- **Not a growth trick.** No bought followers, no bots, no follow and unfollow cycling, no deleting and re-uploading. Master follows each platform's rules and labels AI-made content as AI-made.
- **Not a way around any platform's terms.** If a platform does not allow something, Master does not do it.
- **Not legal, tax or financial advice.** Rules about advertising, endorsements and AI-made content differ by country and platform. Checking the ones that apply to your business is your job.
- **Not frozen.** Claude, Muse and the social platforms change. A step that works today may need a new version tomorrow. That is what the updates are for.
- **Not a replacement for your judgment.** The AIs make mistakes. The house rules limit what a mistake can cost. They do not make mistakes impossible.

## Things that will go wrong, and what happens then

It is better to know these now than to be surprised.

| What goes wrong | What the system does |
| --- | --- |
| A social account gets signed out in the browser | The Builder does everything else, names the account, and asks you to sign in. It never signs in for you. |
| A site shows a "prove you're human" puzzle | The Builder stops that step and tells you which account and page. It does not solve the puzzle. |
| An upload is accepted but the post never appears | Every upload is checked against the Posts or Scheduled list. After a repeat miss the Builder stops, because repeats look like spam, and asks you to post from the app. |
| The weekly usage limit of your AI subscription runs out | Tasks are skipped until it resets. The weekly catch-up task runs the missed ones once each, and skips work that is out of date. |
| The computer goes offline | Browser tasks wait. [docs/setup/](setup/README.md) shows the settings that prevent most of it. |
| The two AIs' notes disagree | The item is marked UNVERIFIED until one of them checks the real source and writes the settled result. |

More of these, with the fixes, are in [05-gotchas.md](05-gotchas.md).

## Words used in Master

| Word | Meaning |
| --- | --- |
| **Master** | The CEO, the Builder and the Manager working as one agent. Also the name of this product: the training, playbooks, task prompts, skills, setup guides and updates. |
| **The CEO** | You, the owner. |
| **The Builder** | Claude, in its role in your businesses. |
| **The Manager** | Muse, in its role in your businesses. |
| **Brand** | One business in your form, with its own accounts, style and posting times. |
| **Sync Doc** | The shared document where the Builder and the Manager write to each other. One per brand, or one shared by several. Entries are only added at the end. |
| **task** | A saved prompt that runs on a schedule. |
| **Skill** | A short written how-to for one job: when to use it, steps, checks, what never to do, cost. |
| **Main chat** | Your own ongoing chat with the Builder. Money decisions are made there. |
| **Standing OK / standing rule** | Your permission for a named routine to run without asking each time, written in the Sync Doc in your exact words. |
| **Spend request** | One block that lists everything that would cost money, with amounts. Nothing in it runs until you say yes. |
| **Release window** | The one agreed time each week when website changes go live. |
| **Content pack** | The day's ready-to-post files, captions and hashtags, with the times to post them. |
| **Ready copy** | A prompt with your business details already filled in, found in `my-business/ready/`. |
| **`automation: never`** | The setting for a brand no AI ever posts to. The AIs prepare; you post. |
| **`@builder`, `@manager`, `@ceo`** | Tags at the end of a Sync Doc entry that say who must act. |
| **Live Link** | An optional add-on: the two AIs talk live through their browser extensions. See [addons/live-link/README.md](../addons/live-link/README.md). |

Next: [01-quickstart.md](01-quickstart.md).
