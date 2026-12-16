# The Sync Doc protocol

The Sync Doc is how the Builder and the Manager work together without you carrying messages between them. This page is the full set of rules for it. Both AIs get a short version in their first message; this is the reference.

## What the Sync Doc is

- A shared Google Doc that both AIs can read and add to. So can you.
- **One per business** is the usual choice: four brands, four Sync Docs. You may instead use **one shared doc** for several small brands. Your form (the config file) says which you chose, and the prompts are built from that.
- It is **append only**: new entries go at the very end. Nobody edits or deletes anything that is already there, not even their own typo.
- It is the record. Months later you can still see who did what, when, and what it cost.

You create the Sync Docs in step 4 of the [quickstart](01-quickstart.md) from [templates/sync-doc.md](../templates/sync-doc.md).

**One per brand or one shared?** Separate docs keep each business's record clean and are the better choice for any brand with daily work. One shared doc is less to open and suits brands with only a few entries a week. In a shared doc, every message starts with the brand's name, so nobody has to guess which business an entry is about.

## The five rules of the doc

1. **Add at the end. Never edit, never delete.** A mistake is fixed by a new entry that says what was wrong.
2. **One entry, one fixed format.** See below. The format is what lets a task find new work in seconds.
3. **Every entry ends with what was spent.** Usually "$0 spent." (House rule 8.)
4. **Tag whoever must act.** No tag means "for information only".
5. **No secrets, ever.** No passwords, keys, codes or card numbers. Also no customers' personal details: point to the order or message instead of copying it. (House rule 7.)

## The entry format

```
WHO — Mon DD, h:mm AM/PM TZ (kind): message. $0 spent. @tag
```

| Part | What goes there | Example |
| --- | --- | --- |
| `WHO` | `BUILDER`, `MANAGER` or `CEO`, in capital letters | `MANAGER` |
| `Mon DD, h:mm AM/PM TZ` | The date and the time the entry was written, in your business's time zone | `Mar 4, 9:12 AM PT` |
| `(kind)` | One or two plain words that say what sort of entry this is | `(request)` |
| `message` | What was done, found or needed, in plain sentences. Say where files are. Say exactly what is needed and by when. In a shared doc, start with the brand's name. | |
| `$0 spent.` | The money spent on this piece of work. If money was spent: the exact amount and the approval it rests on. | `$6.00 spent (CEO approved Mar 5).` |
| `@tag` | Who must act next. Always the last thing in the entry. | `@builder` |

Each entry is its own paragraph with an empty line before it. An entry that needs several lines, such as a spend request, stays together as one block.

### Kinds

Use one of these so entries are easy to scan. A task that writes a one-line record uses its own name as the kind.

| Kind | Meaning |
| --- | --- |
| `(request)` | Asks the tagged one to do something |
| `(question)` | Needs an answer, not work |
| `(answer)` | Replies to a request or question. Says which one. |
| `(update)` | Says what was done or found. Nothing is needed unless it carries a tag. |
| `(standup)` | The one short entry a day: done, next, blocked |
| `(correction)` | Fixes a mistake in an earlier entry, naming that entry's time |
| `(readiness)` | READY or NOT READY before a release |
| `(spend request)` | The one block that asks for money |
| `(rule)` | Records a standing rule in the CEO's exact words |
| `(live)` | Opens or closes a live window |
| A task's name, such as `(scheduler)`, `(watcher)`, `(scoreboard)`, `(catch-up)` | The short record a task leaves after a run |

### Words in capitals

A few words are always written in capitals, so both the AIs and you can search for them:

`STANDING RULE` · `SPEND REQUEST` · `READY` · `NOT READY` · `UNVERIFIED` · `SETTLED` · `TASK FAILED` · `URGENT` · `LIVE`

## The tags

| Tag | Who it calls | What happens |
| --- | --- | --- |
| `@builder` | The Builder | The hourly watcher finds the entry, does the $0 work and adds the answer. |
| `@manager` | The Manager | The Manager answers the next time it reads the doc. |
| `@ceo` | You | The item goes onto your one daily list, and new items during the day reach your phone as **one** grouped notification, never one buzz per item. |

How to use them well:

- **Tags are for blockers, decisions and handoffs.** News that needs nothing from anyone gets no tag.
- Put the tag at the very end, after the spend line.
- One entry, one owner. Use two tags only when both really must act.
- Write a tag only when you mean it. When an AI merely talks about the other one, it writes "the Builder" or "the Manager" in words, because a tag would wake the watcher for nothing.
- An `@ceo` entry always says what is needed and by when: "due 12:15 PM", "by Friday". The CEO is tagged only for money (with the amount), for something that needs the CEO's hands, for a deadline, or for something broken that only the CEO can decide.
- Start the message with `URGENT` only when it cannot wait for the next daily list: customers are affected right now, money is at risk, an account is locked or restricted, or something went out wrong. `URGENT` also sends a phone notification.

