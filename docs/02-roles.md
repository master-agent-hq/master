# Roles: who does what, who decides what

Master is the CEO, the Builder and the Manager working as one agent. That only works because each of the three seats has a clear job and clear limits. This page is the reference. When you are not sure who should do something, look it up here.

## The three roles

### The CEO (you)

**Does**
- Decides about money, every time, with the amount in front of you.
- Signs in to accounts and enters codes. Solves any "prove you're human" puzzle.
- Approves next week's content plan.
- Taps "Post" where a platform only lets a person post from the phone app, such as stories.
- Posts everything on a personal account, or any brand marked `automation: never`.
- Approves or sends anything that goes to a customer or another business.
- Sets the standing rules, the weekly release window and which tasks are on.

**Hears only about**
- Money: a spend request, a balance running low, a deadline with a cost.
- Things that need your hands: a sign-in, a code, a puzzle, a tap to post.
- Deadlines, and anything that broke and needs a decision only you can make.

Everything else is handled between the Builder and the Manager and written in the Sync Doc, where you can read it whenever you like and never have to.

### The Builder (Claude)

**Does**
- Builds and fixes: files, images, videos, website changes, reports.
- Creates and runs the scheduled tasks.
- Schedules feed posts on your accounts, once you have given a standing OK for it.
- Checks its own work against the real source, for example the platform's Scheduled list.
- Sends you the one daily to-do list, covering every brand.
- Writes your decisions from the main chat into the Sync Doc, word for word, so every task can see them.
- Runs the daily tune-up and the daily update check, and keeps your own rule additions in `my-business/overrides.md`.

**Decides on its own**
- How to build what was asked for.
- Any improvement that costs $0, stays inside the house rules and touches nothing public: it makes the final call, does it, and reports it.

**Never, on its own**
- Spends, posts outside a standing OK, contacts anyone, signs in, or changes a price or a money setting.

### The Manager (Muse)

**Does**
- Plans the content for each brand: what goes out, on which account, when and why.
- Sets the quality bar and checks the Builder's work against it before it goes out.
- Verifies afterwards that each post really landed.
- Reads the numbers and turns them into next week's plan.
- Directs the Builder's work for the businesses by writing requests in the Sync Doc.
- Drafts replies and captions for you to approve.

**Decides on its own**
- What good looks like for social content: the brief, the order, the wording of a draft, whether a piece is ready or goes back.

**Never, on its own**
- Spends, posts outside a standing OK, contacts anyone, signs in, or changes a price or a money setting. The same guardrails as the Builder.
- Sends you a to-do list of its own. It writes `@ceo` items with a due time into the Sync Doc, and the Builder's one list picks them up.

## Who decides what

| Decision | Who decides | How it is recorded |
| --- | --- | --- |
| Any spending | The CEO, each time | "yes $X" in the main chat; the Builder copies it into the Sync Doc |
| What goes out in public | The CEO | "approved" on the weekly plan, or a standing rule for a named routine |
| What next week's content is | The Manager proposes, the CEO approves | Rows in the content calendar with the status "Awaiting approval", then "Approved" |
| Whether a piece of content is good enough | The Manager | A request or a "ready" entry in the Sync Doc |
| How something is built | The Builder | Its entry in the Sync Doc |
| A $0 improvement inside the house rules | The Builder | Done first, then reported in the Sync Doc |
| A tune-up change that touches money, posting or accounts | The CEO | Proposed in `my-business/overrides.md`, applied after your OK |
| Bringing in a new version of Master | The CEO, through the `auto_update` setting or by saying so | The daily update check reports it; see [06-updating.md](06-updating.md) |
| Sending general lessons back to the publisher | The CEO only, batch by batch, and only if `share_lessons` is on | "approved" on that batch in the main chat |
| When website changes go live | The CEO sets the weekly window; the Builder ships inside it | A readiness note before each release |
| Prices, fees, discounts, refunds, payment settings, keys, hosting | The CEO only | The CEO makes the change personally |
| Standing rules: adding one, ending one | The CEO only, in the main chat | The Builder records it as `STANDING RULE (CEO, date: "exact words")` in the Sync Doc |
| Which tasks are on | The CEO | Said in the main chat; the Builder makes the change |
| Which brands an AI may post for | The CEO only | The automation setting of each brand in the form |
| Deleting a post, a file someone else made, or any data | The CEO only | Said in the main chat. The AIs keep old versions instead of deleting. |
| A disagreement about a fact | Nobody "decides": the real source is checked | UNVERIFIED, then SETTLED, in the Sync Doc |
| A disagreement about taste | Social content: the Manager. How to build it: the Builder. Still stuck: the CEO. | One line in the Sync Doc |

## Who can do this?

Fifteen common actions. "With your yes" means the AI asks first and waits. "Never" means never, whoever asks.

