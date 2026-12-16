---
name: "Story reminder (one line)"
schedule: "One time only, at one posting time, time zone {{TIMEZONE}}. The daily content pack creates one each morning for every slot that has a story that day. If you prefer a fixed reminder that repeats every day, the cron example for 8:45 AM daily is: 45 8 * * *"
runs_in: cloud
needs: "phone notifications from the Builder's app. No connections."
cost: "$0"
---

# Story reminder (one line)

## What it does

This is the smallest task in Master. At a posting time it puts one line on your phone:

> Time to post: 8:45 AM · Sunny Side Bakery · New oven, first loaves. File and caption: this morning's email.

That is all it does. It opens nothing, reads nothing and writes nothing. Its whole prompt is "reply with exactly this line", so a run costs almost nothing. Ten of them a day do not add up to much, which a longer reminder prompt would ([docs/05-gotchas.md](../docs/05-gotchas.md), entry D4).

You do not turn this task on yourself. The daily content pack ([01-daily-content-pack.md](01-daily-content-pack.md)) creates one of these each morning for every slot that has a story that day, with the time, the brand and a short title already filled in. Each one runs once and is finished.

The same one-line pattern is good for any small ping you want from the Builder. For example, in the main chat: "Send me a test ping in two minutes that says exactly: Phone test."

**Why you may get two nudges for one slot.** This line from the Builder names today's brand and card. Your phone's own list of posting times rings as well ([docs/setup/phone.md](../docs/setup/phone.md), Part 4). The phone's list is the safety net: it rings even on a day when the Builder's reminders were not created, for example when the weekly usage limit ran out.

## Before you turn it on

Nothing to turn on. Check these once, so the reminders can reach you:

- [ ] The Claude app on your phone may notify you, also in your daytime quiet modes ([docs/setup/phone.md](../docs/setup/phone.md), Parts 2 and 3).
- [ ] The daily content pack is on. It is the task that creates these.
- [ ] Your list of posting times exists on your phone and repeats daily.

To make one by hand, say in the main chat: "Create a one-time task for today at" and the time, "phone notification on, with this prompt:" and paste the prompt below with the three parts in angle brackets filled in.

**If the content pack cannot create one-time tasks on your version of Claude**, there is a fixed way that still costs almost nothing. For each of your story slots, create one task from the main chat that repeats every day at that time, with the prompt below, and write only the time into the line: "Time to post: 8:45 AM story. File and caption: this morning's email." A fixed reminder cannot name today's brand or card. The "Today's order" table in the morning email tells you that. Create these only for the slots you really use, and pause them when you change your slots.

## The prompt

```
Story reminder for the CEO. Do nothing else. Use no tools, open no page, read no file.
Reply with exactly this one line and stop:
Time to post: <time> · <brand> · <short title of the card>. File and caption: this morning's email.
```

## How to check it worked

1. In the main chat, say: "Send me a test ping in two minutes that says exactly: Phone test."
2. Lock your phone and put it down.

You should see, about two minutes later, one notification from the Claude app with the words "Phone test".

On a normal day, after the content pack has run:

3. In the main chat, say "List my scheduled tasks."

You should see one one-time task per posting time that has a story today, each named "Story", the time and the brand. Tasks for times that have passed are finished.

4. At a posting time, look at your phone.

You should see one line: the time, the brand, a short title, and where the file is.

If something looks wrong:

| What you see | What it usually means | What to do |
| --- | --- | --- |
| No ping at a posting time, but the morning email arrived | The content pack could not create one-time tasks on your version, or the usage limit ran out | Use your phone's own list. The email's first line says when there are no pings that day. |
| The ping arrives late or in a bunch | A quiet mode on the phone held it back | Add the Claude app to that mode's allowed apps ([docs/setup/phone.md](../docs/setup/phone.md), Part 3) |
| The ping is long, or the Builder "does" something | The reminder was created with a different prompt | Tell the Builder in the main chat: "Reminders use the one-line prompt only." |
| A ping for a slot that has no story today | An old reminder from another day, or a pack that was changed after the reminders were set | Ignore it. If it repeats, "List my scheduled tasks" and pause what should not be there. |
| Dozens of finished one-time tasks in the list | Each day adds a few | They are finished and cost nothing. Clear them out when you like, or ask the Builder to. |
