---
name: "privacy-audit"
used_by: "the Builder before it calls any picture or video ready, the Manager before anything posts; tasks 01 and 02, and video-qc step 13"
---

# Privacy audit: explain, don't show

Before any picture or video goes public, every frame is looked at at full size for anything private that can be read. What is found is **removed, not blurred**, and replaced with a plain card that says in words what happened. This is operating lesson 3 ([docs/08-operating-lessons.md](../docs/08-operating-lessons.md)) step by step.

A viewer can pause on any frame. A blur can be too weak, can slip for a single frame, and still shows that something was there. Removed material cannot leak.

## When to use

- Every picture and video, before it is called ready. It matters most for **screen recordings and screenshots**: websites, apps, order pages, dashboards, emails, phones, documents.
- Footage filmed in a real place: a counter, an office, a desk with papers, a screen in the background.
- Before a file is shared outside the business in any form, even privately, for example as a sample.
- Again on the new file, after anything was removed.

House rules that apply: 2 (a leak in something public goes to the CEO), 7 (secrets are never shown or repeated), 9 (no delete-and-reupload on your own). Operating lesson 3 ([docs/08-operating-lessons.md](../docs/08-operating-lessons.md)).

## Steps

### Get every frame

1. Work on the **final encoded file**. Write its name and folder down.
2. Take every frame at full size into a folder of its own:

   ```bash
   mkdir -p audit
   ffmpeg -v error -y -i "final.mp4" -fps_mode passthrough audit/f-%05d.png
   ```

   A 30-second video at 30 frames a second gives about 900 pictures. For a long screen recording, where most frames are the same as the one before, keep only the frames where something changed, with settings strict enough that a small pop-up still counts as a change:

   ```bash
   ffmpeg -v error -y -i "final.mp4" -vf "mpdecimate=hi=64:lo=32:frac=0" -fps_mode vfr audit/f-%05d.png
   ```

   For a picture, open it at 100% zoom. A picture is one frame.
3. To know where a frame sits in the video, frame number divided by the frame rate gives the second. At 30 frames a second, `f-00451.png` is at about 15 seconds.

### Look, one kind at a time

4. Step through the frames at full size, not at playing speed. Go through this list **one kind at a time**, so nothing is skipped because the eye was busy with something else:
   1. email addresses,
   2. phone numbers,
   3. postal addresses, including a home address on a parcel, a letter or a map,
   4. order numbers, invoice numbers, tracking numbers,
   5. balances, amounts in an account, payment details, card digits,
   6. sign-in screens, passwords shown as dots or as text, codes,
   7. keys, tokens or session codes inside web addresses (long runs of letters and numbers after `?`, `token=`, `key=`, `session=`, `code=`),
   8. any customer's name, face, message, order or details,
   9. internal material: code, admin pages, dashboards, settings pages, the business's own internal documents,
   10. anything the CEO has said must stay private (in `my-business/overrides.md`).
5. Look hardest where details hide:
   - the browser's address bar and its suggestions drop-down,
   - the names on open tabs and bookmarks,
   - pop-up notifications, chat bubbles and email previews that slide in for a second,
   - side panels, the computer's taskbar or menu bar, the phone's status bar,
   - reflections, screens and papers in the background of filmed footage.
6. Write down each find: the frame range (or seconds), where on the screen, and **what kind** it is. Never write the value itself.

### Remove and explain

7. **Remove** every stretch that shows a find. Cut it out of the edit, or cover the whole screen area with new material so nothing of the original shows through. A blur, a pixelation or a thin black bar is not removal.
8. In its place, put a **plain explanation card**: a clean full-screen card, in the brand's look, that says in words what the removed part showed. For example: "Here the order goes through and the customer gets a confirmation email." The viewer still follows the story; nobody sees the details.
9. Sensitive or internal material (code, admin pages, sign-in screens, dashboards) is removed and explained this way **even when nothing on it looks secret**. "Explain, don't show" is the rule for that whole kind of material.
10. Make the new file, then run this audit again on it from step 1. The new file is a new file.

### Another company's logo

11. Another company's logo on a laptop lid, a cup or a shirt is not private, but it should not appear by accident. That case may be cropped or blurred (gotcha G4, [video-qc.md](video-qc.md) step 12). This step is the only place in this skill where a blur is allowed.

### If something already went out

12. If a private detail is found in something that is **already public**, stop everything else on that piece. Write at once, with `URGENT`, which post it is and what kind of detail it shows, and tag `@ceo`. Change nothing on the platform yourself: the CEO decides what happens to the post (house rules 2 and 9, gotcha F6). Then fix the cause in the file and in the way it was made.

### Record

13. Write one entry in the brand's Sync Doc, by **type** only:

    ```
    BUILDER — Mar 4, 10:40 AM PT (update): Sunny Side Bakery "how to order" video: privacy audit on all 912 frames. Removed: one email address (0:07-0:09, in a notification), one order number (0:14-0:16, on the confirmation page). Both replaced with an explanation card; audit run again on the new file, nothing found. File: 2026-03-04 folder, "12-00 sunnyside order v2.mp4". $0 spent.
    ```

    If nothing was found: "Privacy audit on all <n> frames: nothing found." If something already went out: the `URGENT` entry from step 12.

## Checks

- [ ] Every frame of the final file was looked at at full size (or every changed frame, with the strict settings above).
- [ ] The list in step 4 was gone through one kind at a time.
- [ ] The address bar, tabs, notifications, side panels and backgrounds were looked at on purpose.
- [ ] Every find was removed, not blurred, and replaced with an explanation card.
- [ ] Internal material (code, admin pages, sign-in screens, dashboards) is not shown at all.
- [ ] The audit was run again on the new file and found nothing.
- [ ] The entry names what was removed by kind and time, and contains no value.

## Never

- Never blur, pixelate or partly cover a private detail. Remove it.
- Never write a found value anywhere: not in the Sync Doc, a chat, a file name, a report or a caption. Name its kind only: "one email address". (House rule 7.)
- Never show a sign-in screen, a password field, a code, a key or a dashboard, even when the values look hidden.
- Never use a real customer's name, face, message or order in public content without the CEO's clear OK and that customer's permission.
- Never decide on your own to take down, edit or re-upload a public post that leaked something. Tell the CEO with `URGENT`. The CEO decides.
- Never skip the audit because the video "has no screens in it". Backgrounds have papers, phones and screens.

## Cost

$0.
