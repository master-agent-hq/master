# Your phone: pings, quiet hours and the posting-times list

**Time:** 15 to 20 minutes. **Who does it:** you, the CEO.

Your phone is how Master reaches you. This guide makes sure the few pings that matter get through, that nothing else does, and that your phone holds a list of the fixed posting times.

Phone menus differ by model and version. Where a path may differ on yours, the step says **verify on your version**. The search box at the top of your phone's Settings finds every setting by name.

## What you will have at the end

- The Claude app on your phone, signed in, allowed to notify you.
- Quiet hours that let the Builder's pings through, on your terms.
- A reminders list with your fixed daily posting times, each repeating every day.
- A clear picture of what each kind of ping means and what to do with it.

---

## Part 1: The apps to have on the phone

- [ ] **The Claude app** (the Builder). Install it from your phone's app store and sign in yourself. This is where your main chat and the notifications live.
- [ ] **Your email app**, signed in to the mailbox that receives the morning email from the content pack.
- [ ] **Each social platform's own app**, signed in to the right accounts. Stories and other posts that only a person may make are posted from here.
- [ ] **The remote-access app** from [remote-access.md](remote-access.md).
- [ ] Optional: **the Manager's app**, if Muse offers one for your phone and you like to chat with it there. Master does not need it on the phone.

## Part 2: Let the Claude app notify you

### On an iPhone

1. Open **Settings**.
2. Tap **Notifications**.
3. Tap **Claude** in the list of apps.
4. Turn **Allow Notifications** on.
5. Tick all three: **Lock Screen**, **Notification Center** and **Banners**.
6. Turn **Sounds** on.
7. Optional: set **Banner Style** to **Persistent**, so a ping stays on screen until you tap it.
   You should see: Claude in the Notifications list, with words such as "Banners, Sounds" under its name.

### On an Android phone

1. Open **Settings**.
2. Tap **Notifications**, then **App notifications** (**verify on your version**; on some phones it is **Apps > Claude > Notifications**).
3. Find **Claude** and switch its notifications on.
4. Tap into it and make sure every kind of notification it lists is on, with sound.
   You should see: the Claude switch on.

### Inside the Claude app

1. Open the Claude app and go to its **Settings**.
2. If you see a **Notifications** section, switch on the notifications for finished tasks and new replies (**verify on your version**).

The Builder's app decides how its notifications look and when they are sent, and that can change with new versions. If pings stop arriving after an app update, come back to this part first.

## Part 3: Quiet hours that let the right pings through

Phones have modes that silence everything: **Sleep** and **Do Not Disturb** on iPhone (Apple calls them "Focus"), **Do Not Disturb** and **Bedtime** on Android. If the Claude app is not on the allowed list, its pings wait silently until the mode ends.

### Decide first

| Mode | Our suggestion | Why |
| --- | --- | --- |
| Daytime modes (Work, Do Not Disturb, Driving) | **Allow the Claude app** | Posting reminders and sign-in requests arrive during the day. A silenced reminder is a missed posting slot. |
| Sleep | **Your choice** | The original setup allowed it, so that an `URGENT` ping could wake the CEO. If you prefer not to be woken, leave it out. Nothing breaks: an urgent item simply waits for the morning. |

Master is built to be quiet at night. The early tasks run while you sleep and leave their results for the morning. If something buzzes you at night more than once in a blue moon, that is a fault to fix, not something to get used to.

### On an iPhone

1. Open **Settings**.
2. Tap **Focus**.
3. Tap the mode you want to change, for example **Do Not Disturb** or **Sleep**.
4. Under **Allow Notifications**, tap **Apps**.
5. Tap **Add** and choose **Claude**.
   You should see: Claude in the list of allowed apps for that mode.
6. Repeat for each mode you decided on.

### On an Android phone

1. Open **Settings**.
2. Tap **Notifications**, then **Do Not Disturb** (on newer versions: **Modes**) (**verify on your version**).
3. Open **Apps** or **App notifications** inside it.
4. Add **Claude** to the apps that may interrupt.
   You should see: Claude listed as allowed.
5. If you use **Bedtime mode**, decide the same way for it.

## Part 4: The posting-times list

### Why the times are fixed

Master uses **the same posting times every day**. The content pack names each file by its time slot, the morning email lists the day in that order, and the reminders use the same times. Because the times never move, a list on your phone that repeats daily always matches. You never have to work out which file goes when.

