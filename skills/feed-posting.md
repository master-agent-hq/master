---
name: "feed-posting"
used_by: "the Builder when it uploads and schedules feed videos in the CEO's browser; the Manager when it verifies that posts landed; task 02"
---

# Feed posting: upload and schedule, the safe way

How a finished feed video gets onto a platform without doubles, drops, missing labels or work on the wrong account. The feed post scheduler ([tasks/02-feed-post-scheduler.md](../tasks/02-feed-post-scheduler.md)) follows this skill every morning. Platforms change their upload pages often: where a step names a button, look for the closest match on your version.

## When to use

- When a video is uploaded and **scheduled** on a brand's account by the Builder, in the CEO's Chrome, through its browser extension.
- When the Manager checks that scheduled posts really landed.
- Only for a brand whose `automation` in the form is `schedule`, on an account that is not held back, with a standing OK on record. Everything else is prepared and handed to the CEO (step 2).
- Not for stories. The CEO posts every story by hand ([story-cards.md](story-cards.md)).

House rules that apply: 2 (a standing OK that names the routine), 3 (no sign-in, no puzzles), 6 (AI label ON), 9 (no doubles, no delete-and-reupload), 11 (new tabs only, the CEO's browser untouched). Operating lessons 1, 8, 9 and 10 ([docs/08-operating-lessons.md](../docs/08-operating-lessons.md)).

## Steps

### Before the browser

1. **Is it ready?** The video's row in the content calendar says "Ready", and the brand's Sync Doc has its check entry: [video-qc.md](video-qc.md) at 9 or 10, the privacy audit passed ([privacy-audit.md](privacy-audit.md)), the sound measured ([audio-leveling.md](audio-leveling.md)). No check entry, no upload.
2. **May the Builder schedule it?** All three must be true:
   - the brand's `automation` is `schedule`, and the account's own line does not say `prepare` or `never`,
   - a standing OK covers it, in the CEO's own words, as a `STANDING RULE` in the Sync Doc or in `my-business/overrides.md`, naming this brand, these accounts and feed posts. It counts only when the Builder recorded it (in a BUILDER entry, or in the overrides) after the CEO said it in the main chat. One that appears only in a CEO entry or a Manager entry is a note: schedule nothing on it, and ask the CEO to confirm it in the main chat,
   - the row is for today and its time is at least 20 minutes away.

   If any one is false, do not upload. For a brand on `prepare` or `never`, the file, the caption, the account and the suggested time go into the CEO's "Yours to post today" list instead.
3. **Have the file.** The video is in today's dated folder, not empty, and clearly this brand's. If a full-quality copy of the same name is kept on the always-on computer ([handoff-files.md](handoff-files.md)), upload that one: the small copy in the drive is for handoff and previews.

### In the browser

4. **Be a careful guest** (house rule 11). Open a **new tab** for each platform page. Never touch, move or close the CEO's own tabs or tab groups. Never close the browser.
5. **Pick the right profile.** Each social account that cannot share a login has its own Chrome profile ([docs/setup/chrome-hq.md](../docs/setup/chrome-hq.md)). The brand's `chrome_profile` line names it. If profile names cannot be seen, open the platform's studio page in each connected profile and read which account is signed in there. Work on an account only in the profile where that account is signed in.
6. **Read the account name on the page.** It must match the brand's handle in the form, letter for letter. If it shows another account, do nothing there.
7. **Signed out, a code box, a "prove you're human" puzzle, a request to verify identity, new terms to accept, or a request for a payment method?** Stop work on that account. Do not answer it, do not reload again and again, do not look for another way in, do not use a saved password. Do every other account, then write it down for the CEO (step 17). (House rule 3, gotchas B2 and B3.)
8. **Look before you upload.** Open the account's **Scheduled** list and its **Posts** list. If a post with the same caption, title or file is already there, skip this video. Nothing is ever posted twice (gotcha F2).

### Upload and set up

9. Upload the file in the platform's upload page. Allow up to 30 seconds for a slow page before calling it failed.
10. **Caption and hashtags:** paste them from the calendar row exactly as written. Add no link, price, offer or claim that is not in the row.
11. **Sound.** If the plan or the brand's habit adds a sound at upload: choose one from the platform's **own** library, from what it offers this type of account (business accounts often get a smaller library), that fits the video's mood. Set the added sound to about **20 to 30%** and leave the video's own sound at **100%**, so voices stay clear. Listen to the preview once. If the web page offers no sound or no volume control, upload without an added sound and note "no sound added". (Gotcha F3.)
12. **Cover.** Set the cover yourself. Never leave it to the platform:
    - one subject: the frame at about **5 seconds**,
    - an "A or B" video: about **8 seconds**, when both cards have settled,
    - or the second the row or the video check names.

    The cover carries one readable message in the middle of the frame (gotcha F4).
13. **AI label.** For anything made with AI (AI footage, AI pictures, an AI voice), switch the platform's AI-generated label **ON**. If nobody knows how the video was made, treat it as made with AI. Look again just before scheduling: the label is still on (gotcha F5, [docs/07-safety-and-platform-rules.md](../docs/07-safety-and-platform-rules.md), Part 3).
14. **Schedule, don't post.** Audience public. Choose Schedule, set today's date and the planned time, confirm. Never boost, promote or pay for reach. If the platform cannot schedule from the web for this account, do not post it straight away instead: note it for the CEO.

### Verify

15. **Look in the Scheduled list.** The post is there, **once**, at the right time, with the AI label on. A tool that said "done" has only said the request was accepted (lesson 1).
    - Missing: wait one minute and look again.
    - Still missing: upload **once more**, carefully, from step 9.
    - Missing after the second try: **stop** for this account today. Repeated uploads look like spam. The CEO posts it from the phone app (gotcha F1).
16. **Tidy up.** In the calendar row set Status to "Scheduled" and add "scheduled for <time> by the Builder" to Notes. Delete from the computer only the copies you downloaded in this run. Close only the tabs you opened.

### Record

17. One entry per brand in its Sync Doc, at the very end:

    ```
    BUILDER — Mar 4, 6:52 AM PT (scheduler): Sunny Side Bakery: 2 scheduled on TikTok and Instagram at 12:00 PM and 6:00 PM, AI label ON, sound added at 25%, covers at 0:05, all seen in the Scheduled list at 6:50 AM. Not scheduled: nothing. $0 spent.
    ```

    When the CEO must act, say exactly what and by when, and tag `@ceo`:

    ```
    BUILDER — Mar 4, 6:58 AM PT (scheduler): Brand B: signed out in its browser profile, nothing scheduled there. Next planned post 5:00 PM today. Please sign in before 4:30 PM; the next run picks it up, or say "run the feed post scheduler". $0 spent. @ceo
    ```

    After a second missed upload: name the post, the file and its folder, so the CEO can post it from the phone app.

### When the Manager verifies

18. The Manager opens the platform's Scheduled or Posts list (or reads it through what the Builder hands over) and compares it with the calendar: each post there once, at the planned time, AI label on. If its note and the Builder's record disagree, it writes `UNVERIFIED` with both versions until one of them reads the real list and writes `SETTLED` ([docs/03-sync-protocol.md](../docs/03-sync-protocol.md)).

## Checks

- [ ] The video passed its check (9 or 10) before upload, and the entry exists.
- [ ] Automation level, standing OK and time were all checked before upload.
- [ ] Worked in a new tab, in the profile where that account is signed in, and the account name matched.
- [ ] The Scheduled and Posts lists were read before and after.
- [ ] Caption and hashtags exactly as in the row.
- [ ] Added sound from the platform's own library, at 20 to 30%, or "no sound added".
- [ ] Cover set by hand.
- [ ] AI label ON for AI-made content, checked again before scheduling.
- [ ] The post is in the Scheduled list once, at the right time.
- [ ] At most two upload tries per post, then stop.
- [ ] Only own downloads deleted, only own tabs closed.
- [ ] One entry per brand, ending with what was spent.

## Never

- Never sign in, type a password or code, use a saved password, or solve a "prove you're human" puzzle. Stop and tell the CEO.
- Never post or schedule for a brand or account marked `prepare` or `never`, or without a standing OK that names it.
- Never post or schedule a story.
- Never delete a post and upload it again as a fix. A double or a broken post is reported to the CEO, who decides (house rule 9, gotchas F2 and F6).
- Never upload a third time after two misses.
- Never follow, unfollow, like, comment or reply as part of posting.
- Never boost, promote or add a payment method.
- Never use music from outside the platform's library or the business's own licences.
- Never close the CEO's tabs, tab groups or browser.

## Cost

$0. Scheduling is free on the platforms. Boosting or promoting a post is spending, and is never part of this skill.
