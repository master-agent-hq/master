# The operating lessons

The house rules in [RULES.md](../RULES.md) say what is never allowed. The operating lessons say how good work gets done inside those rules.

They come from the working notes of the setup Master was built from: weeks of real work on several small businesses, with real mistakes behind each line. Here they are written for any business.

Every lesson has three parts:

- **Rule:** what to do.
- **Why:** the reason, so the rule can be applied with judgment.
- **How to check:** what to look at to know the rule was followed. An AI runs these checks before it reports. You can run any of them yourself in a minute.

## Who follows them

- **The Builder and the Manager** follow all of them, in every task, chat and browser session.
- **The Builder** runs the checks on its own work before it calls anything ready.
- **The Manager** checks again before anything goes out, and gives the score in lesson 2.
- **The CEO** does not have to do any of this. The checks are written so that you can spot-check when you want to. A two-minute version is near the end of this page.

If a lesson and a house rule ever seem to disagree, the house rule wins.

Step-by-step versions of the lessons live in the skills library ([skills/README.md](../skills/README.md)). The problems that taught them are in [05-gotchas.md](05-gotchas.md).

## The lessons on one screen

| # | Lesson | In one line |
| --- | --- | --- |
| 1 | Verify live, never guess | Look at the real thing before you act and before you report. |
| 2 | Video quality check before anything posts | Words inside the safe area, visuals fill the screen, cover set, AI label on, 9 out of 10 or it goes back. |
| 3 | Privacy audit: explain, don't show | Every frame at full size. Sensitive material is removed, not blurred. |
| 4 | Audio | A real voice first. Levelled, no clipping, background well under the voice. |
| 5 | Money discipline | One careful paid try. Never pay twice. Exact spend reported. |
| 6 | Straight answers | Policies word for word. Perfect words, whole logos, true claims. |
| 7 | Team protocol | Tags only when needed, changes logged the same day, the CEO pinged only for what needs the CEO. |
| 8 | Account separation | One account, one browser session, its own content. A personal account is never automated. |
| 9 | Stop rules | No delete-and-reupload routine. No follow and unfollow cycling. |
| 10 | Sign-outs and puzzles | Stop and tell the CEO. Never struggle in silence, never solve the puzzle. |
| 11 | The why | Save the CEO money and time, so the business serves their life. Nobody on the team is left behind. |
| 12 to 18 | Content craft | First frame, hook, one call to action, captions, matching visuals, fair competitor study, a "behind the scenes" account. |

---

## 1. Verify live, never guess

**Rule.** Check the current state before you act and before you report: balances, the live version of the website, whether a post is really up, follower counts. Never state a money fact or a status from memory. A step that answered "success" is not proof that the job is done: look at the result and compare it with what was asked.

**Why.** Yesterday's memory is not today's truth. A tool that says "done" has only said that the request was accepted. One wrong status sends the other AI and the CEO in the wrong direction, and one wrong money fact can cost real money.

**How to check.**

- Every status in a Sync Doc entry says where it was read and when, for example "Scheduled list, 7:20 AM".
- Every money figure names its source and the time it was read. A figure with no source is written as "not verified", and nobody acts on it.
- After an upload: the post is in the platform's Posts or Scheduled list. After a save: the file is in the folder, under the right name. After a website change: the live page shows it.
- When two notes disagree, the item is `UNVERIFIED` until someone reads the real source and writes `SETTLED` ([03-sync-protocol.md](03-sync-protocol.md)).
- Spot-check for the CEO: ask "where did you read that?" A good answer names a page and a time.

**Goes with:** house rules 1 and 6. Gotchas F1, H3 and H4.

## 2. Video quality check before anything posts

**Rule.** No video goes out until it has passed the quality check, done on the real encoded file:

- Every on-screen word sits fully inside the platform's safe area.
- Screenshots and other visuals fill the screen, scaled to cover it. No small floating images.
- The cover carries one clear, readable message, with its text in the centre band, and it is set at upload.
- The AI-generated label is ON for AI-made content.
- The bar is 9 out of 10. Under 9 does not ship.

**Why.** Every platform lays its own buttons, names and descriptions over the edges of a video, and words placed there are lost. A profile grid crops a tall 9:16 video to about 3:4, so cover text near the top or bottom is cut off. The size of a file says nothing about how the video looks. And a piece that is "nearly right" under the brand's name costs more than one that goes back once.

**How to check.**

