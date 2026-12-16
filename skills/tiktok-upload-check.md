---
name: "tiktok-upload-check"
used_by: "the Builder and the Manager when a TikTok video is scheduled; feed-posting"
---

# TikTok upload check

Catch the quiet failures in TikTok Studio: wrong account, doubled post, missing sound, wrong cover.

## When to use

- Every time a TikTok video is scheduled or checked again.

House rules that apply: 2 (posting only inside the OK), 3 (no sign-ins), 9 (no doubles).

## Steps

### Verify the account in the window before acting

- Read the profile handle in the exact browser window you are about to use, and match it character for character to the account the task names before the first upload.
- Stop without acting when the handle does not match, and do not use a saved login belonging to a different TikTok account to fill the gap.
- Check the sign-in state in the account's own window before you report that the account is signed out, because a sign-out in one window does not prove the account is signed out everywhere.
- Treat TikTok Studio as its own surface, separate from the main TikTok site, and verify the handle and sign-in state inside Studio itself before you call an account signed in, signed out or unblocked.
- Do not conclude an account is signed out of Studio when the direct Studio address fails to load in that profile, and try reaching Studio through the main TikTok site path in the same profile first.
- Read the scheduled list in Studio when you check scheduled posts, and do not judge a schedule from the published column or the public profile alone.
- Stop the run and notify the CEO when that account's own window needs a login code or human verification help, and do not struggle silently or keep retrying.
- At a verification puzzle, stop at once, go read-only and tell the CEO. A person solves it.

### Audit the live Studio lists before scheduling

- Before you schedule a video, open the live posted list and the live scheduled list in TikTok Studio for that account and search both for the product or topic you are about to schedule.
- Treat the live Studio lists as the source of truth for what is already posted or scheduled, and do not trust a sheet tag, a scan note or a build note that says a product was never filmed or never posted.
- Stop and flag the duplicate to the CEO when the product or topic already appears in either live list, and name the date it was posted or the time it is scheduled for.
- Schedule the duplicate only on the CEO's explicit yes after that flag, and record that yes as an override in the run report instead of treating the product as never posted.
- Pick a replacement product that appears in neither live list when the CEO does not override, and run the same audit on the replacement before you schedule it.

### Check the file before upload

- Verify the file duration matches the expected version before upload, and treat a filename or a file size alone as insufficient proof of which version the file is.
- Measure the audio in the finished file before upload and record the measured result, rather than relying on a filename, a player impression or the maker's claim.
- Reject a file with no audio track, dead silence or no audible sound on measurement, and send it back for a fix instead of scheduling it.
- Scan the rendered frames and on-screen text in the finished file against the approved script and the current standing terms for that account before upload.
- Reject a file with ghosted or doubled text, or with any superseded claim, price or policy line, even when the rest of the file matches the approved version.
- Confirm the framing keeps words, letters, people and images inside the safe area the account standard requires, unless the prompt deliberately called for a look that breaks that rule.
- Confirm the AI label, the caption and the scheduled time in the audience timezone before you submit the schedule.

### Set the cover and sound in Studio

- Read the cover standard recorded for that account before opening Studio, because a scheduled post cover cannot be edited in Studio web.
- Set the cover at upload on the exact frame type the account standard names for that slot, such as the full intro card for a card slot or a presenter frame for a presenter slot, and never leave the cover on the opening frame by default.
- Pick a settled frame for the cover, avoid a first frame that is still fading in or a frame with no readable message, and check the cover as Studio renders it, keeping the full headline text inside the center band that stays visible in the rendered crop.
- Reject a cover when any headline word is clipped at an edge in the rendered preview, and pick a different frame or a tighter headline placement instead of scheduling it.
- Select the sound inside Studio at upload when the account standard calls for a platform sound, and confirm the selection is shown before you schedule.
- Do not add a default or reused music bed file during a finishing pass, and reject a finished file that carries a music bed the account standard has retired.
- When the posting note names a sound from TikTok, select that exact named sound inside Studio, confirm it is shown before you schedule, and flag it in the hands-needed list when it can only be added in the app.
- Report a scheduled post and a live post as different states, with the scheduled time and timezone for each post.

### Order the batch and check the public grid

- Post or schedule a multi-video batch in the exact order the account standard names for that batch, because posting order decides the order the videos appear in on the public profile grid.
- Work out the intended public grid row before the first upload, including which video lands on the left, in the middle and on the right, and keep that target in front of you while you schedule.
- Open the actual public profile after the batch posts and compare the top grid row, tile by tile, with the intended row and with the cover look of the posts already on that profile.
- Do not call a batch done until that public grid check passes, and name any tile whose cover or position differs from the standard instead of reporting the batch as finished.
- Build every story card that belongs to a batch in the same run as the batch itself, and confirm the cards exist before you close the run.

### Guard destructive fixes

- Echo the exact cover plan back in plain words and wait for the CEO's yes before you delete or re-upload a scheduled post to change its cover.
- Prevent sound, cover and label errors at upload instead of using delete and re-upload as the routine fix.
- When a post went out broken, tell the CEO what is wrong and wait. Delete and upload again only after their yes, once.
- Never upload a replacement while the old post is still scheduled, because that creates a duplicate.

### Better ways

- Ask the CEO to schedule from the TikTok app when the same web schedule silently fails twice for the same account, and record the web failure plainly instead of retrying a third time.
- Send a file that fails sound, framing or cover checks back to its maker unscheduled, with the failed check named, instead of scheduling it and fixing it later.

### Last step

- Write one entry in the brand's Sync Doc: what was checked, what was found, what is still open. End it with what was spent.

## Checks

- [ ] The handle in the window matches the brand, letter for letter.
- [ ] The post is in the live Scheduled list once, with sound, cover and AI label.

## Never

- Never try to solve a "prove you're human" check. Stop and tell the CEO.
- Never upload a second copy while the first is still scheduled.

## Cost

$0.
