# How Master gets better every day

Master improves in three ways. None of them changes your own settings.

| What | Who does it | How often | What you do |
| --- | --- | --- | --- |
| **Product updates**: new versions of Master's own files | The publisher publishes them. The daily update check ([task 12](../tasks/12-daily-update-check.md)) finds them. | As often as once a day | Read three lines. Say "update" when you are ready, or let it update for you. |
| **The daily tune-up**: small changes that fit Master to your businesses | The Builder ([task 11](../tasks/11-daily-tune-up.md)) | Every day, deeper once a week | Answer "approved" or "no" to the few proposals that touch money, posting or accounts |
| **Sharing lessons**: general lessons from your setup, sent back to the publisher | The Builder drafts, you decide ([task 13](../tasks/13-share-lessons.md)) | Once a week, **only if you opt in** | Read the batch. "approved" or "no". |

The rule behind all three: **everything outside `my-business/` belongs to Master, everything inside it belongs to you.** Updates replace Master's files. Nothing ever replaces yours.

This page has seven parts:

1. [One-time setup](#part-1-one-time-setup)
2. [How updates arrive](#part-2-how-updates-arrive)
3. [Bringing an update in](#part-3-bringing-an-update-in)
4. [What is never overwritten](#part-4-what-is-never-overwritten)
5. [The daily tune-up](#part-5-the-daily-tune-up)
6. [Sharing lessons, only if you opt in](#part-6-sharing-lessons-only-if-you-opt-in)
7. [If updates ever stop](#part-7-if-updates-ever-stop)

At the end: [Troubleshooting](#troubleshooting).

---

## Part 1. One-time setup

Time: about 10 minutes, once. You do this before you turn on the daily update check (round 2 of the [quickstart](01-quickstart.md)).

Your copy of Master reaches the public repository through a link called `master-upstream`. You set that link up once. The repository is free and public, so no sign-in is needed.

1. **Open a terminal in the Master folder.**
   - On a Mac: open the Terminal app.
   - On Windows: press the Windows key, type `Git Bash`, press Enter. (Git Bash came with Git. Lines that start with `bash scripts/` need it on Windows. The short lines `npm run update` and `npm test` work in any terminal.)
   - Then go into the Master folder. If it is in your Documents folder, type `cd ~/Documents/master` and press Enter.

   **You should see:** the folder name `master` at the end of the line where you type.

2. **Check that this is a git copy.** Type `git status` and press Enter.

   **You should see:** a line that starts `On branch`. If you see "not a git repository" instead, your copy was downloaded as a ZIP file. Go to [If Master was downloaded as a ZIP file](#if-master-was-downloaded-as-a-zip-file) below, then come back here.

3. **The repository address** is `https://github.com/master-agent-hq/master`: the same address you used to copy Master in the quickstart.

4. **Add the link.** Type this line and press Enter:

   ```
   git remote add master-upstream https://github.com/master-agent-hq/master
   ```

   Then type `git remote -v` and press Enter.

   **You should see:** two lines that start with `master-upstream` and show your address. If you see "remote master-upstream already exists", the link was already there: that is fine.

5. **Check that the link works.** Type `git fetch master-upstream` and press Enter.

   **You should see:** the command ends with no error. It may print a few lines, or nothing at all. If it said nothing and asked nothing, the link works.

   If it asks for a "Username for 'https://github.com'" or a password instead, press Ctrl+C and check the address from step 4: a public repository never asks for a sign-in. Never type your GitHub password there.

6. **Run the check yourself once.** Type this and press Enter:

   ```
   bash scripts/update.sh --check
   ```

   **You should see:** "Master update", then "Your version" and "Newest version", then either "Master is up to date" or "A new version of Master is waiting" with the list of what changed. The last line says "Nothing was changed (--check)" or "Nothing to do." Check mode never changes anything.

7. **Let the Builder run it.** The daily update check runs the same command in this folder. On most versions that means creating the task from Claude's desktop app on this computer, with the Master folder opened in it. Features change, so test it: ask the Builder there, "Run `bash scripts/update.sh --check` in my Master folder and show me what it printed."

   **You should see:** the same report as in step 6.

8. **Decide about automatic updates.** In your form, `my-business/master.config.yaml`, the line `auto_update` is `false` to start with. Part 3 explains both settings. You can change it any time.

9. **Turn on the daily update check** from the ready copy in `my-business/ready/12-daily-update-check.md`, as the quickstart says.

### If Master was downloaded as a ZIP file

A ZIP copy works, but it cannot be updated. Make a git copy once and move your own folder into it:

1. Rename your current folder from `master` to `master-old`.
2. In the folder above it, type `git clone https://github.com/master-agent-hq/master master` and press Enter.
3. Copy everything inside `master-old/my-business/` into the new `master/my-business/`.
4. Do Part 1 again from step 1, in the new `master` folder.
5. When everything works, delete `master-old`.

The same steps fix two other messages from the updater: "the Master folder sits inside another git folder" (then clone into a plain folder such as Documents) and "this git copy has no saved version yet".

---

## Part 2. How updates arrive

1. The publisher improves Master: the task prompts, the skills, the gotchas, the operating lessons, the guides, the scripts. Many improvements come from what the publisher's own setup learns each day. Before a version is published, its tests run and every file is checked for private details.
2. A new version is published to Master's public repository. That can happen as often as once a day, and some weeks there are none.
3. Every version has a number in the file `VERSION` (for example `1.4.2`) and an entry in `CHANGELOG.md`.
   - The **third** number goes up for fixes and better wording.
   - The **second** goes up when something new arrives, for example a new skill or a new task.
   - The **first** goes up when you must change something on your side. The entry's "What you do" line says what.
4. Each evening the daily update check runs `bash scripts/update.sh --check` in your Master folder.
5. If nothing is new, you hear nothing. If a new version is waiting, you get at most three lines: what is new, which task prompts change, and what needs a word from you. They also appear as an `(update check)` line in your first Sync Doc, and on your morning list.

Your copy only ever changes when the update runs for real: when you say "update", or when `auto_update` is `true`. A version that changes Master's scripts or tests comes in only when you type the command yourself (Part 3).

---

## Part 3. Bringing an update in

### The one command

In a terminal in the Master folder, type:

```
npm run update
```

It is a short name for `bash scripts/update.sh`, and it works in any terminal, on Windows too. The long form `bash scripts/update.sh` works the same; on Windows, type it in Git Bash. You can also say "update" in your main chat, and the Builder runs it for you, if it can run commands in that folder. One exception: a version that changes Master's scripts or tests (the updater says "Please read this first") waits for a yes typed in a terminal. The Builder cannot give that yes, so for such a version type the command yourself.

What happens, in order:

1. It shows your version, the newest version, and every changelog entry in between.
2. It asks: "Bring in version ... now? Type yes and press Enter". Type `yes`. Anything else changes nothing.
3. It replaces, adds and removes **Master's own files only**, as `MASTER-MANIFEST.json` lists them. Your folder `my-business/` is not touched.
4. It saves the update as one step in your git copy, so the next update starts clean.
5. It makes your ready-to-paste prompts in `my-business/ready/` again, from your own form. Add-ons you rendered once with `--from` (Live Link, for example) are included by themselves: their folders are remembered in `my-business/addons.txt`.
6. It prints what you need to know, under these headings when they apply:
   - **These task prompts changed**: the scheduled tasks that need their new prompt.
   - **New tasks you can turn on**: never switched on for you.
   - **These tasks are no longer part of Master**: pause them, do not delete them.
   - **These first messages changed**: the changelog says whether to give them to the AI again.

**You should see:** "Updated Master: (old) -> (new)", "Your folder my-business/ was not touched", and the lists above.

If instead the end says **"Do not replace any task prompt yet"**, the update is in, but your ready copies are marked "Not ready to paste yet": your form needs a line (the new version may have added one), or you have no form of your own yet. The updater ends with code 7. Do this:

1. Type `node scripts/doctor.mjs` and press Enter. It names each line with FIX.
2. Add or fix those lines in `my-business/master.config.yaml`. A new line is copied from `master.config.example.yaml`.
3. Type `node scripts/render-tasks.mjs` and press Enter.

   **You should see:** "Nothing left unfilled. The ready copies are yours to paste."

4. Now say "refresh tasks" in your main chat.

### After the update: three small jobs

1. **Refresh the changed tasks.** A scheduled task keeps its old prompt until it is replaced. Say "refresh tasks" in your main chat. The Builder compares the new ready copies with the live tasks and replaces each changed prompt from the chat that owns it. Where that is not possible, it creates a "v2" task with the new prompt and pauses the old one. It never deletes the old one. See [05-gotchas.md](05-gotchas.md), entries D1 and D6, and [tasks/README.md](../tasks/README.md), "When something changes".
2. **Check your form.** Type `node scripts/doctor.mjs` and press Enter. If the new version added a line to the example form, the check names it with FIX. Copy that line from `master.config.example.yaml` into your own form, then type `node scripts/render-tasks.mjs`. The example line shows what to write, and the note above it explains it.
3. **Read the changelog's "What you do"** for the new version, if it has one. Most versions need nothing more.

### Automatic updates: `auto_update`

| Setting | What the daily update check does |
| --- | --- |
| `auto_update: false` (start setting) | It only **tells** you that a version is waiting. You bring it in with the one command, or by saying "update". |
| `auto_update: true` | It **brings the version in** for you with `bash scripts/update.sh --yes`, then tells you what changed and which tasks to refresh. |

Either way, `my-business/` is never touched, and no scheduled task is changed without your word. The tasks keep running on their current prompts until you say "refresh tasks".

A good path: keep `false` for the first weeks, so you see what an update looks like. Switch to `true` once you are comfortable. After you change the line, render again and refresh the update check task.

> **Read this before you switch `auto_update` on.** An update also brings in new versions of the scripts in `scripts/`, and those scripts then run on this computer: the one that holds your signed-in social, Google and payment sessions. With `auto_update: true`, a new version is brought in without anyone reading it first. Turn it on only if you trust every release.
>
> With it on, an update that changes anything in `scripts/`, `tests/`, `package.json` or `MASTER-MANIFEST.json` never comes in automatically. The updater holds it back by itself: `bash scripts/update.sh --yes` changes nothing, ends with code 8, and prints "Held back: version X.Y.Z changes Master's scripts or tests (scripts/, tests/, package.json or MASTER-MANIFEST.json). Nothing was changed. Read its changelog entry, then bring it in yourself: bash scripts/update.sh". The daily update check tells you so. What you do: read that version's entry in `CHANGELOG.md`, then type `bash scripts/update.sh` (or `npm run update`) yourself. It shows the files that change and asks first. Type `yes` only if you are happy with what you read.

### If the update stops

The updater checks first and stops before it changes anything when:

- **Master's own files have changes of yours.** It starts "Stopped: these files are Master's, or sit in Master's folders, and have changes of yours." and names the files in two lists. "Not saved in git" are changes you made and never saved. "Saved in git since your last update" are changes you saved with `git commit`: saving them does not make them yours, an update would still overwrite them. The updater ends with code 1. Fix, in the order it prints (or ask the Builder in your main chat to do it with you):
  1. If you meant to change how Master works for you, put that change in `my-business/`: your own rules in `my-business/overrides.md`, your own tasks in `my-business/tasks/`, your own skills in `my-business/skills/`.
  2. A new file you added outside `my-business/`: move it into `my-business/`. The updater prints an example line for this.
  3. A file of Master's you changed or deleted: put Master's version back with the `git checkout` line the updater prints. Copy it exactly: it names the version to go back to.
  4. Save that step with the line it prints: `git commit -m "Keep my changes in my-business"`.
  5. Run the update again. Changes inside `my-business/` never stop it.
- **Something else is wrong.** It says what, and ends with "Nothing was changed." See [Troubleshooting](#troubleshooting).

If the update fails while it replaces Master's files, it puts them back as they were before it stops (code 6).

If the new files are in place but git could not save the update step, it says "Stopped: the new files of version ... are in place, but git could not save the step" and ends with code 6. It prints the exact line to finish, for example `git commit -m "Master update 1.4.1 -> 1.4.2"` (and a second line to use if git says it needs a signing key). Type that line in the Master folder, then run the update again: it shows which task prompts changed.

**If an update was cut off** (the computer was closed, or the window shut, in the middle), you do not need to repair anything. Run the update again and it finishes by itself:

- If it was cut off before it was saved, it says "Found an update that was cut off before it was saved", puts Master's files back as they were, and runs the update again from your version.
- If it was cut off after it was saved, it says "The last update (old -> new) was saved, but its end was never shown. Here it is." and shows the end message: the ready copies and the task prompts that changed.

---

## Part 4. What is never overwritten

**Your folder `my-business/`, all of it.** No update replaces, changes or deletes anything in it, even if the publisher's copy were to contain files there. That includes:

| File or folder | What it is |
| --- | --- |
| `my-business/master.config.yaml` | Your form about your businesses |
| `my-business/overrides.md` | Your own rule additions, the standing rules in force, and the tune-up's changes |
| `my-business/tune-up-log.md` | The tune-up's dated notes, with how to undo each change |
| `my-business/lessons-to-share.md` | Lesson drafts, only if you opted in |
| `my-business/tasks/` | Your own tasks |
| `my-business/skills/` | Your own skills |
| `my-business/ready/` | Your ready-to-paste prompts. The render script makes them again from your form, so they always match your details. |
| `my-business/addons.txt` | The add-on folders the render script includes every time (Live Link, for example). The render script adds a line when you run it once with `--from <folder>`. To stop including an add-on, delete its line here and also delete its folder in `my-business/ready/` (for Live Link, `my-business/ready/master-live-link/`). The line alone is not enough: the render also finds an add-on again from its ready copies. |
| `my-business/README.md` and `my-business/.gitkeep` | The short guide to this folder, and an empty file that keeps the folder in git. They arrive with your first copy of Master and are never updated afterwards. The newest guide to the folder is always this page. |

**Also never touched by an update:** your scheduled tasks (they change only when you say "refresh tasks"), your Sync Docs, your content folder and spreadsheets, your accounts and your Chrome profiles.

**What an update does replace:** everything Master owns, as `MASTER-MANIFEST.json` lists it: the guides in `docs/`, the task files in `tasks/`, the skills in `skills/`, the first messages in `prompts/`, the templates, the scripts, the tests, `RULES.md`, `README.md` and the example form. So never edit those. Put your own versions in `my-business/`. When one of your skills and one of Master's cover the same job, the Builder does it your way and keeps Master's checks.

---

## Part 5. The daily tune-up

The daily tune-up ([task 11](../tasks/11-daily-tune-up.md)) is how Master learns **your** businesses.

### What it does

Every evening the Builder reads the day's Sync Doc entries and looks for three things: what went wrong more than once, what was slow or done twice, and what you had to ask for or correct more than once. On your weekly deep day (`weekly_deep_day` in your form) it reads the whole week, checks whether the week's changes helped, and tidies up.

For each real pattern it writes a small rule, for example: "Before writing the story to-do, check that the calendar row has a file name." Such a rule is either:

- **made at once**, when it costs $0, stays inside the house rules and touches no money, posting or accounts; or
- **proposed to you**, when it touches money, posting, accounts, contact with anyone, a scheduled task, your form, or what reaches your phone.

A change only ever adds a check or makes a step clearer or stricter. It never loosens a house rule, never undoes a rule you wrote, and never edits a file of Master.

### Where to see it

- **`my-business/overrides.md`**, at the end, under "Tune-up: changes in force" and "Tune-up: proposals waiting for the CEO". Each change is a short block with an id such as `T-2026-11-17-1`, the rule, the reason, and how to undo it.
- **`my-business/tune-up-log.md`**: one dated section per run, with the evidence for each change (which Sync Doc, which entries) and its undo line.
- **One line in your first Sync Doc** after each run that changed or proposed something. When something waits for you, it is also on your morning list.

- **The same text in two docs** in your content folder, "Overrides" and "Tune-up log". Many scheduled tasks run in the cloud and cannot open files on your computer, so the docs are the copy every task can reach. Whoever writes a change (the tune-up, or the Builder in your main chat) writes it to the doc, and to the file too when it can open it. Every task except the one-line story reminder reads every copy it can reach and follows the stricter. If the two ever differ, say "sync overrides" in the main chat.

### How to answer a proposal

In the main chat: "approved T-2026-11-17-2" or "no T-2026-11-17-2". If you want to know more first: "why? T-2026-11-17-2". A proposal you do not answer is asked once more after a week, and dropped after three weeks. A "no" is not proposed again for at least 30 days.

### How to undo a change

Pick one:

1. Say "undo" and the id in your main chat, for example "undo T-2026-11-17-1". The Builder removes the block from both copies of the overrides (the file and the doc) and writes "UNDONE" with the date in the log. The tune-up does not make the same change again unless you ask.
2. Or open `my-business/overrides.md` yourself and delete the block, from its `### T-` line to the line before the next block. Then tell the Builder "I removed T-2026-11-17-1", so it removes the same block from the doc "Overrides" and the log records it.

To bring a change back: "restore T-2026-11-17-1".

### How to slow it down or stop it

- "Tune-up: propose only" in the main chat: the tune-up keeps watching but makes no change by itself. Everything becomes a proposal. "Tune-up: normal" brings it back.
- "pause daily tune-up": the task stops running. "resume daily tune-up" starts it again.

---

## Part 6. Sharing lessons, only if you opt in

Sharing is **off** unless you turn it on. With it off, nothing about your setup is ever sent to the publisher.

### What it is for

What one owner's setup learns can help everyone's. If you opt in, the Builder turns what your setup learned into **general** lessons, for example "read the drive folder before noon on busy days", and, after your yes, gives them to you to send to the publisher. The publisher may fold useful ones into a future version for all owners. The publisher sees who sent a batch (from the email), but the lessons themselves carry nothing about your businesses.

### How it works

1. Set `share_lessons: true` in your form, and `share_lessons_time` to a time after your tune-up. Render again. Create the task from `my-business/ready/13-share-lessons.md`.
2. Once a week, on your deep day, the Builder drafts one to five lessons as one **batch** in `my-business/lessons-to-share.md` (or the doc "Lessons to share" in your content folder). Each batch has a name such as `L-2026-11-22`.
3. Before you see it, the Builder runs a twelve-question **self-check** on every line, and rewrites or drops anything that fails.
4. You get one line: the batch is ready, nothing has been sent.
5. You read the batch. Change or delete anything you like.
6. You say "approved lessons L-2026-11-22" in the main chat, or "no lessons L-2026-11-22". Only an answer in the main chat counts.
7. The Builder checks the batch once more, exactly as it now stands, and hands you **that text only** to send.

   **By you, by email, and only that way.** The Builder gives you the text and five short steps: open a new email in your own email account, address it to hello@oyom.ai, use the subject it gives you, paste, send, and tell the Builder "sent". The Builder never sends email itself. If it has an email connection that can make drafts, it may prepare the email as a draft for you to send.

   Lessons are never posted by an AI as an issue on the Master repository. The repository is public: anyone can read the issues there, together with the GitHub name of whoever opened them.
8. Once you say "sent", the batch is marked SENT, with the date and your exact words of approval. One line in your first Sync Doc records it.

Only one batch waits at a time. A batch you do not answer within 14 days is marked "lapsed" and nothing is sent.

### What never leaves

A lesson never contains:

- **names**: yours, your brands', your customers', your competitors', your products', any person's or place's;
- **numbers from your business**: money, prices, balances, sales, followers, views, likes, results, order numbers, dates and times of your work;
- **anything about a customer**;
- **accounts and contact details**: account names, handles, emails, phone numbers, addresses, website addresses, links;
- **ids and file names** from your setup;
- **pictures**: no screenshots, photos, videos, recordings or attachments;
- **quotes**: nobody's exact words, no Sync Doc entry, caption, script or brief;
- **your private setup**: your form, overrides, standing rules, plans, prices or results;
- **secrets** of any kind;
- **tricks** that work around a house rule or a platform's rules.

The full list and the self-check are in [tasks/13-share-lessons.md](../tasks/13-share-lessons.md). You are the last check: if you see anything on this list in a batch, delete it or say "no".

### How to stop

Set `share_lessons: false` in your form, render again, and say "pause share lessons" in the main chat. From that moment nothing more is drafted or sent, not even a batch you approved earlier. Batches already sent cannot be called back, which is why each one waits for your yes.

---

## Part 7. If updates ever stop

Master is free. There is no licence to renew and no access that runs out. Still, a free project can slow down or stop one day.

If that happens:

- Nothing on your computer is deleted or locked. Your tasks keep running on the prompts they have. `my-business/` is untouched.
- The daily update check simply reports that nothing is new, or that the repository could not be read.
- Say "pause daily update check" in the main chat if you no longer want the report.

You may keep using and changing your copy for as long as you like. [LICENSE.md](../LICENSE.md) says what is allowed.


---

## Troubleshooting

The updater always ends with a plain message. Find yours here.

| What you see | What it means | What to do |
| --- | --- | --- |
| "this copy has no link to the Master repository yet" | Part 1, step 4 was not done in this folder | Do Part 1 from step 4 |
| "GitHub did not let this computer read the Master repository" | The address of the link is wrong, or the repository moved | Part 1, steps 3 to 5: check the address. If it is right and it still says so, read [Part 7](#part-7-if-updates-ever-stop). |
| "the Master repository could not be reached" | The computer is offline, or GitHub is not answering | Check the internet connection and try later. The daily check simply tries again tomorrow. |
| "Stopped: these files are Master's, or sit in Master's folders, and have changes of yours" (code 1) | A file of Master was changed on this computer, saved in git or not | [If the update stops](#if-the-update-stops) |
| "Stopped: the new files of version ... are in place, but git could not save the step" (code 6) | The update is in, but git could not save it | Type the `git commit` line it printed, then run the update again ([If the update stops](#if-the-update-stops)) |
| "Do not replace any task prompt yet" (code 7) | Updated, but your form needs a line, or you have no form yet, so the ready copies are not ready to paste | `node scripts/doctor.mjs`, fix the form, `node scripts/render-tasks.mjs`, then say "refresh tasks" ([Part 3](#the-one-command)) |
| "Held back: version ... changes Master's scripts or tests" (code 8) | `auto_update` is on, and this version changes files that run on this computer | Read its changelog entry, then type `bash scripts/update.sh` yourself ([Part 3](#automatic-updates-auto_update)) |
| "Found an update that was cut off" or "its end was never shown" | An earlier update was interrupted | Nothing to repair: the updater finishes it by itself ([If the update stops](#if-the-update-stops)) |
| "this Master folder is not a git copy" | Master was downloaded as a ZIP file | [If Master was downloaded as a ZIP file](#if-master-was-downloaded-as-a-zip-file) |
| "the Master folder sits inside another git folder" | The `master` folder was put inside another project | Clone it again into a plain folder such as Documents, and move `my-business/` across, as for a ZIP copy |
| "git is not installed" or "Node.js is not installed" or "too old" | A free tool is missing on this computer | Install it ([setup/accounts-checklist.md](setup/accounts-checklist.md), Part 4), close the terminal, open a new one, try again |
| `bash` is not recognised (Windows) | The command was typed in the normal Windows terminal | Type `npm run update` instead (it works in any terminal), or use Git Bash for `bash scripts/...` lines (Part 1, step 1) |
| "Note: some blanks are still unfilled" after an update | The new version added a line to the example form | Type `node scripts/doctor.mjs`, copy the lines marked FIX into your form, render again |
| A task still does the old thing after an update | The scheduled task keeps its old prompt | Say "refresh tasks" in the main chat ([05-gotchas.md](05-gotchas.md), D6) |
| Two copies of a task run after a refresh | A v2 was created and the old one was not paused | "List my scheduled tasks" in the main chat, then pause the older one |
| A tune-up change you do not want | It fit a pattern, but not how you work | "undo" and its id ([Part 5](#how-to-undo-a-change)) |
| You cannot find `overrides.md` or `tune-up-log.md` | The tune-up writes docs in your content folder instead | Look for "Overrides" and "Tune-up log" in the content folder |
| Something in a lesson batch should not be there | The self-check missed it | Delete it, or say "no lessons" and the batch name. Nothing was sent. |
| The updater stopped with a message not on this list | Something unusual | Ask the Builder in the main chat: "Read me what the updater printed and what it means." Do not change files by hand. If it keeps happening, send the message to hello@oyom.ai. |
