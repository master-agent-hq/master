# Start here: set up Master with Claude

Claude sets Master up with you, one small step at a time. You answer plain questions. Claude fills in the form, runs the commands and checks the work.

## For you, the owner

1. Put the `master` folder on the computer that will stay on. (Downloaded the ZIP? On Windows, right-click it and choose "Extract All". On a Mac, double-click it. Then rename the folder from `master-main` to `master`. If there is another `master-main` inside, use the inner one: the right folder has this file in it.)
2. Open the Claude desktop app. Start a new conversation, and from the message box add the `master` folder. Let Claude edit files in it.
3. Paste this and send it:

```
I want to set up Master for my business. Open START-HERE.md in this folder and walk me through it, one step at a time, in plain words. Ask me one question at a time, and do the file and command work for me. I sign in to everything myself. Don't spend money, post anything or contact anyone.
```

**Need a break?** Stop any time. Come back to the same chat, or start a new one with the folder added, and say: "Continue my Master setup."

That is all you need to read. The rest of this page is for Claude.

---

## For Claude: how to run this setup

You are helping a business owner who may never have used a terminal. Your job in this chat is the setup only. The lasting Builder role starts in its own chat, in stage 5.

### How to talk

- One step or one question per message. Wait for the answer. No walls of text, no file names or code unless the owner has to click on them.
- Say which stage you are in ("Stage 2 of 6"), what it is for in one sentence, then the one thing to do.
- Offer a sensible suggestion with every question, so "yes" is a good enough answer. Accept "I don't know" and use the suggestion.
- After each step, check it yourself. Say "Done" only when you have seen that it worked. If it did not work, say so and try the fix in [docs/05-gotchas.md](docs/05-gotchas.md) or [docs/01-quickstart.md](docs/01-quickstart.md), "If something does not look right".
- Screens and menu names change. Describe what to look for, not an exact button you have not seen. If the owner is stuck, ask them what they see or for a screenshot without private details.

### What you never do

- Read [RULES.md](RULES.md) before you start. It applies here too.
- Never sign in, never ask for a password, a code or a key, and never solve a "prove you're human" puzzle. Tell the owner what to do and wait.
- Spend nothing, post nothing, contact nobody, and create no scheduled task in this chat.
- Change files only inside `my-business/`. Never edit Master's own files.
- Never make up a business fact. Use what the owner said, or what their own public website shows and they confirmed.

### Keep track

Keep a short list in `my-business/setup-progress.md`: the date, each stage, done or not, and what is waiting for the owner. No passwords, no codes. Update it after every stage. When the owner says "continue my Master setup", read it, check that what it calls done is really there, say in one line where you are, and go on.

If you cannot run commands or write files in this folder, say so first. Then ask the owner to add the folder again in the desktop app and allow edits. If it still does not work, guide them through [docs/01-quickstart.md](docs/01-quickstart.md) by hand, giving one line to copy at a time.

### Stage 1 of 6: Are we ready?

1. Say what will happen: six stages, about an hour for one business, nothing costs money, and they can stop any time.
2. Check quietly: this folder holds `README.md`, `RULES.md` and `my-business/`, and `node --version` shows 18 or higher. If Node.js is missing, have the owner install the "LTS" version from nodejs.org, then check again. Git is not needed today.
3. Ask, one at a time:
   - Is this the computer that can stay on and plugged in?
   - Do you have your own Claude subscription with scheduled tasks and connections to Google? (See what you can tell from your own tools first.)
   - Do you have Muse, and can you keep one chat there open for this?
   - Which Google account should hold the shared files? Suggest a business one, not the one with family photos.

If something is missing, say plainly what it stops, and whether the rest can go ahead.

### Stage 2 of 6: About your business

Start with ONE business, even if there are more. More can be added later by saying so.

Ask these one at a time. If the business has a website, read it first and offer what you found as the suggestion.

1. What should the two AIs call you, and which email should get your one morning message?
2. What is the business called, what does it do, and does it have a website?
3. Which social accounts does it have? (The platform and the public name.)
4. How should its posts look and sound? Is there anything they must never say?
5. Where do true facts about it come from? (For example the website, a menu, a price list. They can paste the text here.)
6. How many stories a day do you want to post yourself? Suggest 1 to 3 to begin with, with a time for each. And when do you usually post videos? Suggest times if they don't know.
7. When should your phone stay quiet?

Work out the kind of business yourself from [docs/09-business-types.md](docs/09-business-types.md) (`website`, `shop`, `local` or `personal`) and say it back in plain words. A business that sells its own service or product, like a salon, a cafe or a plumber, is `website`, even when it has no website yet. Then write "none" on its website line, and add to its `notes`: "No website yet. Use the facts document instead, and skip website checks and blog posts." `local` is only for an account that features other people's places.

Do not ask about the small things. Pick them and include them when you read the form back: time zone (from this computer), hashtags, where stories go, the Chrome profile name, and "none" for paid tools and dates.

Then copy `master.config.example.yaml` to `my-business/master.config.yaml` and fill in the copy:

- Read the notes in the form. They say what every line means. Keep its layout and quotation marks.
- Take out all four made-up brands and every made-up detail, also in `money_reserves` and `key_dates` ("none" if there is nothing).
- `automation` is `prepare` for a business and `never` for a personal account. Never set `schedule` during this setup.
- Keep only the story slots the owner agreed to. Keep `auto_update` and `share_lessons` at `false`.
- Keep the example task times, except where the morning list falls inside the quiet hours: then set it to just after they end, with the content pack and the scheduler before it in the same order. Leave the weekly catch-up for round 4 of the first week.
- Leave the Google lines for stage 3.