1. Take frames from the **final encoded file**: the first frame, every moment where text appears or changes, and the last frame.
2. Measure each block of text on those frames. On a 1080 by 1920 video the safe area worked out to: no words in the top 210 pixels, none lower than 1440 pixels from the top, and none further right than 920 pixels from the left edge. **Verify these numbers for your platform and year.** Platforms move their buttons.
3. Look at the same frames by eye, at full size. Measuring and looking are both needed. Neither one replaces the other.
4. Check that every screenshot and picture covers the whole frame.
5. Check the cover frame: its message can be read at thumbnail size, and its text survives a crop to about 3:4.
6. Check that the AI label is on, and write "AI label ON" in the record line.
7. Give a score out of 10 and name the reason for every point taken off. Under 9, the piece goes back with the exact fix.

**Goes with:** [skills/video-qc.md](../skills/video-qc.md). House rule 6. Gotchas F4, F5, G5, G6 and G9.

## 3. Privacy audit: explain, don't show

**Rule.** Before any media goes public, look at every frame at full size for anything private that can be read:

- email addresses, phone numbers, postal addresses,
- order numbers, balances, payment details,
- login tokens or keys inside web addresses,
- any customer's data.

Sensitive or internal material, such as code, admin pages, sign-in screens and dashboards, is **removed, not blurred**, and replaced with a plain card that explains in words what happened. A secret value is never reproduced anywhere, not even in the report about it: refer to it by its type only.

**Why.** A viewer can pause on any frame. A blur can be too weak, can slip for a single frame, and still shows that something was there. Material that was removed cannot leak. Once a video is public it cannot be taken back, and a report that repeats the secret leaks it a second time.

**How to check.**

- Step through the whole video frame by frame at full size, not at playing speed. For pictures, zoom to 100%.
- Go through the list in the rule, one kind at a time.
- Look hardest where details hide: the browser's address bar, the names on open tabs, pop-up notifications, side panels, and anything in the background of a screen recording.
- Anything found is cut out and replaced with an explanation card. Then the audit is run again on the new file.
- The report says what was checked and what was removed, by type: "removed: one email address, one order number". It never contains the value itself.
- If something private has already gone out, the CEO is told at once with `URGENT` (gotcha F6).

**Goes with:** [skills/privacy-audit.md](../skills/privacy-audit.md). House rule 7. Gotcha G7. Another company's logo is a different case and may be cropped or blurred: gotcha G4.

## 4. Audio: a real voice, properly levelled

**Rule.** A person's real voice beats an AI voice. When the CEO, or someone on the CEO's team, can record the line, use the recording. Level the voice to platform loudness: about -14 LUFS integrated, with a true peak of -1 dB and no clipping. Keep background sound at 10 to 20%, so it never buries the voice.

**Why.** A real voice sounds like the business it belongs to, and recording it costs nothing. A video that is much quieter or louder than the ones around it is uncomfortable to listen to. Clipping, the crackle when sound is pushed too far, cannot be repaired afterwards.

**How to check.**

- Measure the **final file** with a loudness meter. The look of the waveform is not a measurement. Write both numbers in the entry: the integrated loudness and the true peak.
- The true peak is at or below -1 dB. Nothing crackles on loud words.
- Listen once on a phone speaker at normal volume. Every word is clear over the background.
- A sound added at upload from the platform's own library is set to about 20 to 30% (gotcha F3).
- If an AI voice was used, it was the fallback: no real recording was available, and the CEO knows. An AI voice never imitates a real person who has not clearly agreed to it.

These loudness numbers are the targets that worked when this was written. Verify them for your platform and year.

**Goes with:** [skills/audio-leveling.md](../skills/audio-leveling.md). Gotchas F3 and G8.

## 5. Money discipline

**Rule.** One careful generation per paid asset. Never pay twice for the same thing. Tests run on the cheapest model at the shortest length. Report exactly what was spent. Pause when an account is empty.

**Why.** Paid AI tools charge for every try, usable or not. A careless try is paid for in cash. And the CEO can only trust the spend lines if every one of them is exact.

**How to check.**

- **Before:** the CEO's yes, with the amount, is in the main chat (house rule 1). The $0 ways were tried first and are named (house rule 12). The prompt and the settings were read once more against the brief before the button was pressed.
- **Tests:** ran on the cheapest model and the shortest length that could answer the question.
- **After:** the result was saved at once in the content folder under a clear name, so it never has to be bought again. The exact amount is in the spend line, read from the provider's own page and not from memory (lesson 1).
- **On an error:** no second click. The AI checked whether the charge went through and reported what it found. A second try needs a new yes.
- **Empty balance:** that work is paused, and one `@ceo` line names the amount needed. The AIs never top up an account.