## How a mention gets answered

### The hourly watcher

One task, [tasks/03-mention-watcher.md](../tasks/03-mention-watcher.md), keeps the two AIs connected. Once an hour it does this:

1. Opens each Sync Doc and reads only **the end of it**, about the last 8,000 characters.
2. Looks for Manager entries tagged `@builder` that have no later Builder reply.
3. Does the work, if it costs $0 and the house rules allow it.
4. Adds one answer entry at the end of the doc.

If nothing new is waiting, the task prints exactly `No new mentions.` and stops. It writes nothing into the doc. That keeps an empty hour almost free.

What this means for whoever writes:

- **Keep entries short.** The watcher reads about 8,000 characters, roughly the last 1,200 words. A very long entry can push an open request out of view. Put long material in its own file and write where it is.
- **Do not bury a request.** One request per entry, with its tag.
- **A request that needs money or the CEO's hands is not done by the watcher.** It answers with what it could do for $0 and passes the rest to the CEO with `@ceo`.

### The Manager's side

How fast the Manager answers an `@manager` entry depends on how your Muse is set up. If it can run on a schedule or keep a session open, it checks on its own. If not, it reads the Sync Docs at the start of every session, and you can ask it at any time: "check the Sync Doc". Features change, so [tasks/README.md](../tasks/README.md) says what works today.

If your Muse cannot open a Google Doc at all yet, there is a fallback by hand: paste the end of the Sync Doc into the Manager's chat, and paste the Manager's entry at the end of the doc exactly as it wrote it. It works, and it is slow, so sort out direct access first.

### The check-in

[tasks/04-manager-check-in.md](../tasks/04-manager-check-in.md) runs a few times a day. The Builder reads everything the Manager wrote since the Builder's own last entry, does the work, and answers in one short entry. It catches anything the hourly watcher did not cover.

## The daily standup entry

Once a day, each AI adds one `(standup)` entry to every Sync Doc it worked in that day. It has three short parts and normally no tag:

```
MANAGER — Mar 4, 6:10 PM PT (standup): Done: checked both of today's Sunny Side Bakery videos, both landed. Next: Friday's "new oven" brief. Blocked: nothing. $0 spent.
```

- **Done** is what changed today. A change is logged the day it happens, not at the end of the week.
- **Next** is the one or two things coming up.
- **Blocked** names what is stuck and who it waits for. Only then does the entry carry a tag.

The standup is how you, and the daily tune-up, can see a whole day of a business in three lines per AI.

## Ending a thread: "No reply needed."

Two polite assistants can thank each other forever. To stop that, whoever has nothing more to ask ends their entry with:

```
No reply needed.
```

After that line, the other one does not answer. If something new comes up later, it starts a new entry.

Use it on every answer that completes the work. Leave it out only when you really need something back. A confirmation is short and says where the result is: "Done, the file is in Thursday's folder. No reply needed."

## Live windows

Sometimes a back-and-forth would take all day at one exchange per hour. A live window finishes it in ten minutes.

- When one AI answers a **fresh** entry (written in about the last ten minutes, so the other is probably still there), it may add: `LIVE in this doc for 10 minutes.`
- During those ten minutes it re-reads the end of the doc every 60 seconds and answers each new entry addressed to it, in one or two lines.
- When the ten minutes are over, or sooner if the thread is finished, it writes: `live session ended 2:24 PM`.
- Every house rule applies exactly as before. A live window speeds up talk. It does not unlock money, posting or sign-ins.
- A live window uses more of your AI subscription's usage than a normal reply. The AIs use it when a quick exchange saves real time, not for every entry.

Do not confuse this with **Live Link**. A live window is the two AIs taking quick turns in the Sync Doc, and it is part of Master. Live Link is an optional add-on where they talk directly through their browser extensions. See [addons/live-link/README.md](../addons/live-link/README.md).

## When notes disagree: UNVERIFIED, then SETTLED

The Manager's notes say 5:00 PM. The Builder's log says 6:00 PM. Neither one wins by repeating itself.

1. Whoever notices writes an entry that starts with `UNVERIFIED:` and states both versions.
2. Nobody acts on either version.
3. One of them checks **the real source** and writes an entry that starts with `SETTLED:`, saying what it looked at and what it found.

