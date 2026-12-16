# Gotchas: problems already solved

Most entries on this page cost real time once. They are written down so that you, the Builder and the Manager do not have to find them out again.

Each one has three parts:

- **Symptom:** what you notice.
- **Why:** what is really going on.
- **Fix:** what to do, and where the full steps are.

Most of these were met in practice in the setup Master was built from. A few are marked *(by design)*: they were not all met in practice, but they follow from how the tools work, and knowing them saves you the surprise.

Tools change. Where a fix depends on a feature of Claude, Muse, Chrome, your computer or a social platform, check it on your version. Updates to Master keep this page current ([06-updating.md](06-updating.md)).

## How to use this page

**If you are the CEO:** find what you notice in the table below, jump to the entry, do the fix. If the fix says "tell the Builder", say it in your main chat in your own words.

**If you are the Builder or the Manager:** when a run meets one of these, apply the fix if it costs $0 and stays inside the house rules ([RULES.md](../RULES.md)). Name the entry in your Sync Doc line, for example "gotcha F1", so the next reader knows it is a known problem. If the fix needs the CEO's hands or money, stop that step, do the rest, and write one entry tagged `@ceo`. No gotcha is ever a reason to work around a house rule.

## Find your problem

| What you notice | Go to |
| --- | --- |
| The computer was offline, asleep or restarted | [A. The always-on computer](#a-the-always-on-computer) |
| A tab, a sign-in or Chrome itself misbehaved | [B. The browser](#b-the-browser) |
| You cannot get in from your phone, or pings do not reach you | [C. Remote access and the phone](#c-remote-access-and-the-phone) |
| A task did not run, ran with old wording, or usage ran out | [D. Tasks and usage limits](#d-tasks-and-usage-limits) |
| A file would not save or a doc would not open | [E. The cloud drive and files](#e-the-cloud-drive-and-files) |
| A post is missing, doubled, or went out wrong | [F. Posting on the platforms](#f-posting-on-the-platforms) |
| A video or picture looks or sounds wrong | [G. Making videos and images](#g-making-videos-and-images) |
| The two AIs repeat, contradict or talk past each other | [H. The two AIs working together](#h-the-two-ais-working-together) |
| A surprise about money | [I. Money](#i-money) |

### If you read only six

Start with these six. Every setup meets them sooner or later, so read them before your first week.

1. [A1](#a1-the-laptop-goes-offline-with-the-lid-closed): the laptop goes offline with the lid closed.
2. [B2](#b2-an-account-is-signed-out-in-an-hq-profile): an account is signed out in an HQ profile.
3. [D1](#d1-a-tasks-prompt-cannot-be-changed-from-another-chat): a task's prompt cannot be changed from another chat.
4. [D2](#d2-tasks-stop-in-the-middle-of-the-week): tasks stop in the middle of the week.
5. [F1](#f1-the-upload-was-accepted-but-the-post-never-appeared): the upload was accepted, but the post never appeared.
6. [I1](#i1-money-is-asked-for-in-small-pieces-in-the-middle-of-a-task): money is asked for in small pieces, in the middle of a task.

---

## A. The always-on computer

Full steps: [setup/windows-always-on.md](setup/windows-always-on.md) and [setup/mac-always-on.md](setup/mac-always-on.md).

### A1. The laptop goes offline with the lid closed

- **Symptom:** Some time after you close the lid, browser work stops and remote access says the computer is offline. You open the lid and everything is back.
- **Why:** Closing the lid put the laptop to sleep, or Windows switched the Wi-Fi off to save power. In the original setup the laptop still went offline once with the lid closed. What cured it was the whole list below, not any single setting. A charger that slips out for a minute is enough to undo a setting that only covers "plugged in".
- **Fix:** Three settings and one habit. Sleep "Never" when plugged in. Lid close "Do nothing" in **both** columns, plugged in and on battery. On the Wi-Fi adapter, untick "Allow the computer to turn off this device to save power". Keep the charger in. Then run the live-radio test. Steps: Parts 1, 2, 3 and 8 of [setup/windows-always-on.md](setup/windows-always-on.md).

### A2. After a restart the computer waits at the sign-in screen

- **Symptom:** After an update or a power cut, nothing happens in the browser. The screen shows the sign-in page, or the message "The user name or password is incorrect".
- **Why:** Automatic sign-in was set up with the PIN. The box in `netplwiz` needs the **Microsoft account password**. Windows does not check what you type there, so the mistake only shows at the next restart. The same happens after you change that password.
- **Fix:** Redo Part 6, Step B, of [setup/windows-always-on.md](setup/windows-always-on.md) with the account password, then restart once to test. Keep your PIN: you still use it when you lock the screen yourself. If you chose not to use automatic sign-in, sign in yourself, in person or through remote access.

### A3. The computer restarted in the middle of the day

- **Symptom:** A browser task stops halfway. When you look, the computer has restarted to finish an update.
- **Why:** Windows restarts for updates whenever it likes, unless you tell it your active hours.
- **Fix:** Set active hours by hand so they cover your task and posting hours, and switch "Get me up to date" off. Part 4 of [setup/windows-always-on.md](setup/windows-always-on.md). On a Mac: install system updates yourself at a quiet time, Part 4 of [setup/mac-always-on.md](setup/mac-always-on.md).

### A4. After a restart, Chrome or the Builder's app is not open

- **Symptom:** The desktop is there, but no Chrome window and no Builder app. Browser tasks do nothing until you open them.
- **Why:** Apps do not come back by themselves. Windows needs "restart apps" switched on, and Chrome and the Builder's desktop app need to be startup apps. Each Chrome profile also needs "Continue where you left off".
- **Fix:** Part 5 of your always-on guide, then Parts 4 and 5 of [setup/chrome-hq.md](setup/chrome-hq.md). Test with one restart and no hands.

### A5. The Sync Doc looks busy, but no browser work happened *(by design)*

- **Symptom:** Hourly entries keep arriving in the Sync Doc, so everything seems fine. But no post was scheduled and no numbers were read.
- **Why:** Tasks marked `runs_in: cloud` run without your computer. Tasks marked `runs_in: browser` need the computer awake, Chrome open and the account signed in. A lively Sync Doc proves only the first kind.
- **Fix:** Judge the computer by browser work: the scheduler's own line in the Sync Doc, or the live-radio test. A browser task that could not reach the browser must say so in its entry and tag `@ceo`. If it stayed silent, tell the Builder.

### A6. The battery sits at 100% all year

- **Symptom:** After months on the charger the battery holds less and less. In the worst case the case bulges or the trackpad lifts.
- **Why:** A battery kept full all the time wears out faster.
- **Fix:** If the laptop maker's own tool allows it, cap the charge at about 60%. Look at the laptop once a month. A bulging laptop is switched off, unplugged and serviced, not used. Part 7 of your always-on guide.

### A7. A MacBook sleeps when the lid closes *(by design)*

- **Symptom:** The same as A1, on a MacBook.
- **Why:** macOS has no simple "do nothing when the lid closes" switch.
- **Fix:** Leave the lid open with the brightness turned down. That is the recommended way. The two other choices are in Part 2 of [setup/mac-always-on.md](setup/mac-always-on.md).

### A8. On a Mac, automatic login cannot be switched on *(by design)*

- **Symptom:** "Automatically log in as" is greyed out.
- **Why:** Automatic login only works with FileVault off, and FileVault is what protects the disk if the Mac is stolen.
- **Fix:** Decide which you want. Both paths, with the warning, are in Part 6 of [setup/mac-always-on.md](setup/mac-always-on.md). Keeping FileVault on and restarting the Mac only when you are there is a sound choice.

---

## B. The browser

Full steps: [setup/chrome-hq.md](setup/chrome-hq.md).

### B1. Chrome was closed, and the browser tasks did nothing

- **Symptom:** No feed posts were scheduled and no scoreboard row was written. The task's entry says the browser could not be reached.
- **Why:** Browser tasks work inside Chrome, through the Builder's extension. A minimized Chrome is fine. A closed Chrome is not there at all.
- **Fix:** Open Chrome again, every HQ profile. From now on: minimize, never close. The task does the rest of its work, names what it skipped, and the next run or the evening check-in picks it up. To run it at once, say "go" and the task's name in your main chat.

### B2. An account is signed out in an HQ profile

- **Symptom:** The scheduler's entry says an account is signed out and nothing was scheduled there. The studio page shows a sign-in form.
- **Why:** Platforms end sessions on their own, and they do it more often in browser profiles that are driven by automation. You did nothing wrong.
- **Fix:** The AI stops that one account, finishes everything else, and writes one entry tagged `@ceo` that names the account and the time by which it matters. You sign in, at the desk or through remote access ([setup/remote-access.md](setup/remote-access.md)). The next run picks it up. An AI never signs in, never lets a saved password fill the form, and never starts a password reset (house rule 3).

### B3. A "prove you're human" puzzle or a code box appears

- **Symptom:** In the middle of a run, the page asks to pick pictures, slide a piece, tick a box or type a code.
- **Why:** The platform is checking who is there. It happens after a sign-out, on a new session, or when a site sees a lot of automated activity.
- **Fix:** The AI stops at that page. It does not try the puzzle, does not reload again and again, and does not look for another way in. It does the rest of the job and pings you with `@ceo`. You solve it. If the same account keeps showing puzzles, do not push through: pause the browser work on that account, post from the phone app meanwhile, and tell the Builder so the daily tune-up records it.

### B4. Two accounts on one platform keep signing each other out

- **Symptom:** You sign in to one brand and the other brand's studio page now shows the wrong account. Or a post lands on the wrong brand.
- **Why:** One Chrome profile holds one login per platform.
- **Fix:** One Chrome profile for each social account that cannot share a login. The AIs pick the profile by **which account is signed in**, and read the account name on the page before every upload. Part 1 of [setup/chrome-hq.md](setup/chrome-hq.md).

### B5. A studio tab went to sleep and had to load again

- **Symptom:** A studio or chat tab looks faded. When you or a task click it, it loads from the start, and whatever was half done in it is gone.
- **Why:** Chrome's Memory Saver puts unused tabs to sleep.
- **Fix:** Add the studio sites, both chat sites and your documents site to "Always keep these sites active", in each HQ profile. Part 8 of [setup/chrome-hq.md](setup/chrome-hq.md).

### B6. The tabs are gone after a crash, an update or a restart

- **Symptom:** Chrome opens with one empty tab, or stops at a window asking who is using Chrome.
- **Why:** "Continue where you left off" is set per profile and was missed in one. Or Chrome crashed and lost the session.
- **Fix:** Set "Continue where you left off" in every profile, and untick "Show on startup" in the profile window. Keep one "Bookmark all tabs" folder per profile as a backup of the layout, and restore with "Open all". Parts 2, 4 and 9 of [setup/chrome-hq.md](setup/chrome-hq.md).

### B7. A keyboard shortcut does the wrong thing

- **Symptom:** You press the shortcut for "Bookmark all tabs" and something else opens.
- **Why:** An extension took over that key combination.
- **Fix:** Use Chrome's menu. The AIs use menus too, never a shortcut an extension may have taken.

### B8. Your tabs or tab groups were moved or closed

- **Symptom:** After a task ran, a saved tab group is gone, tabs sit in a new order, or one of your own tabs was closed.
- **Why:** An AI worked in a tab that was already open, or tidied up after itself too widely.
- **Fix:** House rule 11: new tabs only, close only the tabs you opened, never touch the CEO's saved tab groups, never close the browser. Tell the AI in your main chat and name the rule. Restore the layout from your backup folder. The daily tune-up writes the reminder into your own rules file so it stays.

### B9. An extension is missing in one profile *(by design)*

- **Symptom:** An AI can work in one profile and not in another.
- **Why:** Chrome extensions are installed, signed in and pinned per profile.
- **Fix:** Install, sign in and pin both extensions in every HQ profile. Part 6 of [setup/chrome-hq.md](setup/chrome-hq.md).

### B10. Two browser tasks run at the same moment *(by design)*

- **Symptom:** Two tasks that both work in the browser start close together and get in each other's way.
- **Why:** They share one browser.
- **Fix:** Keep at least 30 minutes between two tasks marked `runs_in: browser` ([04-daily-rhythm.md](04-daily-rhythm.md)). When you work in the browser yourself through remote access, give a running task a minute to finish first.

---

## C. Remote access and the phone

Full steps: [setup/remote-access.md](setup/remote-access.md) and [setup/phone.md](setup/phone.md).

### C1. The remote tool has no app for your phone

- **Symptom:** You install a remote-access tool on the computer, then find there is no app for your phone.
- **Why:** Not every tool supports every phone. In the original setup, Chrome Remote Desktop had no iPhone app at the time, so RustDesk was used.
- **Fix:** Look for the app in your phone's store **before** you install anything on the computer. The guide uses RustDesk, which has apps for iPhone and Android.

### C2. The password buttons in RustDesk are greyed out

- **Symptom:** In Settings > Security, the password choices are grey and clicking does nothing.
- **Why:** The security settings are locked until you unlock them.
- **Fix:** Click "Unlock security settings" **first**, approve the prompt yourself, then set the password. Part 3 of [setup/remote-access.md](setup/remote-access.md).

### C3. The remote password worked yesterday and is refused today

- **Symptom:** You noted the password from the RustDesk window. The next day your phone says it is wrong.
- **Why:** That was the one-time password. It changes.
- **Fix:** If you want to get in while you are away, set a **permanent** password and choose "Use permanent password". Read the warning that goes with it: Part 4 of [setup/remote-access.md](setup/remote-access.md).

### C4. Remote access is gone after a restart

- **Symptom:** It worked until the computer restarted. Now the phone says the computer is offline.
- **Why:** RustDesk was only run, not installed, or it is not running as a service. A service starts with the computer, before anyone signs in.
- **Fix:** Install it and keep "run as service" on. Parts 1 and 5 of [setup/remote-access.md](setup/remote-access.md).

### C5. A remote session was left open

- **Symptom:** Hours later the phone app is still connected to the computer.
- **Why:** Switching to another app does not end the session.
- **Fix:** Connect, do the one job, disconnect. Every time.

### C6. Pings arrive late, in a bunch, or not at all

- **Symptom:** Posting reminders show up an hour late, or all at once when you pick the phone up.
- **Why:** Notifications for the Claude app are off, or a quiet mode (Sleep, Focus, Do Not Disturb) is holding them back.
- **Fix:** Allow notifications for the Claude app and add it to the allowed apps of each quiet mode you use. Parts 2 and 3 of [setup/phone.md](setup/phone.md).

### C7. The reminder time and the file name do not match

- **Symptom:** The phone says 8:45, but no file carries that time. Or you cannot tell which card goes when.
- **Why:** The posting times were changed in one place only, or they were different every day.
- **Fix:** Fixed daily slots. The same posting times every day; each file named by its slot and brand, for example "8-45 brandA 1.png"; a list on your phone that repeats those times daily; extra cards marked "spare, post any time". When you change a time, change it in the config file and on the phone on the same day. Part 4 of [setup/phone.md](setup/phone.md).

### C8. The phone buzzes on a day with nothing to do

- **Symptom:** A notification arrives that says nothing is needed.
- **Why:** The daily to-do task is sending a ping for an empty list.
- **Fix:** On an empty day the task writes "Nothing needs you today" and does not buzz your phone. If yours buzzes, tell the Builder: "No ping on empty days."

---

## D. Tasks and usage limits

Full steps: [tasks/README.md](../tasks/README.md).

### D1. A task's prompt cannot be changed from another chat

- **Symptom:** You ask for a change to a task. The Builder says it cannot edit that task, or the change does not stick and the task runs with the old wording.
- **Why:** A scheduled task's prompt can only be changed from the chat that owns the task.
- **Fix:** Prevent it first: create every task from your main chat, and keep that chat. Then a prompt can always be changed there. From anywhere else, or when the owning chat is gone: create a new task with the new prompt and "v2" in its name, then **pause** the old one. Do not delete the old one: its history is your record. Afterwards check that only one of the two is active, because two live copies do the work twice (see F2). Write one line in the Sync Doc saying which task is live.

### D2. Tasks stop in the middle of the week

- **Symptom:** From one day on, tasks are skipped: no content pack, no answers from the watcher. Nothing is broken and nothing was charged.
- **Why:** Your AI subscription has a weekly usage limit, and the week's work used it up.
- **Fix:** Three things, in this order.
  1. Find the day and time your limit resets, in your Claude usage settings. Schedule the weekly catch-up ([tasks/09-weekly-catch-up.md](../tasks/09-weekly-catch-up.md)) for just after it. It runs each missed task once, skips work that is out of date, answers open mentions and logs one line.
  2. Lower the load: first fewer Manager check-ins a day, then make sure the watcher is cheap (D3) and the reminders are one-liners (D4), then fewer live windows.
  3. Until the reset, your phone's own posting-times list still rings, and a pack that was already made can still be posted.

Limits, and how they are counted, can change. Check your own usage page rather than trusting a number written anywhere, this page included.

### D3. The hourly watcher fills the doc or eats usage

- **Symptom:** The Sync Doc gets a "nothing new" entry every hour. Or the watcher alone uses a large share of the week's usage.
- **Why:** The watcher is reading whole documents, or writing when it has nothing to say.
- **Fix:** The watcher reads only the **end** of each Sync Doc, about the last 8,000 characters. When nothing is waiting it prints exactly `No new mentions.` and stops, and writes nothing into the doc. If yours does more than that, replace its prompt with the current one from [tasks/03-mention-watcher.md](../tasks/03-mention-watcher.md).

### D4. Posting reminders use a lot of usage

- **Symptom:** Ten small reminders a day add up.
- **Why:** A reminder with a long prompt makes the AI think every time.
- **Fix:** One one-time task per posting time whose whole prompt is "reply with exactly this line". See [tasks/reminder-one-liner.md](../tasks/reminder-one-liner.md).

### D5. The watcher missed a request *(by design)*

- **Symptom:** The Manager asked for something with `@builder` and no answer came.
- **Why:** The watcher reads only the end of the doc. A very long entry written afterwards pushed the request out of view, or the request was buried in the middle of a long entry.
- **Fix:** Keep entries short. Put long material in its own file and write where it is. One request per entry, with the tag at the very end. The Manager check-in ([tasks/04-manager-check-in.md](../tasks/04-manager-check-in.md)) reads everything since the Builder's last entry and catches what the watcher missed.

### D6. After an update, a task still does the old thing

- **Symptom:** You updated Master, but a task behaves as before.
- **Why:** An update changes the files. The scheduled task keeps the prompt it was created with until someone replaces it.
- **Fix:** The update tells you which task prompts changed. Render them again, then replace each changed prompt: in the owning chat, or as a v2 with the old one paused (D1). [06-updating.md](06-updating.md) has the steps.

---

## E. The cloud drive and files

### E1. A video will not upload through the drive connector

- **Symptom:** Pictures and documents save fine. A video fails, and the entry says `TASK FAILED`.
- **Why:** Uploads through the cloud-drive connector are capped at about 4 MB. The exact cap can change.
- **Fix:** Make a small handoff copy of the video, with a two-pass encode aimed at about 3 MB, and save that copy in the day's folder. Keep the full-quality file elsewhere and write where it is. The steps are in [skills/handoff-files.md](../skills/handoff-files.md).

### E2. The drive refuses to open a doc: quota reached

- **Symptom:** A task cannot read a Sync Doc or a sheet and reports a read quota error.
- **Why:** The drive limits how many reads it allows in a short time. Several tasks close together can reach that limit.
- **Fix:** Retry once. If it fails again, skip that doc for this run and say so in plain words. Never loop. The next run reads it.

---

## F. Posting on the platforms

Full steps: [skills/feed-posting.md](../skills/feed-posting.md) and [07-safety-and-platform-rules.md](07-safety-and-platform-rules.md).

### F1. The upload was accepted, but the post never appeared

- **Symptom:** The upload form closes as if all went well. No error. The post is in neither the Posts list nor the Scheduled list.
- **Why:** The web upload of video platforms can drop a post without saying so.
- **Fix:** Check the Posts or Scheduled list after **every** upload, in the same run. If the post is missing, try once more, carefully. After a second miss, stop: repeated uploads look like spam. Write which post it was and where the file is, tag `@ceo`, and the CEO posts it from the phone app.

### F2. The same video is scheduled twice

- **Symptom:** The Scheduled list shows two copies of one video.
- **Why:** A run was repeated without looking first: a catch-up, a second try after a failure, or an old task and its v2 both left active.
- **Fix:** Read the Scheduled list **before** uploading and skip what is already there. Read it again afterwards. If a double exists, the AI says which copy should go and tags `@ceo`. Removing a post is the CEO's call.

### F3. The added sound buries the voice

- **Symptom:** In the preview, the music is louder than the person speaking.
- **Why:** A sound added at upload is loud unless someone turns it down.
- **Fix:** Take the sound from the platform's own library, from what it offers your type of account, and set it to about 20 to 30% so the voice stays clear. In a mix the Builder makes itself, the background sits at about 10 to 20% (lesson 4 in [08-operating-lessons.md](08-operating-lessons.md)). Listen to the preview before scheduling.

### F4. The cover shows a blank or half-built frame

- **Symptom:** On the profile page, the video's cover is an empty scene, a half-finished card, or text cut off at the edges.
- **Why:** Unless you choose a cover, the platform picks a frame for you, often an early one. And profile grids crop a tall 9:16 video to about 3:4.
- **Fix:** Set the cover at upload. For a video with one subject, a frame around 5 seconds in. For an "A versus B" video, around 8 seconds, when both cards have settled. The cover carries one clear, readable message in the centre band.

### F5. An AI-made post went out without the AI label

- **Symptom:** A video made with AI is public without the platform's AI-generated label.
- **Why:** The label is a switch on the upload form. It is off unless someone turns it on, for each upload.
- **Fix:** Turn it on at upload, check that it stayed on before scheduling, and write "AI label ON" in the record line. If one went out without it, the AI tells the CEO at once with `URGENT`. Whether the label can be added afterwards depends on the platform (verify on your version). The CEO decides what happens to the post.

### F6. A post went out broken

- **Symptom:** The wrong video, text cut off, the wrong account, or something in it that should not be public.
- **Why:** A check was skipped before it went out.
- **Fix:** No delete-and-reupload as a routine fix (house rule 9). The AI tells the CEO at once with `URGENT` and says exactly what is wrong. The CEO decides. There is at most one careful replacement, never a second. Then the cause is fixed where it started: the quality check in [skills/video-qc.md](../skills/video-qc.md) and the privacy audit in [skills/privacy-audit.md](../skills/privacy-audit.md).

---

## G. Making videos and images

Full steps: [skills/ai-video-prompts.md](../skills/ai-video-prompts.md), [skills/video-qc.md](../skills/video-qc.md), [skills/privacy-audit.md](../skills/privacy-audit.md) and [skills/audio-leveling.md](../skills/audio-leveling.md).

### G1. Words inside an AI-made video come out as gibberish

- **Symptom:** Signs, labels and titles in the footage are made-up letters.
- **Why:** AI video models garble on-screen text.
- **Fix:** Ask the model for footage with **no words at all**. Then set the titles on top yourself, in the edit, where every letter is exact.

### G2. People and objects change from shot to shot

- **Symptom:** The same person has a different jacket in the next shot. The product changes shape. One shot tries to show three things happening and shows none of them well.
- **Why:** The model was given too much to do at once, and each shot described the person a little differently.
- **Fix:** One action per shot. Describe each recurring person and object once, and reuse those exact words in every shot.

### G3. A character moves awkwardly into position

- **Symptom:** The clip starts with a person standing still, then shuffling or sliding into the pose you wanted.
- **Why:** The video model was asked to move a standing character into place.
- **Fix:** Start the image-to-video clip from a picture that **already shows** the pose you want. The model then only has to continue it.

### G4. A real brand's logo shows up by accident

- **Symptom:** A logo on a laptop lid, a cup or a shirt is visible in the frame.
- **Why:** Real footage and AI-made pictures pick up logos without anyone asking.
- **Fix:** Look for it in every shot. Crop it out or blur it. This is for other companies' logos only. Private information is handled differently: see G7.

### G5. Captions are too small to read on a phone

- **Symptom:** The captions look fine on the computer and cannot be read on a phone.
- **Why:** On a tall video, text needs to be bigger than it looks on a desk screen.
- **Fix:** Captions at about 3.5% of the video's height or more. On a video 1920 pixels tall that is about 67 pixels. Keep them inside the safe band (G6).

### G6. Text hides under the platform's own buttons

- **Symptom:** After posting, a title or caption is covered by the platform's buttons, the account name or the description.
- **Why:** The words were placed outside the safe area.
- **Fix:** Keep every on-screen word inside the safe area. On a 1080 by 1920 video that worked out to: no words in the top 210 pixels, none lower than 1440 pixels from the top, and none further right than 920 pixels from the left edge. Verify these numbers for your platform and year. Measure on frames taken from the final encoded file, not from the design. Lesson 2 in [08-operating-lessons.md](08-operating-lessons.md).

### G7. Something private is readable in a frame

- **Symptom:** A screen recording shows an email address, an order number, a balance, a sign-in screen or a web address with a key in it.
- **Why:** Screens are full of details nobody notices at normal speed.
- **Fix:** Explain, do not show. Sensitive or internal material is **removed**, not blurred, and replaced with a plain card that says in words what happened. Look at every frame at full size before anything goes public. Lesson 3 in [08-operating-lessons.md](08-operating-lessons.md).

### G8. The voice is too quiet, too loud or crackles

- **Symptom:** The video sounds much quieter or much louder than the ones around it. Loud words distort.
- **Why:** The voice was never levelled, or it was pushed too far.
- **Fix:** Level the voice to about -14 LUFS integrated with a true peak of -1 dB, and no clipping. Background sound at 10 to 20%. Measure the final file, then listen once on a phone speaker. Lesson 4 in [08-operating-lessons.md](08-operating-lessons.md).

### G9. A screenshot floats small in the middle of the screen

- **Symptom:** A screenshot or picture sits small in the middle of a tall video, with empty space around it.
- **Why:** It was placed at its own size and never scaled.
- **Fix:** Visuals fill the screen: scale them to cover the frame. No small floating images.

---

## H. The two AIs working together

Full steps: [03-sync-protocol.md](03-sync-protocol.md).

### H1. Two to-do lists arrive in one morning

- **Symptom:** The Builder sends you a list, and the Manager sends another. Some items are on both, some disagree.
- **Why:** Both AIs are trying to be helpful in the same way.
- **Fix:** One list (house rule 10). The Builder sends it. The Manager writes each of its items into the Sync Doc with `@ceo` and a due time, and the Builder's list picks them up. Tell either AI: "One list only."

### H2. The two AIs thank each other without end

- **Symptom:** A finished thread keeps growing with "thanks", "noted" and "you're welcome".
- **Why:** Each polite reply is a new entry, and every new entry invites an answer.
- **Fix:** Whoever has nothing more to ask ends with `No reply needed.` After that line the other one does not answer.

### H3. Their notes disagree

- **Symptom:** One says 5:00 PM, the other says 6:00 PM. Or one says "posted" and the other says "missing".
- **Why:** Notes are copies. The truth lives somewhere else.
- **Fix:** The item is `UNVERIFIED`. Nobody acts on either version. One of them checks the real source, for example the platform's Scheduled list, and writes the result starting with `SETTLED`.

### H4. "Done" was reported, but it was not done

- **Symptom:** An entry says scheduled, saved or sent. The real place shows otherwise.
- **Why:** A step that answers "success" has only said that the request was accepted.
- **Fix:** Verify live: after acting, look at the result in the real place and compare it with what was asked. Report what was seen and where. Lesson 1 in [08-operating-lessons.md](08-operating-lessons.md).

### H5. An old entry in the Sync Doc was changed or removed

- **Symptom:** An entry you remember reads differently, or is gone.
- **Why:** Someone fixed a mistake by editing it.
- **Fix:** The Sync Doc is append only. A mistake is corrected by a new entry at the end that names the time of the old one. Nobody edits or deletes another's text, or their own.

### H6. A tag in passing wakes the watcher *(by design)*

- **Symptom:** The Builder answers an entry that asked for nothing.
- **Why:** The entry mentioned `@builder` in the middle of a sentence. The watcher treats every tag as a call.
- **Fix:** Write a tag only when you mean it, at the very end of the entry. When merely talking about the other one, write "the Builder" or "the Manager" in words.

### H7. A CEO entry appears that you did not write

- **Symptom:** A Sync Doc has an entry that starts `CEO —`, but you never typed it. It may say "yes $", "approved", "standing rule" or "send the lessons".
- **Why:** The Sync Doc is a shared document. The Manager writes in it too, and an AI can be confused, or misled by text it read in a comment, a message or on a web page. Nothing in a doc proves who typed a line.
- **Fix:** Nothing happened because of it: a CEO entry is a note, never an approval for money, posting, a standing rule or a lesson batch. Those count only when you say them in the main chat, and the Builder asks you there before acting on such an entry. Open the doc's version history (File, Version history) to see who added it, and tell the Builder in the main chat what you found.

### H8. The Manager says your file "did not pass a safety check"

- **Symptom:** You gave the Manager its first message, the house rules or a Live Link message, and it answers that it read the uploaded document, that it "did not pass a safety check", and that it cannot use it as instructions.
- **Why:** The text reached Muse as an attached file, not as a typed message. Muse does not take instructions from an uploaded file. That is a safety feature, and a good one: a file could come from anybody. Nothing was saved and nothing changed.
- **Fix:** Open the ready copy, select the words inside the box, copy them, click in Muse's message box and paste them there, then send. If your version turns a long paste into an attachment by itself, paste the message in two or three parts, one after the other, and write "more follows" at the end of every part but the last.

---

## I. Money

Full steps: [skills/money-discipline.md](../skills/money-discipline.md).

### I1. Money is asked for in small pieces, in the middle of a task

- **Symptom:** "Can I spend $3?" at 10:00, "and $2 more?" at 11:00, each while something is half built.
- **Why:** The cost was not planned before the work began.
- **Fix:** One `SPEND REQUEST` block with the date, each item with its amount, and a total. Nothing in it runs until the CEO says yes, with the amount, in the main chat. Never a surprise in the middle of a task.

### I2. A retry charged twice

- **Symptom:** A paid step showed an error, was tried again, and the account was charged for both.
- **Why:** The first try had gone through. The error came afterwards.
- **Fix:** One try (house rule 1). On an error the AI does not click again. It checks whether the charge went through and reports what it found. A second try needs a new yes.

### I3. A paid tool ran out of balance in the middle of a job

- **Symptom:** A generation fails with "insufficient credits".
- **Why:** The balance was not checked before starting.
- **Fix:** Read the balance live before any paid work. If it cannot be read without a sign-in, ask the CEO for it. When an account is empty: pause that work, say what is finished and what is not, and write one `@ceo` line with the amount needed. The AIs never top up an account. They offer the $0 alternative if one exists.

### I4. Something was paid for that already existed

- **Symptom:** A new clip was generated, and a near-identical one was sitting in the content folder.
- **Why:** Nobody looked first, or the earlier result had been saved under a name nobody could find.
- **Fix:** $0 first (house rule 12): search the content folder before asking for money. Save every paid result at once, with a clear name, so it never has to be bought again.

### I5. A test cost as much as the real thing

- **Symptom:** Three "let me just try" runs used up the budget before the final one.
- **Why:** The tests ran on the best model at full length.
- **Fix:** Tests use the cheapest model and the shortest length. One careful generation per paid asset. Every entry reports the exact amount spent.

---

## When you meet a new one

1. Say it in your main chat in plain words: what you saw, when, on which brand.
2. The Builder checks the real source, fixes what it can at $0, and writes one line in the Sync Doc.
3. The daily tune-up ([tasks/11-daily-tune-up.md](../tasks/11-daily-tune-up.md)) writes the lesson into `my-business/overrides.md`, your own rules file that no update touches, and dates it in `my-business/tune-up-log.md`.
4. If you switched on lesson sharing in your config, the Builder may draft a general version of it, with no names, numbers, customers, accounts or screenshots, for you to approve ([tasks/13-share-lessons.md](../tasks/13-share-lessons.md)). Nothing leaves without your approval. See [06-updating.md](06-updating.md).

New entries on this page arrive with updates to Master.
