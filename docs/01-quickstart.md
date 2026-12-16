# Quickstart: install Master, step by step

**Want help?** Claude can walk you through all of this and do the file and command work: open [START-HERE.md](../START-HERE.md). This page is the same setup by hand.

This is the whole install path, in order. Every step says what to do and what you should see when it worked. Do not go on until you see it.

**Time.** About an hour today for one or two businesses, closer to an hour and a half for four. Today you finish steps 1 to 5 and switch on the first two tasks. The rest of step 6 is spread over your first week on purpose, so that each task proves itself before the next one starts.

**Cost.** Nothing on this page spends money. If an AI asks to spend anything during setup, the answer is "no".

## Three ground rules while you install

1. **You sign in everywhere.** Every account, every app, every connection. The AIs never sign in, never type a code and never solve a "prove you're human" puzzle (house rule 3).
2. **No passwords, keys or codes in the form, in a chat or in a document.** Account names are fine. They are public anyway.
3. **One step at a time.** If you do not see what a step says you should see, stop and look at [If something does not look right](#if-something-does-not-look-right) at the end of this page.

## Before you start

Tick these off. The details for each are in [setup/accounts-checklist.md](setup/accounts-checklist.md).

- [ ] Your own Claude subscription, with scheduled tasks and the browser extension. Check what your plan includes: plans and features change.
- [ ] Your own Muse subscription.
- [ ] The computer that will stay on, plugged in, with Chrome installed.
- [ ] One Google account for the shared documents.
- [ ] The social accounts of each business, and your way to sign in to them.
- [ ] Your phone, with the Claude app.
- [ ] Node.js (version 18 or newer) and Git installed on the computer. Part 4 of the accounts checklist shows where to get them and how to check.

### Get Master onto the computer

1. Master is free and public. Its address is https://github.com/master-agent-hq/master . You do not need an invitation, and you do not need a GitHub account to copy it.
2. On the always-on computer, open a terminal. On Windows: press the Windows key, type `Git Bash`, press Enter (Git Bash came with Git; use it for the commands in Master, so that every command works in the same window. Lines that start with `bash scripts/` need it. `npm run update` and `npm test` also work in any other terminal). On a Mac: open the Terminal app.
3. Go to the folder where Master should live, for example your Documents folder: type `cd ~/Documents` and press Enter.
4. **Optional: sign this computer in to GitHub, yourself.** The repository is public, so you can skip this step. Do it only if you want to keep your own copy of Master on GitHub. A small free tool from GitHub, called GitHub CLI, does this through your own browser:
   1. Install it from cli.github.com, typed by hand. Accept the installer's standard choices. Then close the terminal, open a new one, and type `cd ~/Documents` again.
   2. Type `gh auth login` and press Enter. Answer its questions with the arrow keys and Enter: **GitHub.com**, then **HTTPS**, then **Yes** when it asks whether to sign Git in with your GitHub account, then **Login with a web browser**.
   3. It shows a one-time code and opens your browser. Sign in to GitHub yourself, type the code in the browser, and approve.

   **You should see:** in the terminal, a line saying you are logged in as your GitHub account name. If it did not ask about signing Git in, type `gh auth setup-git` and press Enter. Screens and questions of this tool change, so verify on your version. This sign-in is the one step no AI may do for you (house rule 3), and it is remembered.

5. Type the line below and press Enter.

   ```
   git clone https://github.com/master-agent-hq/master master
   ```

   If the terminal asks for a "Username for 'https://github.com'" or a password instead, press Ctrl+C and check the address: a public repository never asks for a sign-in. Never type your GitHub password there.

6. Type `cd master` and press Enter. Keep this terminal window open. Every command on this page is typed here.

**You should see:** a folder called `master` that contains `README.md`, `RULES.md` and folders named `docs`, `tasks`, `skills`, `prompts`, `scripts` and `my-business`.

If typing commands is new to you, you can ask Claude in its desktop app to run a command in this folder and read you the result. Every sign-in stays yours. How this folder stays connected for updates is in [06-updating.md](06-updating.md).

## Step 1. Make the computer stay on

Time: 10 to 15 minutes today. The full machine setup takes longer and is on your first-week checklist.

1. Open the guide for your computer: [setup/windows-always-on.md](setup/windows-always-on.md) or [setup/mac-always-on.md](setup/mac-always-on.md).
2. Do **Parts 1 to 3** now: never sleep while plugged in, the lid, and the network.
3. Plug the computer in and leave it plugged in.
4. Open Chrome and leave it open. Minimizing it is fine. Closing it stops the browser work.

**You should see:** the sleep setting shows "Never" while plugged in, and Chrome is open.

The reason this comes first: some tasks run inside Chrome on this computer. If the computer sleeps, they wait. [setup/README.md](setup/README.md) explains which tasks need the computer and which do not.

## Step 2. Fill in the form and let a script check it

Time: 20 to 30 minutes. This is the one place where you tell Master about your businesses. A script later writes these details into every prompt.

### 2a. Make your copy of the form

1. In the `master` folder, find the file `master.config.example.yaml`.
2. Copy it into the folder `my-business` and name the copy `master.config.yaml`.

**You should see:** a file `my-business/master.config.yaml`. The example file is still where it was. You only ever change your copy: updates replace the example and never touch `my-business/`.

### 2b. Make the three shared things the form asks about

The form asks where your content folder and two spreadsheets live. Make them now, in the Google account you chose for the shared work.

1. **The content folder.** In Google Drive choose New, then New folder. Name it "Master content". Open the folder.
2. **The content calendar.** In Google Sheets start a blank spreadsheet. Choose File, then Import, then Upload, and pick `templates/content-calendar.csv` from the `master` folder. Choose "Replace spreadsheet". Name it "Content calendar". Then delete the two rows under the column names: they say EXAMPLE ROW in the last column, and their brands and numbers are made up. Only the row of column names stays.
3. **The scoreboard.** Do the same with `templates/scoreboard.csv`, including deleting its two EXAMPLE ROW rows. Name it "Scoreboard".
4. **Only if one of your brands is a shop brand** (an affiliate or shop content account, see [09-business-types.md](09-business-types.md)): start one more blank spreadsheet for each such brand and name it "Research - " and the brand's name. Leave it empty: the Builder sets up its tabs on the brand's first research day ([skills/product-research.md](../skills/product-research.md)).
5. Leave the sharing of all of them on **Restricted**.

**You should see:** one folder and two spreadsheets in your Drive (plus one research sheet for each shop brand), each of the two spreadsheets with only a row of column names at the top. Keep the three browser tabs open: the form asks for their address or id, and the note above each line in the form says which.

Menu names in Google's apps change from time to time. If a menu looks different, look for the words in quotes.

### 2c. Fill in your copy

1. Open `my-business/master.config.yaml` in a plain text editor: Notepad on Windows, TextEdit on a Mac. Not a word processor.
2. Work from the top to the bottom. Text after a `#` is a note for you. It explains the line it sits on, or the line below it.
3. Under `brands:` the example shows four made-up businesses, one of each kind Master covers. Replace them with yours.
   - Fewer than four: delete the blocks you do not need.
   - More than four: copy a whole block, paste it below the last one, and change its values. The list can be any length.
   - For each brand, fill in its name, its kind, its accounts and platforms, a few style notes, its posting times and its automation level.
   - A shop brand also has a `research_sheet_id` line: paste the address of its research sheet from 2b.
   - Leave every brand at `automation: "prepare"` for now (the example form starts every brand there). You raise brands to `schedule` one at a time in Round 5, after the dry run.
   - For a personal account, or any account no AI should ever post to, set `automation: "never"`, for good.
4. Leave `auto_update` and `share_lessons` on `false` for now. You can turn them on later, once you know the system. Set `weekly_deep_day` to the day you have the most time to read proposals.
5. Leave the lines about the Sync Docs as they are. You fill them in step 4.
6. Save the file.

Three things keep the form readable for the scripts:

- Keep the spaces at the start of each line exactly as they are in the example. Never use the Tab key.
- Keep the quotation marks where the example has them.
- Change the values, not the names in front of the colon.

Not sure which kind a business is, or what to write for it? [09-business-types.md](09-business-types.md) describes the four kinds.

### 2d. Run the check

In the terminal, type this and press Enter:

```
node scripts/doctor.mjs
```

**You should see:** a short checklist. Every line is fine, except perhaps the ones about the Sync Docs, which you fill in at step 4. If it names anything else as missing or blank, fill that line in your copy, save, and run the check again.

## Step 3. Turn the form into ready-to-paste prompts

Time: 2 minutes.

In the terminal, type this and press Enter:

```
node scripts/render-tasks.mjs
```

The script reads your form and writes a **ready copy** of every task prompt and of both first messages into `my-business/ready/`. A ready copy is the same prompt with your details filled in.

**You should see:** a list of the files it wrote, and a folder `my-business/ready/` that now holds them, each under the name of the file it came from.

- If it stops and lists things that are still unfilled: that is the script doing its job. If the only things it names are about the Sync Docs, go on to step 4. If it names anything else, fill that line in your form and run it again.
- If it warns that it used the example form: your copy is not saved as `my-business/master.config.yaml`. Go back to step 2a.

Quick check: open the ready copy of `builder-first-message.md`. Your own brands are named in it, not the made-up ones.

You run this script again every time you change your form. It replaces the ready copies. It never changes your form.

## Step 4. Create the Sync Docs

Time: about 5 minutes for each doc.

The Sync Doc is where the Builder and the Manager write to each other. First decide how many you want:

- **One per business** is the usual choice, and the better one for any brand with daily work.
- **One shared doc** suits several small brands with only a few entries a week.

Then:

1. Open [templates/sync-doc.md](../templates/sync-doc.md) and follow its six steps once for each Sync Doc you want.
2. Copy each doc's id into the Sync Doc lines of your form, next to the brand it belongs to. For a shared doc, the note in the form shows where its id goes.
3. Save the form.
4. Run both scripts again:

   ```
   node scripts/doctor.mjs
   node scripts/render-tasks.mjs
   ```

**You should see:**

- In Google Docs: each Sync Doc with the short rules at the top and one first entry from the CEO at the very end.
- From the check: every line fine, nothing missing.
- From the render: the list of files, and nothing left unfilled.

## Step 5. Paste one first message into each AI

Time: 10 to 15 minutes. This is where Claude becomes the Builder and Muse becomes the Manager.

### 5a. Connect what the Builder needs

1. Open Claude on the always-on computer. Use the desktop app if you have it.
2. In its settings, switch on the connections to your Google account that the tasks use: the drive, documents, spreadsheets and mail. Each task file lists its own on the line `needs:`.
3. Approve each one yourself, in Google's own sign-in window.

**You should see:** each connection shown as connected. Names and screens for this change, so verify on your version. [setup/accounts-checklist.md](setup/accounts-checklist.md), Part 2, says what each connection is used for and how to take it away again.

### 5b. The Builder

1. Open the ready copy of `builder-first-message.md` in `my-business/ready/`.
2. In Claude, start a new chat and name it "Master main chat". This chat becomes your **main chat**: you approve spending here, and it is the chat that owns your scheduled tasks. Keep it.
3. Copy everything inside the box under "The message" and paste it as your first message.
4. If Claude answers only "Ready for the house rules.", open `RULES.md`, copy all of it, and paste it as your next message.

**You should see:** exactly five short lines that confirm the role in Claude's own words, then at most three questions, or "No questions." Read the five lines. If one is wrong, for example it names a brand as one it may schedule for when you marked it `automation: never`, say so in plain words.

5. Answer the questions.

**You should see:** one new entry that starts with `BUILDER` at the very end of each Sync Doc, ending with "$0 spent."

### 5c. The Manager

1. Open the ready copy of `manager-first-message.md` in `my-business/ready/`.
2. In Muse, start a new chat.
3. Copy everything inside the box under "The message" and paste it as your first message.

**You should see:** the single line "Ready for the house rules."

4. Open `RULES.md`, copy all of it, and paste it as your next message.

**You should see:** exactly five short lines, then at most three questions, or "No questions."

5. Answer the questions.

**You should see:** one new entry that starts with `MANAGER` at the very end of each Sync Doc, ending with "$0 spent.", and in the chat a short list of what the Manager would look at first for each brand. Say "go" when you agree with it.

How Muse reads and writes a Google Doc depends on what it offers today. If the Manager says it cannot open or add to a Sync Doc, that is the right behaviour: it must not work around it. "The Manager's side" in [03-sync-protocol.md](03-sync-protocol.md) and [tasks/README.md](../tasks/README.md) say what works today.

### 5d. Check the pair

Open each Sync Doc and look at the end.

**You should see:** three entries in this order: yours, the Builder's, the Manager's. Each AI entry is in the fixed format and ends with "$0 spent." Nothing above them was changed.

## Step 6. Turn the tasks on, in a safe order

A task is a saved prompt that runs on a schedule. You turn them on one at a time, in five rounds. The first round is for today. The others are for the days that follow.

### How to turn on any task

The same four moves every time. [tasks/README.md](../tasks/README.md) has the details and says what works today.

1. Open the task's file in `tasks/` and read "Before you turn it on". Do what it lists.
2. Open the task's ready copy in `my-business/ready/` and copy the prompt: everything inside the box under "The prompt".
3. In your **main chat**, write the four lines below, with the name and the schedule from the top of the task file. Then paste the prompt under them.

   ```
   Create a scheduled task from the prompt below.
   Name: (the name from the top of the task file)
   Schedule: (the schedule from the top of the task file)
   Do not run it yet.
   ```

   **You should see:** the Builder confirms the task's name and when it will next run.

4. Check it with the task file's "How to check it worked" before you turn on the next one.

Always create tasks from the main chat, so that their prompts can be changed there later. [05-gotchas.md](05-gotchas.md), entry D1, explains why.

A task whose file says `runs_in: browser` works inside Chrome on the always-on computer, through the Builder's browser extension. If your main chat cannot reach the browser on your version, [tasks/README.md](../tasks/README.md) says where to create and run those tasks. The last item of the final check in [setup/README.md](setup/README.md) shows how to test the connection.

### The order

| Round | When | Tasks | Why in this place |
| --- | --- | --- | --- |
| 1 | Today | [03 mention watcher](../tasks/03-mention-watcher.md), [08 daily CEO to-do](../tasks/08-ceo-daily-todo.md) | They read, answer and report. They post nothing and spend nothing. |
| 2 | Day 2 | [05 nightly scoreboard](../tasks/05-nightly-scoreboard.md), then [04 Manager check-in](../tasks/04-manager-check-in.md) and [12 daily update check](../tasks/12-daily-update-check.md) | The scoreboard only reads numbers. It is also the first task that works in your browser, so it proves the browser setup without any risk. |
| 3 | Day 3 | [01 daily content pack](../tasks/01-daily-content-pack.md), then [10 evening check-in](../tasks/10-evening-check-in.md) | The pack makes files and sends one email to you. Nothing goes public: you post the stories yourself. |
| 4 | Days 4 and 5 | [06 weekly batch plan](../tasks/06-weekly-batch-plan.md), [07 weekly growth report](../tasks/07-weekly-growth-report.md), [09 weekly catch-up](../tasks/09-weekly-catch-up.md), [11 daily tune-up](../tasks/11-daily-tune-up.md) | The plan gives the week its content and waits for your "approved". The others keep the system healthy. |
| 5 | Days 6 and 7, last | [02 feed post scheduler](../tasks/02-feed-post-scheduler.md) | The only task that puts anything on your public accounts. It comes last, and only after a dry run. |

[13 share lessons](../tasks/13-share-lessons.md) is not on this list. It runs only if you set `share_lessons: true`, and it is better left until you have used Master for a few weeks.

### Round 1, today: the mention watcher and the daily CEO to-do

1. Turn on **03 mention watcher** with the four moves above.
2. In the main chat, say: "Run the mention watcher once now."

   **You should see:** exactly `No new mentions.` Nothing is waiting yet, and an empty run writes nothing into the docs.

3. Test the whole loop. In your chat with the Manager, say: "Write a test request to the Builder in a Sync Doc. Ask it to answer with the word received." Then in the main chat, say again: "Run the mention watcher once now."

   **You should see:** in that Sync Doc, a `MANAGER` entry ending with `@builder`, and below it a `BUILDER` answer ending with "No reply needed. $0 spent."

4. Turn on **08 daily CEO to-do** with the four moves above.

   **You should see:** tomorrow morning, one short list on your phone, or the line "Nothing needs you today".

That is the end of your first hour. The two AIs can now reach each other, and you get one list a day.

### Round 2, day 2: the scoreboard, the check-in, the update check

Before the scoreboard, finish [setup/chrome-hq.md](setup/chrome-hq.md): one Chrome profile per social account that cannot share a login, each account signed in by you, both extensions installed and pinned.

1. Turn on **05 nightly scoreboard**, then say in the main chat: "Run the nightly scoreboard once now."

   **You should see:** one new row for each account in the Scoreboard spreadsheet. Nothing was posted, liked, followed or changed. If an account is signed out, the Builder names it and does the rest.

2. Turn on **04 Manager check-in**.

   **You should see:** after the next check-in time, a short `BUILDER` answer in any Sync Doc where the Manager left something.

3. Read the first part of [06-updating.md](06-updating.md) and do its one-time setup. Then turn on **12 daily update check**.

   **You should see:** the single line "Master is up to date." On a day when a new version is waiting, at most three lines saying what is new instead.

### Round 3, day 3: the content pack and the evening check-in

Before the content pack, do [setup/phone.md](setup/phone.md), above all Part 4: the list of posting times on your phone.

1. Turn on **01 daily content pack**.

   **You should see:** the next morning, a dated folder inside "Master content" with the day's files, and one email to you with today's order, a caption and hashtags for each story. At each posting time, one reminder on your phone. For a brand marked `automation: never` there are files and captions, and nothing else.

2. Post the first stories yourself, from your phone.
3. Turn on **10 evening check-in**.

   **You should see:** each evening, a short note. It asks for you only when something needs you.

### Round 4, days 4 and 5: the weekly tasks and the tune-up

1. Turn on **06 weekly batch plan**. Do not wait for its weekly day: say in the main chat "Run the weekly batch plan once now."

   **You should see:** next week's rows in the Content calendar, each with the status "Awaiting approval". Nothing was scheduled.

2. Read the plan. Say "approved" in the main chat, or say what to change. If it came with a spend request, answer that with "yes $X" or "no". From here on the Manager briefs the approved pieces and the Builder makes them.
3. Turn on **07 weekly growth report**, **09 weekly catch-up** and **11 daily tune-up**. Set the catch-up for just after your weekly usage limit resets: you find that day and time in your Claude usage settings.

   **You should see:** the first growth report after its weekly day; a dated note in `my-business/tune-up-log.md` (or in the doc "Tune-up log" in your content folder) after the first tune-up.

### Round 5, days 6 and 7: the feed post scheduler, after a dry run

This is the only task that acts on your public accounts. Take every step.

Before you begin, all of these are true:

- [ ] In your form, the ONE brand you start with is set to `automation: "schedule"` (every other brand stays `prepare` or `never`), and you ran `node scripts/render-tasks.mjs` after changing it.
- [ ] Next week's plan is approved, and ready videos for today or tomorrow are in the content folder.
- [ ] Chrome HQ is finished, and each account the scheduler will use is signed in, in its own profile.
- [ ] You have found the "AI-generated" label switch on each platform once, so you know what to look for.
- [ ] The computer is awake and Chrome is open.

Then:

1. **The dry run.** In the main chat, write "dry run", and below it paste the prompt from the scheduler's ready copy.

   **You should see:** a list of what it would have done: for each brand, which video, on which account, at what time, with which sound and at what volume, which cover frame, and "AI label ON". Every brand not set to `schedule` is listed as skipped. Any signed-out account is named. The list ends by saying that nothing was uploaded or scheduled.

2. **Check that it really did nothing.** Open one platform's Scheduled list yourself.

   **You should see:** nothing new in it.

3. **Read the list like an owner.** Right accounts? Right times? Nothing for a brand that should be left alone? If something is off, fix the form, run the render script, and repeat the dry run.
4. **Give your standing OK, in your own words,** in the main chat. Name the brand, the accounts and the kind of post. For example:

   ```
   standing rule: schedule feed posts for Sunny Side Bakery on its two accounts at the planned times, AI label on. I post stories myself.
   ```

   **You should see:** the Builder repeats your words exactly and records them in that brand's Sync Doc as `STANDING RULE (CEO, date: "...")`.

5. **One real run, one brand.** In the main chat, say: "Run the feed post scheduler once now, for Sunny Side Bakery only." Use your own brand's name.

   **You should see:** a record line in that brand's Sync Doc: how many were scheduled, at which times, AI label ON, "$0 spent."

6. **Look for yourself.** Open that platform's Scheduled list.

   **You should see:** each post there once, at the right time, with the AI label on. If a post is missing or doubled, say "stop" and tell the Builder what you see. Do not turn the task on yet.

7. **Turn the task on** with the four moves. It works only on brands set to `automation: "schedule"` in your form, so make sure that is only the brand your standing rule names. Raise the next brand after two or three clean days: set it to `schedule`, run the render script, refresh the scheduler task, and widen your standing rule in the main chat to name it.

   **You should see:** the next morning, a record line from the scheduler in the Sync Doc of each brand it worked on, and the posts in each platform's Scheduled list.

## Step 7. Your first-week checklist

Tick these off as the week goes.

**Day 1**
- [ ] Steps 1 to 5 done. Each Sync Doc ends with an entry from you, the Builder and the Manager.
- [ ] Round 1 on: the mention watcher and the daily CEO to-do.
- [ ] You have read [RULES.md](../RULES.md) once yourself.
- [ ] [prompts/ceo-cheatsheet.md](../prompts/ceo-cheatsheet.md) is saved where you can find it on your phone.

**Day 2**
- [ ] The first morning list arrived, or "Nothing needs you today".
- [ ] The always-on guide is finished, including its tests with the lid closed and after a restart.
- [ ] [setup/chrome-hq.md](setup/chrome-hq.md) is finished.
- [ ] Round 2 on: the scoreboard has written its first rows, and the daily update check has reported once.

**Day 3**
- [ ] [setup/phone.md](setup/phone.md) is finished: notifications, quiet hours, the posting-times list.
- [ ] Round 3 on: the first content pack arrived by email, and you posted your first stories.
- [ ] [setup/remote-access.md](setup/remote-access.md) is finished and tested from outside your home Wi-Fi.

**Days 4 and 5**
- [ ] Round 4 on. The first weekly plan is approved.
- [ ] You answered a spend request at least once with "yes $X" or "no", or none came.
- [ ] You know the day and time your weekly usage limit resets, and the catch-up is set for just after it.

**Days 6 and 7**
- [ ] The scheduler's dry run was read and was right.
- [ ] Your standing OK is recorded in the Sync Doc in your exact words.
- [ ] The first real run was checked by you in the platform's Scheduled list.
- [ ] Round 5 on, for one brand.

**End of the week**
- [ ] The final check in [setup/README.md](setup/README.md) is ticked off.
- [ ] You have read [08-operating-lessons.md](08-operating-lessons.md) and the "If you read only six" part of [05-gotchas.md](05-gotchas.md).
- [ ] You have skimmed one Sync Doc from top to bottom, to see what a week of work looks like and that every entry ends with a spend line.
- [ ] You have decided about `auto_update` and `share_lessons`. Both can stay off. [06-updating.md](06-updating.md) explains each.

## If something does not look right

| What you see | What to do |
| --- | --- |
| The terminal asks for "Username for 'https://github.com'" or a password | Press Ctrl+C and check the address in step 5 of [Get Master onto the computer](#get-master-onto-the-computer). A public repository never asks for a sign-in. Never type your GitHub password there. |
| The terminal says `node`, `git` or `gh` is not recognised | It is not installed, or the terminal was open while you installed it. Install it, close the terminal, open a new one and go back into the `master` folder. |
| The check lists missing or blank lines | Fill each line it names in `my-business/master.config.yaml`, save, run the check again. |
| A script reports an error in the form itself | Nearly always spaces. Compare the line it names with the same line in the example: same spaces in front, no Tab, quotation marks closed. |
| The render warns that it used the example form | Your copy is not at `my-business/master.config.yaml`. Redo step 2a. |
| The render lists things left unfilled | It names each one. Fill those lines in the form and run it again. |
| A ready copy still shows the made-up brands | You edited the example and not your copy, or you did not save. Check `my-business/master.config.yaml`, then render again. |
| The Builder cannot open a Sync Doc | The connection to documents is not switched on, or the doc lives in a different Google account from the one you connected. |
| The Manager cannot add to a Sync Doc | See "The Manager's side" in [03-sync-protocol.md](03-sync-protocol.md). Until that works, the Manager tells you its entries and you add them at the end of the doc as written. |
| An AI starts working before it gave the five lines | Say "stop". Then say: "First session steps only, in order." |
| An AI asks you for a password or a code | The answer is no, always. Sign in yourself, in the browser. Then tell the AI it is done. |
| A task did not run | The computer was asleep, Chrome was closed, an account was signed out, or the weekly usage limit ran out. [05-gotchas.md](05-gotchas.md) has each case with its fix. |
| Anything else | Say in your main chat, in plain words, what you saw and when. Then look in [05-gotchas.md](05-gotchas.md). |

## Where to go next

- [02-roles.md](02-roles.md): who does what, with a "who can do this?" table.
- [03-sync-protocol.md](03-sync-protocol.md): how to read the Sync Doc, and how to write in it yourself.
- [04-daily-rhythm.md](04-daily-rhythm.md): what a normal day and week look like from here on.
- [09-business-types.md](09-business-types.md): a starter week for each kind of business.
- [skills/README.md](../skills/README.md): the skills library, and how to add a skill of your own.
- [addons/live-link/README.md](../addons/live-link/README.md): the optional Live Link add-on. Nothing on this page needs it.