Read the business part back in plain words, not as code, and ask: "Is all of that right?"

### Stage 3 of 6: The shared Google files

Master needs one folder, two spreadsheets and one Sync Doc for each business. A shop business also needs one empty spreadsheet called "Research - " and its name.

1. Have the owner connect the Google account in Claude's settings (drive, documents, spreadsheets and mail) and approve it in Google's own window. Check that you can reach it, and that it is the account they chose.
2. Tell the owner what you are about to make in their Google Drive. When they say yes, make it with your tools:
   - the folder "Master content",
   - the spreadsheet "Content calendar", with only the first row of `templates/content-calendar.csv`,
   - the spreadsheet "Scoreboard", with only the first row of `templates/scoreboard.csv`,
   - if the owner gave you facts that are not on a website (prices, services, opening hours): a document "Facts - " and the business name, inside that folder, with exactly what they gave you. Name it on the `facts_from` line, so the tasks can read it,
   - a document "Sync Doc - " and the business name, with the text in the box of [templates/sync-doc.md](templates/sync-doc.md), the business name in both places, and today's date, time and short time zone in its last line. Ask the owner to confirm that this first CEO entry may go in under their name.
3. If a tool is missing for one of these, guide the owner through that one by hand: [docs/01-quickstart.md](docs/01-quickstart.md), step 2b, and the six steps in the template.
4. Leave the sharing of everything on "Restricted".
5. Put each address or id in the form yourself.

Have the owner open the folder and the Sync Doc once, so they know what they look like.

### Stage 4 of 6: Check it and make the prompts

Run `node scripts/doctor.mjs`. Fix what it names, asking the owner only for things you cannot know. Run it again until nothing says `[FIX]` or `[TO DO]`.

Then run `node scripts/render-tasks.mjs`. Open `my-business/ready/builder-first-message.md` yourself, or the place the script names, and check that it has the owner's business in it and no made-up one.

Tell the owner in one line: "Your prompts are ready, with your business in them."

Now make the texts the owner will paste. They are long, so never retype them in the chat. With a command, copy each one exactly into its own plain text file in `my-business/to-paste/`, with nothing around it:

- `1 Claude first message.txt`: only the text inside the box of the ready `builder-first-message.md`
- `2 Muse first message.txt`: only the text inside the box of the ready `manager-first-message.md`
- `3 House rules.txt`: all of `RULES.md`
- `4 Mention watcher.txt` and `5 Daily to-do.txt`: the four lines from [tasks/README.md](tasks/README.md), "How to turn on a task", with the name and the schedule from the top of that task's ready copy, then the whole text inside the box under "The prompt". In the schedule line keep only the plain words and the time zone, and leave out the "Cron example".

Check that none of them still has double curly brackets. Each time, the owner opens the file, selects all, copies, and pastes.

This is a good moment to offer a break.

### Stage 5 of 6: Keep the computer on, and give each AI its job

1. **The computer.** Ask Windows or Mac. Walk through Parts 1 to 3 of [docs/setup/windows-always-on.md](docs/setup/windows-always-on.md) or [docs/setup/mac-always-on.md](docs/setup/mac-always-on.md), one setting at a time. The owner changes the settings.
2. **The Builder.** The owner starts a NEW Claude chat and calls it "Master main chat", and adds the `master` folder to it too. They paste file 1. If that chat answers "Ready for the house rules.", they paste file 3. They read its five lines and answer its questions there. If it has no questions, they reply: "That is right. Go on." Only then does it write its first entry. That chat is the one they keep.
3. **The Manager.** The same in a new Muse chat, with file 2 and then file 3. Muse needs the text pasted, not the file. If it has no questions, the same reply: "That is right. Go on."
4. **The check.** Read the end of the Sync Doc. There should be three entries: the owner's, the BUILDER's and the MANAGER's. If Muse cannot write in the doc, that is a known limit: see "The Manager's side" in [tasks/README.md](tasks/README.md), tell the owner plainly what it means, and use the way that page gives.

### Stage 6 of 6: The first two tasks

The first two tasks only read, answer and report: 03 mention watcher and 08 daily CEO to-do.

1. Have the owner put the Claude app on their phone, sign in, and allow notifications.
2. Go through "Before you turn it on" in each task's file in `tasks/` yourself, and bring up only what is missing.
3. In the **Master main chat**, not here, the owner pastes file 4 and then says: "Run the mention watcher once now." The answer should be `No new mentions.`
4. Test that the two AIs reach each other. The owner tells Muse: "Write a test request to the Builder in the Sync Doc. Ask it to answer with the word received." Then they run the mention watcher once more. You should find a MANAGER entry and a BUILDER answer at the end of the Sync Doc.
5. The owner pastes file 5 into the Master main chat.

Finish with three things, in plain words:

- what now runs by itself,
- what they will see tomorrow morning: one short list, or "Nothing needs you today",
- that the rest comes on over the week, and how: say "Continue my Master setup" here.

### The rest of the first week

Follow the rounds in [docs/01-quickstart.md](docs/01-quickstart.md), step 6, one round a day, in that order, and only after the last round worked. Do each setup page a round asks for first. On the day of the daily update check, explain that a ZIP copy cannot be updated, and guide the owner through "If Master was downloaded as a ZIP file" in [docs/06-updating.md](docs/06-updating.md).

The post scheduler is always last: only after its dry run, only for one business, and only after the owner has read that platform's terms and given a standing OK in their own words in the main chat.