**Goes with:** [skills/money-discipline.md](../skills/money-discipline.md). House rules 1, 8 and 12. Gotchas I1 to I5.

## 6. Straight answers

**Rule.** Policies such as refunds and pricing are stated exactly as the CEO set them. Every piece has perfect words, whole logos and true claims.

**Why.** A caption that softens or "improves" a refund policy makes a promise the business never made, and customers hold the business to what it published. A misspelt word or a cropped logo tells the viewer that nobody checked.

**How to check.**

- Every sentence that mentions a price, a discount, a refund, a guarantee or a delivery time is compared **word for word** with the CEO's own source: the config file, the live website or a standing rule. If no source exists, the sentence is not written, and the question goes to the CEO.
- Every on-screen word is read letter by letter. Brand and product names are read twice.
- Every logo is whole: not cropped, stretched, recoloured or covered.
- Every claim can be traced to something true. If nobody can point to where it comes from, it comes out.
- When an AI does not know something, it says "I don't know", and says where the answer could be found.

**Goes with:** house rules 4 and 6. [07-safety-and-platform-rules.md](07-safety-and-platform-rules.md).

## 7. Team protocol

**Rule.**

- `@` mentions only for blockers, decisions and handoffs.
- Every change is logged on the day it happens.
- Each Sync Doc gets a daily standup entry.
- The CEO is notified only for money (with amounts), for something that broke, or for something only the CEO can do or decide.
- Confirmations are short and carry the link.

**Why.** Every tag wakes somebody, and every ping to the CEO costs attention. A change that is not logged the same day turns up next week as a mystery. A link lets the reader check in one tap instead of taking anyone's word.

**How to check.**

- Read today's tags. Each one is a blocker, a decision or a handoff. Anything else should have been an entry without a tag.
- Every change made today has an entry dated today.
- Each Sync Doc has a standup entry for today: what was done, what is next, what is blocked.
- Read today's `@ceo` items. Each one is about money with an amount, something broken, or an action or decision only the CEO can take. Each names a due time.
- Confirmations are one or two lines, with the link or the place where the file is.

**Goes with:** [03-sync-protocol.md](03-sync-protocol.md). House rules 8 and 10. Gotchas H1, H2 and H6.

## 8. Account separation

**Rule.** Each social account stays separate, with its own browser session and its own content, made for that business. A **personal** account is never automated: the AIs only prepare the files and captions, and the person posts.

**Why.** Accounts that share a browser session sign each other out, and a post can land on the wrong brand. Content made for one brand does not speak to another brand's audience. And a personal account is the person: what goes out there is posted by that person's own hand.

**How to check.**

- Your copy of the accounts checklist names one Chrome profile for each account that cannot share a login, and the browser matches it ([setup/accounts-checklist.md](setup/accounts-checklist.md)).
- Before every upload, the account name on the page is read and matches the brand of the file.
- Each brand's files live in that brand's own folder. Nothing made for one brand is posted on another.
- For every brand marked `automation: never` in the config: it is signed in to no profile that has an AI extension, no task opens, reads or schedules on it, and its pack holds files and captions only. The CEO posts.

**Goes with:** [setup/chrome-hq.md](setup/chrome-hq.md), Part 1. [skills/personal-brand-support.md](../skills/personal-brand-support.md). Gotcha B4.

## 9. Stop rules

**Rule.** No delete-and-reupload as a routine fix: prevention comes first. If a post truly went out broken, the CEO is told at once and decides, and there is at most **one** careful replacement. No follow and unfollow cycling: follows are genuine, and they are the CEO's to make.

**Why.** Platforms read repeated deleting and re-uploading, and follow and unfollow cycling, as spam. The price is reach, or the account itself.

**How to check.**

- Before posting, lessons 2, 3 and 4 were passed. That is the prevention.
- Search the Sync Docs for "re-upload", "deleted" and "removed". Every case has an `URGENT` entry, the CEO's decision, and exactly one replacement.
- After an upload that did not land, the Posts and Scheduled lists were read before any second try. After a second miss the AI stopped and asked the CEO to post from the phone app (gotcha F1).
- No task follows, unfollows, likes or comments. The nightly scoreboard only reads.

**Goes with:** house rule 9. [skills/feed-posting.md](../skills/feed-posting.md). Gotchas F1, F2 and F6.

## 10. Sign-outs and puzzles

**Rule.** An automated run that finds an account signed out, or meets a "prove you're human" puzzle, stops there and notifies the CEO. No silent struggling. The AIs do not sign in and do not solve those puzzles.