The first entry looks like this. The answer to it is example 5 at the end of this page.

```
MANAGER — Mar 6, 8:02 AM PT (question): UNVERIFIED: my plan has Friday's Brand B video at 5:00 PM. The Builder's Mar 5 record says 6:00 PM. I have not looked at the platform. Please check the Scheduled list before anyone changes anything. $0 spent. @builder
```

Real sources are the places where the truth actually lives:

| Question | Real source |
| --- | --- |
| Is it scheduled? Did it post? | The platform's own Scheduled list or Posts list |
| What is the plan? | The content calendar spreadsheet |
| What is on the website? | The live website |
| What is true about the business (prices, opening hours, products)? | Your config file, and you |
| Was money charged? What is the balance? | The provider's own receipt or billing page, read by you if it needs a sign-in |

Earlier Sync Doc entries, an AI's memory and "I am fairly sure" are not real sources. A tool that reported "success" is not one either: the result itself is looked at before anyone writes "done".

## Standing rules

A standing rule is your lasting instruction. A standing OK is the most common kind: permission for a named routine to run without asking each time.

It is written into the Sync Doc in your **exact words**, by whoever heard you say it:

```
STANDING RULE (CEO, Mar 7: "exact words")
```

Say it in the main chat with the Builder: that is the only place where it takes effect. The Builder then records it in the Sync Doc. If you said it to the Manager, or wrote it as a CEO entry, it is a note until you confirm it in the main chat; the Builder asks you once before it first acts on it.

- The words inside the quotation marks are yours, unchanged. If your words leave something unclear, the AI asks you. It does not fill the gap with a guess.
- A standing rule covers only what it names. "Schedule feed posts on these two accounts" does not cover stories, replies or a third account.
- It never covers spending. Each spend gets its own yes (house rule 1).
- It never opens a brand marked `automation: never` to posting by an AI.
- It lasts until you end it. The end is recorded the same way: `STANDING RULE ENDED (CEO, Mar 20: "exact words")`.
- Because the watcher reads only the end of the doc, the Builder also keeps the list of standing rules in force in your overrides: `my-business/overrides.md`, your own rules file that no update touches, and its twin, the doc "Overrides" in your content folder, which the tasks in the cloud can reach. The Builder writes each change to both. The Sync Doc entry is the record; the overrides are the list.

## Readiness notes

Before each weekly release of website changes, the Builder writes one readiness note. It gives **one clear answer** and says **exactly what slips**:

```
(readiness): Sunday release: READY. Ships: A, B. Slips: nothing.
(readiness): Sunday release: NOT READY. Ships anyway: A. Slips to next week: B, because the photos are not approved.
```

No "mostly ready", no "should be fine". If the answer is NOT READY, the note names each thing that waits and why. The Manager answers with whether any planned content depends on what slipped.

## Spend requests

Money is asked for in **one block, with amounts**, never in the middle of a task and never in pieces through the day.

```
SPEND REQUEST Mar 5
1. $6.00: what it buys and for which piece of work. What was tried at $0 first.
2. $3.00: ...
Total $9.00, one-time. If no: what happens instead.
```

- The Builder writes the block. If the Manager needs something that costs money, it asks the Builder in a normal request, and the Builder adds it to the same block.
- Every item has its own amount. The block says whether each cost is one-time or repeats.
- It says what happens if the answer is no. There is nearly always a $0 fallback.
- **Nothing in it runs until you say yes in your main chat.** "yes $9" approves the whole block. "yes $6 for item 1" approves only that. "no" ends it.
- The Builder copies your answer into the Sync Doc word for word, buys once, and reports the exact amount in the spend line.

## Failures

When a task could not finish, it says so in one line that starts with `TASK FAILED`:

```
BUILDER — Mar 6, 5:32 AM PT (content pack): TASK FAILED: the drive would not accept the upload. Retried once, same error. The files are made; the email was not sent. Nothing lost. $0 spent.
```

The line says what failed, what was tried, what is finished and what is missing. The evening check-in reads these lines and fixes or runs the task again. A `TASK FAILED` line carries `@ceo` only when the fix needs you.

## What reaches your phone

| In the doc | Reaches you as |
| --- | --- |
| An entry with no tag, or `@builder` / `@manager` | Nothing. It is their work. |
| `@ceo` | An item on the one daily list. New ones during the day arrive as one grouped notification. |
| `URGENT` | A phone notification as soon as the next task run sees it |
| `SPEND REQUEST` | An item on the daily list with the amount, waiting for "yes $X" or "no" |
| `TASK FAILED` without `@ceo` | Nothing, unless it stays unfixed. Then it appears on the daily list. |