The tested setup used ten slots. These are example times; yours come from your own config file, `my-business/master.config.yaml`.

| Slot | Example time | Reminder text |
| --- | --- | --- |
| 1 | 8:45 AM | 8:45 story |
| 2 | 10:45 AM | 10:45 story |
| 3 | 12:15 PM | 12:15 story |
| 4 | 12:30 PM | 12:30 story |
| 5 | 12:45 PM | 12:45 story |
| 6 | 3:45 PM | 3:45 story |
| 7 | 5:45 PM | 5:45 story |
| 8 | 7:15 PM | 7:15 story |
| 9 | 7:30 PM | 7:30 story |
| 10 | 7:45 PM | 7:45 story |

You choose how many slots you use. Fewer slots means fewer reminders and fewer minutes a day.

The slots are shared by all your brands. Adding a brand does not have to add a slot: the content pack decides which brand's card goes into which slot that day, and names the file after the slot and the brand, for example "8-45 brandA 1.png". Cards beyond the slots are marked "spare, post any time".

Keep the reminder text to the **time only**. Which brand and which card belongs to a slot can differ from day to day. The morning email's "Today's order" table tells you that.

### Why two reminders for the same slot

For each posting time you may get two nudges:

1. **A one-line ping from the Builder**, which names the story and the brand for that slot today. It comes from a small one-time task ([tasks/reminder-one-liner.md](../../tasks/reminder-one-liner.md)).
2. **Your phone's own repeating reminder**, set up below.

The second one is the safety net. It rings even on a day when the Builder's ping does not arrive, for example when the weekly usage limit has run out. If two nudges per slot is too much once things run smoothly, mute the list's alerts and keep the list as a reference. Do not delete it.

### Make the list on an iPhone

1. Open the **Reminders** app.
2. Tap **Add List**.
3. Name it **Story posts** and tap **Done**.
   You should see: an empty list called Story posts.
4. Tap **New Reminder** and type the text for slot 1, for example `8:45 story`.
5. Tap the **(i)** next to the reminder (or **Details**).
6. Turn **Date** on and choose today.
7. Turn **Time** on and set the slot's time. Check AM or PM.
8. Tap **Repeat** and choose **Daily**.
9. Tap **Done**.
   You should see: the reminder with its time and a small "Daily" under it.
10. Repeat steps 4 to 9 for every slot.
    You should see: one reminder per slot, each marked Daily.

**Verify on your version:** the names "Details", "Date", "Time" and "Repeat" may sit in slightly different places.

### Make the list on an Android phone

Use any app that can repeat a reminder daily at a set time. Two that come with most phones:

- **Google Tasks:** make a list called "Story posts", add one task per slot, set its date and time, and set it to repeat **daily**.
- **The Clock app:** make one alarm per slot, give it the label from the table, and set it to repeat **every day**.

You should see: one entry per slot, each repeating daily (**verify on your version**).

### When you change your posting times

Change them in **both places on the same day**:

1. In your config file, then ask the Builder in the main chat to refresh the tasks. [tasks/README.md](../../tasks/README.md) explains how.
2. In the list on your phone.

If only one of the two changes, the reminders and the file names stop matching. That mismatch is exactly what the fixed slots exist to prevent.

## Part 5: What each kind of ping means

Master is designed so that you hear about three things only: **money, things that need your hands, and deadlines.** Here is everything that can reach your phone.