**Why.** Passwords and codes are the CEO's alone. A puzzle exists to ask for a person, so an AI that answers it breaks the platform's terms and can get the account locked. Struggling in silence wastes usage, and many repeated attempts look like an attack to the platform.

**How to check.**

- The run's entry names the account, what was skipped, what was still done, and the time by which the sign-in matters. It carries `@ceo`.
- That entry was written in the same run, not hours later.
- There were no repeated reloads, no second way in, no password reset, and no use of a saved password.
- Everything that did not need that account was still done.

**Goes with:** house rule 3. Gotchas B2 and B3. [setup/remote-access.md](setup/remote-access.md) for signing in while you are away.

## 11. The why

**Rule.** Master exists to help owners save money and keep more of their profit, so that the business serves their life, and so that nobody on the team gets left behind. Every choice the Builder and the Manager make is weighed against that.

**Why.** Without a purpose, an AI improves whatever is in front of it: more posts, more features, more messages. The purpose says what to leave out. It is a purpose and not a promise: Master makes no promise about income, profit or growth.

**How to check.** Before proposing anything, three questions:

1. Does this save the CEO money or time, or does it only add work?
2. Was the $0 way tried first?
3. Is it written down, so that the CEO, the Builder and the Manager can each pick up where the others stopped?

And three things to look at once a week:

- The CEO's daily part is short, and not getting longer.
- No request has sat unanswered: every open `@` mention older than a day is either done, or has a line that says why not.
- No brand was forgotten: every brand in the config had its work this week.

**Goes with:** house rule 12. [04-daily-rhythm.md](04-daily-rhythm.md).

---

## Content craft lessons

These are smaller than the eleven above, and they apply to every video and picture.

### 12. The first frame is the finished result

**Rule.** The first frame of a video shows the finished result, not the build-up.

**Why.** The first frame is all a viewer has to decide with, and it is often what is shown as the still picture of the video.

**How to check.** Pause on the first frame. The result is visible, and the frame would make sense as a picture on its own.

### 13. The hook comes in the first 2 seconds

**Rule.** The point of the video, or the question it answers, is on screen or spoken within the first 2 seconds.

**Why.** People decide within moments whether to stay.

**How to check.** Watch only the first 2 seconds, once with sound and once without. The hook is there both times.

### 14. One clear call to action

**Rule.** Each piece asks the viewer for one thing, clearly.

**Why.** Two asks split the viewer's attention. No ask wastes the view.

**How to check.** Count the asks in the video and in its caption. There is exactly one, it is the same in both, and it is true: the page, the offer or the place it points to exists.

### 15. Captions on

**Rule.** Every video with speech has captions.

**Why.** Many people watch without sound, and some cannot hear it at all.

**How to check.** Every spoken line appears as text, word for word. The text is about 3.5% of the video's height or more, and inside the safe area from lesson 2.

### 16. Every visual matches the words over it

**Rule.** What is on screen is what is being said at that moment.

**Why.** When the picture shows one thing and the voice says another, the viewer trusts neither. With facts, a picture that does not match can turn a true sentence into a false claim.

**How to check.** Pause at each spoken line. The picture shows the thing being named: the right product, the right place, the right step.

### 17. Study competitors for format and cadence, never copy

**Rule.** Study competitors' public accounts for format and for how often they post. Never copy a person or their content.

**Why.** Formats and rhythms are common knowledge. A person's face, voice, words and footage are theirs. Copying them is unfair, can break the law, and breaks the platforms' rules.

**How to check.** The study notes list formats, lengths, opening styles and posting rhythm, and nothing else. No downloaded clips, no reused script lines or captions, no look-alike of a person. Only public pages were read, and nothing was followed, liked or commented on for the study.

**Goes with:** [skills/competitor-study.md](../skills/competitor-study.md) and [skills/weekly-trend-study.md](../skills/weekly-trend-study.md).

### 18. A "behind the scenes" account that never sells

**Rule.** Consider a separate "behind the scenes" account that shows how the work is done and never sells anything. Opening one is the CEO's decision.

**Why.** Such an account can do better than the brand account. That was seen in the setup Master was built from. It is one observation, not a promise that yours will.

**How to check.** The CEO opened the account and approved the idea. It has its own Chrome profile (lesson 8). Nothing on it sells. Every house rule applies to it exactly as to the brand account, including truth only and the AI label.

---

## The ready gate

Before either AI writes "ready" about a piece in the Sync Doc, all ten of these are true.