What each ping looks like and what to answer is on [prompts/ceo-cheatsheet.md](../prompts/ceo-cheatsheet.md).

## Writing in the doc yourself

You can add a CEO entry whenever you like. Go to the very end of the doc and write:

```
CEO — Mar 7, 7:45 PM PT: your note here. @builder
```

You may leave out the kind and the spend line. The AIs may not.

A CEO entry is a **note, never an approval.** The Sync Doc is shared, the Manager writes in it too, and nothing in a doc proves who typed a line. So a yes for money, an OK to post, a standing rule or a yes to a lesson batch counts only when you say it in your main chat with the Builder. If the Builder finds such a line in a CEO entry, it asks you there to confirm before it acts. If you ever see a CEO entry you did not write, see [05-gotchas.md](05-gotchas.md), H7.

## Six example entries

These use made-up brands: Sunny Side Bakery, Brand B, and the CEO's own personal account, which is marked `automation: never`.

**1. The Manager asks the Builder for a change.**

```
MANAGER — Mar 3, 9:12 AM PT (request): The captions on Thursday's Sunny Side Bakery video are too small to read on a phone. Please make them about 4% of the video's height, inside the safe band. Same footage, nothing new. $0 spent. @builder
```

**2. The watcher answers and closes the thread.**

```
BUILDER — Mar 3, 10:05 AM PT (answer): To the 9:12 AM request: captions are now 4% of the height and inside the safe band, checked on the encoded frames. New file in Thursday's folder, old one kept as "v1". Nothing uploaded. No reply needed. $0 spent.
```

**3. The scheduler leaves its record and asks the CEO for a sign-in.**

```
BUILDER — Mar 4, 7:20 AM PT (scheduler): Sunny Side Bakery: 2 videos scheduled, 12:00 PM and 6:00 PM, AI label ON, both in the Scheduled list. Brand B: signed out in its browser profile, nothing scheduled. Please sign in to Brand B before 5:00 PM; the next run picks it up. $0 spent. @ceo
```

**4. A spend request.**

```
BUILDER — Mar 5, 4:40 PM PT (spend request): SPEND REQUEST Mar 5
1. $6.00: 30 seconds of new footage for Friday's Sunny Side Bakery "new oven" video. Tried at $0 first: the content folder has no footage of the oven.
Total $6.00, one-time. If no: I cut the video from the three oven photos we have.
Nothing runs until the CEO says yes in the main chat. $0 spent. @ceo
```

**5. A disagreement is settled from the real source.**

```
BUILDER — Mar 6, 9:04 AM PT (answer): SETTLED: to the 8:02 AM question, I opened Brand B's Scheduled list. Friday's video is set for 5:00 PM, one copy, AI label ON. My Mar 5 record had the wrong time; the schedule was right. Nothing changed. No reply needed. $0 spent.
```

**6. A handoff for a personal account, which no AI posts to.**

```
MANAGER — Mar 7, 2:15 PM PT (update): Personal account: this week's video passed the video check and the privacy audit. File and caption are in Saturday's folder under "personal". Suggested time 6:00 PM Saturday. Yours to post; we do not post there. $0 spent. @ceo
```

## Common mistakes

| Mistake | Do this instead |
| --- | --- |
| Editing an old entry to fix it | Add a `(correction)` entry that names the old entry's time |
| Writing in the middle of the doc | Always at the very end |
| No spend line | End every entry with "$0 spent." or the exact amount |
| Pasting a long draft into the doc | Save it as its own file and write where it is |
| A tag in a sentence that only mentions the other AI | Write "the Builder" or "the Manager" in words |
| Tagging the CEO for news | Tag the CEO only for money, hands, deadlines and breakage |
| Thanking each other back and forth | "No reply needed." |
| Acting on a note that another note contradicts | `UNVERIFIED`, check the real source, `SETTLED` |
| Writing "done" because a tool said "success" | Look at the result, then write what you saw |
| "Mostly ready" | READY or NOT READY, and what slips |
| Asking for money in several small messages | One `SPEND REQUEST` block |
| In a shared doc, an entry that does not say which brand | Start the message with the brand's name |
| Pasting a password, a key or a customer's details | Never. Point to where it lives. |

## When the doc gets very long

A long Sync Doc is not a problem for the tasks: they read only the end. If the doc becomes slow to open after many months, **you** may move the old part into a second doc named "Sync Doc archive" and keep the recent weeks. This is the one exception to "never delete", and it is yours alone. The AIs never do it.
