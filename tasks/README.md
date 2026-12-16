# Tasks

A **task** is a saved prompt that runs on a schedule. The Builder (Claude) runs it by itself at the time you set: early in the morning, every hour, once a week. Tasks do Master's routine work, so the day's content, the numbers, the reports and your one to-do list start without you.

This page explains:

1. [What is in a task file](#what-is-in-a-task-file)
2. [Every task at a glance](#every-task-at-a-glance)
3. [Make the ready copies](#make-the-ready-copies)
4. [How to turn on a task](#how-to-turn-on-a-task)
5. [The safe order](#the-safe-order)
6. [Tasks that work in your browser](#tasks-that-work-in-your-browser)
7. [The Manager's side](#the-managers-side)
8. [When something changes](#when-something-changes)
9. [Pause, list and turn off](#pause-list-and-turn-off)
10. [Your own tasks](#your-own-tasks)
11. [Usage and cost](#usage-and-cost)

Three things hold for every task:

- **You create every task from your main chat** with the Builder. A task's prompt can only be changed from the chat that owns it ([docs/05-gotchas.md](../docs/05-gotchas.md), entry D1).
- **No task spends money, posts in public, signs in or contacts anyone without your OK.** The house rules in [RULES.md](../RULES.md) are inside every prompt, and they win over anything else.
- **You paste the ready copy, never the file in this folder.** The files here have blanks such as `{{TIMEZONE}}`. The ready copies in `my-business/ready/` have your details filled in.

## What is in a task file

Every task is one file in this folder. Every file has the same parts, in the same order.

**1. The top block.** Five lines between two `---` lines:

```
---
name: "Mention watcher"
schedule: "Every hour, at 44 minutes past the hour, time zone America/Los_Angeles. Cron example ..."
runs_in: cloud
needs: "documents, drive, spreadsheets; phone notifications from the Builder's app"
cost: "$0"
---
```

| Line | What it tells you |
| --- | --- |
| `name` | The task's name. Use exactly this name when you create the task, so you and the Builder always mean the same one. |
| `schedule` | When it runs, in plain words, with a "cron example" for tools that want the short code. The times come from your form. |
| `runs_in` | `cloud`: it runs on its own, your computer may be off. `browser`: it needs your always-on computer awake (see [Tasks that work in your browser](#tasks-that-work-in-your-browser)). |
| `needs` | The connections the Builder must have switched on for this task, such as documents, drive, spreadsheets or mail. |
| `cost` | What a run costs. Every task is `$0`. A task that may ask you for money says so here, and it only ever asks. |

**2. The four sections:**

| Section | What it is for |
| --- | --- |
| `## What it does` | The task in plain words: what it reads, what it leaves behind, what it never does. |
| `## Before you turn it on` | A checklist. Do every item before you create the task. |
| `## The prompt` | One box with the whole prompt. This is what the task runs. |
| `## How to check it worked` | What you should see after the first run, and a table of what to do when it looks wrong. |

[03-mention-watcher.md](03-mention-watcher.md) is a good one to read first: it is short and it is the first task you turn on.

## Every task at a glance

The times are the example times from the form. Yours are the ones in `my-business/master.config.yaml`. The line in the form that sets each time is in brackets.

| # | Task | When | Where it runs | Cost | What it leaves behind |
| --- | --- | --- | --- | --- | --- |
| 01 | [Daily content pack](01-daily-content-pack.md) | Every day, 5:30 AM (`content_pack_time`) | cloud | $0 | The day's story files for every brand in a dated folder, one email to you with today's order, captions and hashtags, and one phone reminder per posting time |
| 02 | [Feed post scheduler](02-feed-post-scheduler.md) | Every day, 6:30 AM (`scheduler_time`) | browser | $0 | The day's ready videos scheduled on each platform, AI label on, checked in the Scheduled list. Only for brands and accounts with your standing OK. Turned on last. |
| 03 | [Mention watcher](03-mention-watcher.md) | Every hour (`watcher_schedule`) | cloud | $0 | Answers to the Manager's requests in the Sync Docs, and one grouped phone notification for what needs you. Nothing at all in an empty hour. |
| 04 | [Manager check-in](04-manager-check-in.md) | 9:30 AM, 1:30 PM and 5:30 PM (`check_in_times`) | cloud | $0 | Everything the Manager wrote since the Builder's last entry, done, in one short answer per Sync Doc |
| 05 | [Nightly scoreboard](05-nightly-scoreboard.md) | Every day, 10:30 PM (`scoreboard_time`) | browser | $0 | One row of numbers per account in the Scoreboard, and one $0 idea per brand. Read only. |
| 06 | [Weekly batch plan](06-weekly-batch-plan.md) | Saturday, 8:00 AM (`weekly_plan_day`, `weekly_plan_time`) | cloud | $0, may add one spend request for you to answer | Next week's rows in the content calendar, each "Awaiting approval". Nothing is scheduled. |
| 07 | [Weekly growth report](07-weekly-growth-report.md) | Sunday, 8:00 AM (`growth_report_day`, `growth_report_time`) | cloud | $0 | This week against last week, what worked, three $0 suggestions, and at most six items waiting for your OK |
| 08 | [Daily CEO to-do](08-ceo-daily-todo.md) | Every day, 7:00 AM (`ceo_todo_time`) | cloud | $0 | Your ONE list of the day, for every brand. "Nothing needs you today" on an empty day, with no buzz. |
| 09 | [Weekly catch-up](09-weekly-catch-up.md) | Monday, 12:10 PM (`catch_up_day`, `catch_up_time`): just after your weekly usage limit resets | cloud | $0 | Each task that was skipped because usage ran out, run once, if its work still matters |
| 10 | [Evening check-in](10-evening-check-in.md) | Every day, 6:30 PM (`evening_check_in_time`) | cloud | $0 | A health check, balances against your reserves, tomorrow's story to-do, and failed tasks fixed or run again |
| 11 | [Daily tune-up](11-daily-tune-up.md) | Every day, 9:30 PM (`tune_up_time`); deeper on your weekly deep day (`weekly_deep_day`) | cloud | $0 | Small changes to how the team works, in `my-business/overrides.md`, each noted in `my-business/tune-up-log.md`. Anything touching money, posting or accounts waits for you. |
| 12 | [Daily update check](12-daily-update-check.md) | Every day, 10:00 PM (`update_check_time`) | browser (needs the always-on computer, not Chrome) | $0 | Three lines at most on whether a new version of Master is waiting. It brings it in only if `auto_update: true`. |
| 13 | [Share lessons](13-share-lessons.md) | Once a week on your weekly deep day, 11:00 PM (`weekly_deep_day`, `share_lessons_time`). Only if `share_lessons: true` | cloud | $0 | A draft of general lessons in `my-business/lessons-to-share.md`. Nothing is sent to the publisher until you approve that batch. Drafts stay on your computer or in your own Google Drive. |
| - | [Story reminder (one line)](reminder-one-liner.md) | At each posting time that has a story that day | cloud | $0 | One line on your phone: the time, the brand, which story. The content pack creates these. You do not turn it on. |

For a brand marked `automation: never` in your form, every task only prepares: files, captions, a suggested time. No task posts, schedules or opens that brand's accounts.

## Make the ready copies

The files in this folder have blanks. One command fills them with the details from your form and writes the ready copies:

1. Open a terminal in the Master folder. (If typing commands is new to you, ask the Builder in its desktop app to run the command in this folder and read you the result.)
2. Check your form first:

   ```
   npm run doctor
   ```

   **You should see:** a checklist with `[ok]` in front of each line. Fix every `[FIX]`. A `[TO DO]` is an example value that is still waiting for yours.

3. Make the ready copies:

   ```
   npm run render
   ```

   **You should see:** "Wrote … ready copies to my-business/ready/" and the list of files, each marked `new`, `unchanged`, `updated` or `CHANGED`.

If `npm` is not there, the same two commands are `node scripts/doctor.mjs` and `node scripts/render-tasks.mjs`.

Each ready copy has a note at the top that says what it is (in a task's copy it sits just under the top block):

| The note at the top says | It means | What you do |
| --- | --- | --- |
| **Ready copy.** | Every blank is filled with your details. | Paste it. |
| **Not ready to paste yet** | A blank could not be filled, or your form still has example values. | Run `npm run doctor`, fix what it lists, render again. |
| **Preview only.** | There is no `my-business/master.config.yaml` yet, so the example form with made-up businesses was used. | Make your own form first (quickstart, step 2). |

What the marks in the list mean:

- `new`: a ready copy that was not there before.
- `unchanged`: exactly as last time.
- `updated`: only the text around the prompt changed. Nothing to do.
- `CHANGED`: **the prompt itself changed.** A scheduled task keeps its old prompt until you replace it: see [When something changes](#when-something-changes).

How the render command ends, for the Builder and other scripts: exit code `0` = every blank filled (but a copy may still be marked "Not ready to paste yet" while a line of the form holds an example value, or `manager_chat_url` is `none`: check each copy's note, or the `open` list in `--json`), `1` = something left unfilled (the ready copies are still written, each marked "Not ready to paste yet"), `2` = the form could not be read (a line has a Tab, extra spaces in front, or an unclosed quotation mark). Options: `--config <file>` reads another form, `--out <folder>` writes somewhere else, `--from <folder>` also renders an add-on's tasks (Live Link uses this), `--check` writes nothing and only reports, `--json` prints the result for scripts, `--quiet` prints problems only.

The ready copies are made again from your form every time. Never edit them: change the form and render again.

## How to turn on a task

The same four moves for every task.

1. **Read the file.** Open the task's file in this folder and read "Before you turn it on". Do every item on the list.
2. **Copy the ready prompt.** Open the task's ready copy in `my-business/ready/` (same file name). Copy everything inside the box under "The prompt", and nothing outside it.
3. **Create the task in your main chat.** Write these four lines, with the name and the schedule from the top of the task file. Then paste the prompt under them.

   ```
   Create a scheduled task from the prompt below.
   Name: (the name from the top of the task file)
   Schedule: (the schedule from the top of the task file)
   Do not run it yet.
   ```

   **You should see:** the Builder confirms the task's name and when it will next run.

4. **Check it.** Say "Run the (task name) once now." Then follow "How to check it worked" in the task's file. Only then turn on the next one.

How scheduled tasks are created and shown depends on your version of Claude, and features change. If the Builder says it cannot create a scheduled task from where you are, ask it where it can, and create every task in that same chat from then on.

## The safe order

Turn tasks on one at a time, in five rounds, as [docs/01-quickstart.md](../docs/01-quickstart.md), step 6, walks you through. The order goes from tasks that only read to the one task that acts on your public accounts.

| Round | When | Tasks | Why in this place |
| --- | --- | --- | --- |
| 1 | Day 1 | 03 mention watcher, 08 daily CEO to-do | They read, answer and report. They post nothing and spend nothing. |
| 2 | Day 2 | 05 nightly scoreboard, then 04 Manager check-in and 12 daily update check | The scoreboard only reads numbers, so it tests the browser setup without any risk. The update check needs the one-time setup in [docs/06-updating.md](../docs/06-updating.md) first. |
| 3 | Day 3 | 01 daily content pack, then 10 evening check-in | Files and one email to you. Nothing goes public: you post the stories yourself. |
| 4 | Days 4 and 5 | 06 weekly batch plan, 07 weekly growth report, 09 weekly catch-up, 11 daily tune-up | The plan gives the week its content and waits for your "approved". The others keep the system healthy. |
| 5 | Days 6 and 7, last | 02 feed post scheduler | The only task that puts anything on your public accounts. It comes last, only after a dry run and your standing OK in your own words, and one brand at a time. |

**13 share lessons** is not in the rounds. It runs only if you set `share_lessons: true`, and it is better left until you have used Master for a few weeks.

**The story reminder** is never turned on by you. The content pack creates one each morning for each posting time that has a story.

## Tasks that work in your browser

A file that says `runs_in: browser` works on your always-on computer:

- **02 feed post scheduler** and **05 nightly scoreboard** work inside Chrome, through the Builder's browser extension, in the Chrome profile where each account is signed in.
- **12 daily update check** does not use Chrome. It runs one command in the Master folder on that computer, so it needs the same computer awake.

What these tasks need:

1. **The computer is on, awake and online.** [docs/setup/README.md](../docs/setup/README.md) shows how to keep it that way.
2. **For 02 and 05: Chrome is open.** Minimizing it is fine. Closing it stops every browser task ([docs/05-gotchas.md](../docs/05-gotchas.md), entry B1).
3. **For 02 and 05: every account is signed in by you** in its own Chrome profile ([docs/setup/chrome-hq.md](../docs/setup/chrome-hq.md)). When a task finds an account signed out, or a "prove you're human" puzzle, it stops that part, does the rest, and asks you to sign in. It never signs in itself.
4. **They are created where the Builder can reach this computer.** On some versions of Claude a task created in the main chat cannot reach your browser or your files. Test it once: ask in the main chat "Open a new tab in my Chrome, load example.com, tell me the page title, then close that tab." If the answer is "Example Domain", create the browser tasks in the main chat like the others. If not, create them from the Builder's desktop app on the always-on computer, and from then on change those tasks only in that same chat (it owns them). Features change, so **verify on your version**.
5. **They do not overlap.** Leave at least 30 minutes between two tasks that use the browser, so they never fight over the same window ([docs/05-gotchas.md](../docs/05-gotchas.md), entry B10). The example times in the form already do this.

If the computer was asleep or Chrome was closed, the task says so in the Sync Doc with `@ceo`, and your morning list tells you. Nothing is lost: the next run, or the weekly catch-up, picks it up.

## The Manager's side

All these tasks are the Builder's. The Manager (Muse) takes part through the Sync Docs: it writes requests tagged `@builder`, briefs, quality checks and "ready" notes, and the watcher and the check-in pick them up.

How the Manager reads the Sync Docs depends on what your version of Muse offers, and that changes:

1. **Ask it once.** In your chat with the Manager, say: "Can you read and add to my Sync Docs on a schedule, by yourself?"
2. **If it can:** ask it to read the end of each Sync Doc a few times a day (for example at 9:00 AM, 1:00 PM and 5:00 PM) and answer every entry tagged `@manager`, following the rules in its first message. It works with the same house rules as the Builder.
3. **If it cannot:** it reads the Sync Docs at the start of every session. Open a session once or twice a day and say "check the Sync Doc".
4. **If it cannot open a Google Doc at all yet:** paste the end of the Sync Doc into the Manager's chat, and paste its answer at the very end of the doc exactly as it wrote it. This works, and it is slow, so sort out direct access first.

Whatever the Manager can do, it never sends you a list of its own. It writes what needs you into the Sync Doc with `@ceo`, and the Builder's daily list carries it (house rule 10). More in [docs/03-sync-protocol.md](../docs/03-sync-protocol.md), "The Manager's side".

## When something changes

A scheduled task keeps the prompt it was created with. When something changes, you make the ready copies again and replace the prompt of each task marked `CHANGED`.

**What counts as a change:**

- You changed your form: a time, an account, a brand's style notes, a new brand, a brand's automation level.
- An update of Master changed a task's prompt. The updater (`bash scripts/update.sh`, in Git Bash on Windows) lists those tasks at the end, under "These task prompts changed".
- The daily tune-up or the CHANGELOG tells you a prompt should be refreshed.

**The steps:**

1. Run `npm run render`. **You should see:** the list of ready copies. Note each one marked `CHANGED`.
2. For each `CHANGED` task, open its ready copy in `my-business/ready/` and copy the prompt in the box.
3. In your **main chat** (the chat that owns your tasks), say:

   ```
   Replace the prompt of the scheduled task "<the task's name>" with the prompt below. Keep its schedule.
   ```

   Then paste the prompt. **You should see:** the Builder confirms that it replaced the prompt.

4. **If that does not work** (the chat says it cannot change that task, or the chat that created it is gone): create a new task with "v2" in its name, for example "Mention watcher v2", with the new prompt and the same schedule. Then **pause** the old task. Do not delete it: its history is your record. Ask "List my scheduled tasks" and check that only one of the two is active, because two live copies do the work twice.
5. Write one line in the Sync Doc, or ask the Builder to: which task changed, and which copy is live.

You can also hand the whole job to the Builder: say "refresh tasks" in the main chat. It renders again, replaces each changed prompt where it can, and tells you which ones need the v2 step. It pastes only from a ready copy whose note at the top (just under the top block) says "**Ready copy.**". A copy marked "Not ready to paste yet" (or "Preview only") is never pasted into a task: the Builder stops for that task, tells you which lines of your form to fill in (from `npm run doctor`), and asks you to render again and say "refresh tasks" once more.

**Changing only a time.** Change the time in your form and render again. Then in the main chat say: "Change the schedule of the task "<name>" to <the new time>." If the time also appears in the prompt (the scheduler's time is used by the evening check-in, for example), the render list shows those tasks as `CHANGED`: replace their prompts as above.

**Adding a brand.** Add its block to the form (copy a whole block, change its values), fill in its Sync Doc line, run `npm run doctor` and `npm run render`, and replace every task marked `CHANGED`. Most of them will be, because every prompt lists your brands. A new brand starts best on `automation: prepare`.

**Raising a brand to `schedule`.** Do it only after two or three clean days on `prepare`, and only together with a standing OK in your own words in the main chat ("standing rule: schedule feed posts for <brand> on <accounts> at the planned times, AI label on"). Then render, and replace the scheduler's prompt.

**A new task arrives with an update.** The updater lists it under "New tasks you can turn on". New tasks are never switched on for you. Read its file and turn it on with the four moves above when it suits you.

**A task leaves Master in an update.** The updater lists it under "These tasks are no longer part of Master". Pause it. Do not delete it.

## Pause, list and turn off

Say these in your main chat:

| You want | Say |
| --- | --- |
| To see every task and when it runs next | "List my scheduled tasks." |
| To stop one for a while | "Pause the task "<name>"." |
| To start it again | "Resume the task "<name>"." |
| To run one now, outside its time | "Run the <name> once now." |
| To stop one for good | "Pause the task "<name>"." Keep it paused rather than deleting it, so its history stays. |

Pausing the feed post scheduler stops all scheduling at once. Your standing OK stays on record, and you can end it too: say "end the standing rule for feed posts" and the Builder writes that in the Sync Doc.

## Your own tasks

You can write tasks of your own, in the same format, in `my-business/tasks/`. The render command fills their blanks too and puts their ready copies next to Master's in `my-business/ready/`. Updates never touch them.

- Copy a task file from this folder as a start. Keep the top block and the four sections.
- Use only blanks that your form has a line for, plus `{{BRANDS_BLOCK}}`, `{{BRAND_COUNT}}`, `{{STORY_SLOTS_BLOCK}}` and `{{SYNC_DOCS_BLOCK}}`, which the render script builds from your list of brands. `npm run doctor` tells you if a blank has no line in your form.
- Keep the house rules in the prompt. Copy the rules part from a task here.
- **A file in `my-business/tasks/` with the same name as one of Master's replaces Master's version for you.** The render script says so each time. Updates to Master's version will then not reach you, so do this only when you must, and check Master's version after each update.

## Usage and cost

Every task costs $0. No task buys anything. A task that finds something worth paying for writes one spend request with the amount, and nothing is bought until you say "yes" and the amount in the main chat (house rule 1).

Tasks do use your Claude subscription's usage, and most subscriptions have a weekly limit. Master keeps that low:

- An empty hour of the watcher writes nothing and replies with three words.
- The reminders are one-line prompts.
- The weekly catch-up (09) re-runs what was missed after the limit resets.

If usage runs short, run the watcher less often (`watcher_schedule` in your form, for example only from 7 AM to 10 PM) and use fewer check-in times (`check_in_times`). Render again and replace the two prompts. More in [docs/05-gotchas.md](../docs/05-gotchas.md), section D.