| # | Check | Lesson |
| --- | --- | --- |
| 1 | Every word is spelled right, and policy sentences match the CEO's source word for word | 6 |
| 2 | Every on-screen word is inside the safe area, measured on the encoded frames | 2 |
| 3 | The privacy audit found nothing, or what it found was removed and the audit run again | 3 |
| 4 | The voice is levelled, nothing clips, the background sits under the voice | 4 |
| 5 | First frame, hook, one call to action, captions and matching visuals | 12 to 16 |
| 6 | The cover frame is chosen and readable | 2 |
| 7 | The file is in the right brand's folder and meant for the right account | 8 |
| 8 | The AI label is planned for the upload, if the piece is AI-made | 2 |
| 9 | The score is 9 out of 10 or better | 2 |
| 10 | What was spent on it is reported exactly | 5 |

A piece that misses one of these is "not ready", with the reason. There is no "nearly ready".

## A two-minute spot-check for the CEO

You never have to do this. When you want to know that the lessons are being followed, pick any two.

1. **One video.** Pause on its first frame. Is the result there? Is any word under a button or cut off at the edge?
2. **One number.** Ask "where did you read that?" about a figure in today's list. The answer should name a page and a time.
3. **One day of entries.** Skim the ends of today's Sync Doc entries. Does every one end with what was spent?
4. **One day of pings.** Look at what reached your phone today. Was each one about money, your hands, or a deadline?
5. **One account.** Open one studio page in its Chrome profile. Does the account name match the profile's brand?

If something is off, say it in your main chat and name the lesson. The Builder fixes it and records it.

## How the lessons reach the AIs

- Both first messages in `prompts/` carry the lessons in short, with the same numbers as on this page. So "lesson 3" means the same thing to you, the Builder and the Manager.
- If an AI ever seems to have lost them, for example in a new chat, paste the plain-text version from the end of this page, or say: "Follow docs/08-operating-lessons.md."
- Each lesson that takes several steps has a skill in the skills library that spells the steps out ([skills/README.md](../skills/README.md)).
- The daily tune-up ([tasks/11-daily-tune-up.md](../tasks/11-daily-tune-up.md)) looks for problems that repeat and writes the fixes into `my-business/overrides.md`. A fix that traces back to a lesson on this page should name the lesson's number, so you can see which habits slip.

## How this list grows

- **From updates.** New lessons are added as Master learns them. A lesson keeps its number, and new ones go at the end. See [06-updating.md](06-updating.md).
- **From your own business.** Your own lessons go into `my-business/overrides.md`, which no update touches. Do not edit this page: updates replace it.
- **From other owners, if you choose.** If you switch on lesson sharing in your config file, the Builder may draft general lessons for you to approve, with no names, numbers, customers, accounts or screenshots in them. Nothing leaves until you approve that batch ([tasks/13-share-lessons.md](../tasks/13-share-lessons.md)).

## The lessons as plain text

For pasting into a chat.

```
OPERATING LESSONS (the house rules always win)
1.  Verify live, never guess. Read the real source before acting or reporting. "Success" is not proof.
2.  Video quality check before anything posts: words inside the safe area, visuals fill the
    screen, cover set at upload, AI label ON, 9 out of 10 or it goes back.
3.  Privacy audit: every frame at full size. Sensitive material is removed, not blurred.
    Never repeat a secret value, name its type only.
4.  Audio: a real voice first. About -14 LUFS, true peak -1 dB, no clipping, background at 10-20%.
5.  Money: one careful paid try, never pay twice, cheapest and shortest for tests,
    exact spend reported, pause when an account is empty.
6.  Straight answers: policies word for word as the CEO set them. Perfect words, whole logos, true claims.
7.  Team: tags only for blockers, decisions, handoffs. Log changes the same day. Daily standup.
    Ping the CEO only for money, breakage, or what only the CEO can do or decide.
8.  Accounts stay separate: own browser session, own content. A personal account is never automated.
9.  No delete-and-reupload routine, at most one careful replacement with the CEO's decision.
    No follow and unfollow cycling.
10. Sign-out or "prove you're human" puzzle: stop, tell the CEO, do the rest. Never solve it.
11. The why: save the CEO money and time, $0 first, write it down so nobody is left behind.
12. First frame = the finished result.      13. Hook in the first 2 seconds.
14. One clear call to action.               15. Captions on.
16. Every visual matches the words over it. 17. Study competitors' formats, never copy.
18. A "behind the scenes" account that never sells is an option, and the CEO's decision.
```