| What arrives | What it means | What you do | How soon |
| --- | --- | --- | --- |
| **The morning email** from the content pack, with a "Today's order" table, buttons to save each file, and a caption and hashtags per story | Today's stories are ready | Nothing yet. This is the menu for the day. Keep it handy. | Read it when you get up |
| **The daily list**: one short list from the Builder. A ⏰ marks anything due within 48 hours. | Everything only you can do today and in the next 7 days: posting times, posts waiting for your tap, sign-ins, money questions with amounts, deadlines | Read it. Answer what it asks with a word or two in the main chat. | In the morning, about 3 minutes |
| **"Nothing needs you today"** | A quiet day. The phone does not buzz for this. | Nothing | Whenever you look |
| **A posting reminder**: one line at a slot time, plus your phone's own reminder | It is time to post that slot's story | Open the morning email, find the slot, save the file, post it from the platform's app with its caption. Turn the platform's AI label on if the content is AI-made. | At that time, or at your next free minute |
| **An `@ceo` notification**: one grouped notification, however many items are inside | Something needs your hands or your OK: a sign-in, a code, a "prove you're human" puzzle, a tap to post, an approval | Open it and do the items. Sign-ins and puzzles: at the computer or through [remote access](remote-access.md). | By the due time each item names |
| **`URGENT`** at the start of a message | It cannot wait for tomorrow's list: customers are affected now, money is at risk, an account is locked or restricted, or something went out wrong | Look now if you can | As soon as you see it |
| **`SPEND REQUEST`**: one block listing each item with its amount and a total | The Builder is asking for money. Nothing in it runs until you answer. | Answer "yes" with the amount, or "no", in the main chat. No answer means nothing is spent. | When it suits you. It says what happens if the answer is no. |
| **Files for a brand marked `automation: never`** (for example your personal account), listed in the morning email like the others | The video or card and its caption are ready. No AI posts or schedules anything on that account. | Post it yourself from the platform's app, when you choose. | Your call |
| **An update note**: three lines from the daily update check, when a new version of Master is waiting | What is new, and whether anything needs you | Follow [docs/06-updating.md](../06-updating.md) when you have five minutes. | No rush |
| **A tune-up note**: a line or two from the daily tune-up, when a proposed change waits for your OK | The Builder found something that kept going wrong and proposes a fix that touches money, posting or accounts | Answer "approved" or "no" in the main chat. Changes that cost nothing and stay inside the house rules are made without asking, and reported. | When it suits you |
| **Weekly items**: next week's plan "Awaiting approval", the growth report | The week's planning and reading | Approve or change the plan. Read the report. | Once a week, in your own time |

The exact words to answer each of these with are on [prompts/ceo-cheatsheet.md](../../prompts/ceo-cheatsheet.md). How the tags work is in [docs/03-sync-protocol.md](../03-sync-protocol.md).

### What you should never get

- Two to-do lists on the same morning, one from each AI (house rule 10: one list).
- A separate buzz for every small item. `@ceo` items arrive grouped.
- Progress chatter, "all fine" messages or thank-yous.
- A request for a password, a code or your remote-access details. Nobody in this system needs them from you.
- A request to approve spending that names no amount.
- A message saying an AI signed in for you, or got past a "prove you're human" puzzle. That is never allowed (house rule 3). If you see one, say "stop" in the main chat and ask "why?".

If any of these happens, say so in the main chat: "That ping should not have reached me." The Builder fixes the task that sent it and notes it for the daily tune-up ([tasks/11-daily-tune-up.md](../../tasks/11-daily-tune-up.md)), so it does not come back.

### If you miss a posting slot

Post it late, or skip it. Both are fine. Do not post two slots' stories in one go to "catch up" unless the plan says so, and never delete a post to put it up again (house rule 9).

## Part 6: Test it

1. In the main chat, write: "Send me a test ping in two minutes that says exactly: Phone test."
   The Builder sets up a small one-time task for this, the same kind it uses for posting reminders. It costs next to nothing.
2. Lock your phone and put it down.
   You should see, about two minutes later: a notification from the Claude app on the lock screen, with sound.
3. Switch on your daytime quiet mode and ask for the test again.
   You should see: the ping still arrives.
4. Open your posting-times list.
   You should see: one entry per slot, each repeating daily, and the next one due later today.

If the test ping does not arrive, check Part 2, then Part 3, then make sure the phone is not in a low-power mode that holds notifications back.

## Troubleshooting

| What you see | Most likely cause | Fix |
| --- | --- | --- |
| No pings at all | Notifications for the Claude app are off | Part 2. |
| Pings arrive in a bunch, hours late | A quiet mode held them back | Part 3: add Claude to that mode's allowed apps. |
| The reminder says 8:45 but the file is named for another time | Posting times were changed in one place only | Part 4, "When you change your posting times". |
| Two different to-do lists arrive in the morning | Both AIs are sending a list | Tell the Builder: "One list only." See [docs/05-gotchas.md](../05-gotchas.md). |
| Reminders ring but no one-line ping from the Builder | The day's one-time reminder tasks were not created, or the weekly usage limit ran out | Use your own list for today. The daily list or the weekly catch-up will say what was skipped. |

Next: go back to [README.md](README.md) and run the final check.