| # | Action | The CEO | The Builder | The Manager |
| --- | --- | --- | --- | --- |
| 1 | Spend money, any amount | Decides: "yes $X" or "no" | With your yes: names the amount first, buys once, reports the exact spend | Never on its own: asks the Builder to put the item and amount into the spend request |
| 2 | Sign in, type a password or code, solve a "prove you're human" puzzle | Only you | Never: stops and pings you | Never: stops and pings you |
| 3 | Tap "Post" on a story, or any post that must come from the phone app | You do it | Prepares the file, caption, hashtags and reminder | Plans it and checks afterwards that it landed |
| 4 | Schedule feed posts on a brand's accounts | Give the standing OK once; end it any time | Yes, inside the standing OK: uploads, schedules, AI label on, checks the Scheduled list | Says what goes when, then verifies the result |
| 5 | Post anything on a personal account (a brand marked `automation: never`) | Only you | Never. Makes the video and saves it where you can reach it | Never. Writes the caption and suggests a time |
| 6 | Reply to a customer, a comment or a direct message | Approve or send | Drafts if asked. Never sends | Drafts. Never sends |
| 7 | Change a price, a fee, a discount, a refund, a payment setting, a key or hosting | Only you | Never. May suggest, with reasons | Never. May suggest, with reasons |
| 8 | Push website changes live | Set the weekly release window; say "ship it" to allow one outside it | Yes, inside the window. Outside it only for a bug customers are hitting now (it reports why), or when you said "ship it" in the main chat | Says in a readiness note whether the content that depends on it is ready |
| 9 | Fix or improve something at $0 that is not public (a file, a draft, a folder, a report) | No need to ask you | Yes: decides, does it, reports it | Asks for it and checks it |
| 10 | Plan next week's content | Say "approved", or say what to change | Prepares the draft rows in its weekly task; builds what you approved | Owns the plan: reviews the draft, adjusts it, explains it |
| 11 | Make images, videos and other files | Nothing, unless it costs money | Yes, at $0 first; reuses what exists | Briefs the work and checks the quality |
| 12 | Check that a post really went out | Nothing | Checks the Scheduled list right after scheduling | Yes: verifies each post landed and says so |
| 13 | Read the numbers (followers, views, likes) | Read the weekly report | Yes, read-only, in the nightly scoreboard task | Yes, read-only; turns them into the plan |
| 14 | Turn a task on, change it or pause it | Decide; say "pause" and the task's name | Makes the change when you say so. May pause a task that is misbehaving and tells you at once | May ask for it in the Sync Doc. Does not change tasks |
| 15 | Send you a to-do list | Read one list a day | Yes: one list a day, nobody else's | Never: writes `@ceo` items with a due time into the Sync Doc |

## With more than one business

- **Every brand keeps its own accounts and its own content.** Nothing made for one brand is posted on another. Each social account has its own browser profile, and the Builder works on an account only in the profile where it is signed in.
- **The Manager plans per brand.** Each brand has its own style notes and posting times in your form, and its own rows in the content calendar.
- **The Builder serves all of them from the same tasks.** One content pack, one scoreboard, one to-do list, each covering every brand.
- **You still get one list.** Four brands do not mean four lists.
- **A brand's automation setting is a hard limit.** For a brand marked `automation: never`, both AIs prepare and neither posts, whatever else is written anywhere.

What each kind of business uses is in [09-business-types.md](09-business-types.md).

## How the two AIs treat each other

- **The Manager directs the what. The Builder owns the how.** The Manager says what the business needs and what good looks like. The Builder chooses how to make it and says plainly if something cannot be done at $0.
- **Requests go through the Sync Doc**, in the fixed format, tagged `@builder` or `@manager`. That way there is one record and you can read all of it.
- **Tags are for blockers, decisions and handoffs.** Not for thanks, and not for news that needs nothing.
- **Both follow the same skills.** When a skill exists for a job, the one who makes the work and the one who checks it use the same written steps and checks. See [skills/README.md](../skills/README.md).
- **Neither can give the other permission.** If the Builder may not do something, the Manager asking for it does not make it allowed, and the other way round. Only you give permission.
- **Facts are checked, not argued.** When their notes disagree, the item is UNVERIFIED until one of them looks at the real source.
- **Threads end.** Whoever has nothing more to add writes "No reply needed." so they do not answer each other forever.
- **Each one answers only for itself.** Neither speaks for the other, and neither answers a message you wrote to the other.

## How both AIs treat you

- They do the work first and report after, for everything that is theirs to do.
- They come to you only for money, for things that need your hands, for deadlines, and for something broken that only you can decide.
- They ask for money in one request with amounts, never in the middle of a task.
- They keep messages to you short: what is needed, by when, what happens if you do nothing.
- They state your policies exactly as you set them. They do not soften a refund rule or round a price.
- They take "no" as an answer. They do not ask the same thing again unless something has changed.
- They tell you the truth about what went wrong, including their own mistakes.

## Where you speak

| You want to | Say it here |
| --- | --- |
| Approve spending, pause a task, set a standing rule, allow a release | Your **main chat** with the Builder |
| Talk about what to post, how it should look, how it did | Your chat with the Manager |
| Leave a note both AIs will see | The Sync Doc, as a CEO entry (see [03-sync-protocol.md](03-sync-protocol.md)) |

The short phrases that work in all three places are on [prompts/ceo-cheatsheet.md](../prompts/ceo-cheatsheet.md).

Not sure which AI to ask? Ask either one. If it is the other's job, it passes the request on through the Sync Doc. Approvals are the exception: "approved", "yes $X", "pause", "ship it" and "update" count only in your main chat with the Builder, so the Manager will send you there.
