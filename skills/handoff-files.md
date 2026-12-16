---
name: "handoff-files"
used_by: "the Builder and the Manager for every file that changes hands; tasks 01, 02, 04 and 06"
---

# Handoff files

How files are named, sized and placed so the other AI, the tasks and the CEO can always find them, and so nothing is lost or bought twice. Most "I cannot find the file" problems between the two AIs come from a file that lived only on one computer, carried a vague name, or was too big for the drive connection.

## When to use

- Every time a file is made for someone else: a video for the Manager to check, a card for the pack, a clip for the scheduler, a file for the CEO to post.
- When a video is bigger than the drive connection accepts (gotcha E1).
- When a file is replaced by a better version.
- When the Manager cannot open files on the always-on computer and needs a copy in the drive.

House rules that apply: 3 (no sign-in to get around a limit), 7 (no secrets in files or names), 12 ($0 first: reuse what was already made). Operating lessons 1 and 7 ([docs/08-operating-lessons.md](../docs/08-operating-lessons.md)).

## Steps

### Where files live

1. **The shared place is the content folder** in the CEO's drive (the `content_folder_name` and `content_folder_id` lines of the form). Every day has its own folder inside it, named `YYYY-MM-DD`, for example `2026-03-04`. A file the other AI, a task or the CEO needs goes there.
2. **Full-quality videos** that are too big for the drive connection stay on the always-on computer, in a folder named `Master full quality`, inside your Documents folder, with the same day folders: `Master full quality/2026-03-04/`. The same file name is used in both places, so each copy is found from the other.
3. **Skills for the Manager:** if the Manager cannot open files on the computer, the Builder keeps copies of the skills it needs as documents in a folder named "Skills" inside the content folder, and refreshes a copy when an update changes that skill ([README.md](README.md)).
4. Nothing that is needed by someone else lives only in a chat, only in a download folder, or only on the desktop.

### Names

5. Name every file so that a person can tell what it is without opening it: **the slot or the date, the brand's `short_name`, what it shows**, and the version when there is more than one.
   - story cards: `8-45 sunnyside 1.png`, spares `spare sunnyside 1.png` ([story-cards.md](story-cards.md)),
   - feed videos: the planned time, the brand, a word or two: `12-00 sunnyside oven.mp4`,
   - paid results and footage: the date, the brand, what it shows, the length: `2026-03-05 sunnyside oven-door 5s.mp4`, with its prompt beside it as `2026-03-05 sunnyside oven-door 5s.txt`,
   - the small handoff copy of a video: the same name with ` small` before the ending: `12-00 sunnyside oven small.mp4`.
6. Use only letters, numbers, spaces and hyphens. No colons, slashes or quotation marks: some systems refuse them. A time is written with a hyphen: `8-45`, not `8:45`.
7. The calendar row's "File name" cell holds the exact name of the file to post, so the scheduler finds it.

### Size: the drive's upload limit

8. Uploads through the cloud-drive connection are capped at about **4 MB**. The exact limit can change: if an upload fails with a size error, the cap is lower than you thought. Pictures and documents almost never reach it. Videos often do.
9. For a video over the limit, make a **small handoff copy** aimed at about **3 MB**, with a two-pass encode. The target bitrate comes from the length: 3 MB is about 24,000 kilobits, divided by the seconds, minus 96 for the sound.

   ```bash
   IN="12-00 sunnyside oven.mp4"
   OUT="12-00 sunnyside oven small.mp4"
   DUR=$(ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "$IN")
   VB=$(awk -v d="$DUR" 'BEGIN { v = int(24000 / d) - 96; if (v < 150) v = 150; print v }')
   ffmpeg -v error -y -i "$IN" -vf "scale=720:-2" -c:v libx264 -b:v ${VB}k -pass 1 -passlogfile handoff -an -f mp4 /dev/null
   ffmpeg -v error -y -i "$IN" -vf "scale=720:-2" -c:v libx264 -b:v ${VB}k -pass 2 -passlogfile handoff -c:a aac -b:a 96k -movflags +faststart "$OUT"
   ls -l "$OUT"
   rm -f handoff-0.log handoff-0.log.mbtree
   ```

   On Windows in Git Bash, write `NUL` instead of `/dev/null`. A 12-second test video came out at about 3.0 MB this way. A long video gets a low bitrate: past about a minute the small copy is for checking and previews only.
10. Check the size of the small copy before uploading. If it is still over the limit, run step 9 again with `24000` lowered to `20000`.
11. Save the small copy in the day's folder and keep the full-quality file in `Master full quality/` on the computer. Write where each one is. The scheduler uploads the full-quality file when it is on the computer ([feed-posting.md](feed-posting.md)); the small copy is what the Manager, the pack and the CEO open on a phone.
12. If the CEO or the Manager truly needs the full-quality file in the drive, the Builder can upload it through the drive's own web page in a new browser tab, where the connection's limit does not apply (verify on your version). That page is the CEO's own drive, already signed in: the Builder never signs in to it.

### Versions

13. Never overwrite a file someone may already have used. When a file is replaced:
    - the new file takes the planned name, so the pack, the calendar and the reminders still point to the right thing,
    - the old file is kept with ` v1` added (` v2` for the next one): `12-15 sunnyside 2 v1.png`,
    - the change is written in the Sync Doc (and in the pack doc as "REVISED", for story cards).

### If an upload fails

14. Try once more. If the drive refuses again, carry on with the other files and write a `TASK FAILED` line with what failed, what was tried, what is done and where the file is now. Never loop. A read quota error on a doc is the same: try once more, then skip that doc for this run and say so (gotcha E2).

### Record

15. Every handoff entry says **where** the file is, in one line, with a link when there is one:

    ```
    BUILDER — Mar 4, 9:40 AM PT (update): Sunny Side Bakery "new oven" video ready for your check. Small copy (2.9 MB): 2026-03-04 folder, "12-00 sunnyside oven small.mp4". Full quality (41 MB) on the always-on computer: Master full quality/2026-03-04/, same name. $0 spent. @manager
    ```

## Checks

- [ ] Every file someone else needs is in the content folder, in the right day folder.
- [ ] Every name says the slot or date, the brand and what it shows, with no colons or slashes.
- [ ] Every video handed over through the drive connection is under the limit, as a small copy if needed.
- [ ] The full-quality file is kept, and the entry says where.
- [ ] A replaced file kept its planned name, and the old one was kept as v1.
- [ ] The handoff entry names the place of each copy and ends with what was spent.

## Never

- Never leave a file that someone else needs only on the computer, only in a chat or only in a download folder.
- Never delete the full-quality file after making the small copy.
- Never overwrite a file that may already have been downloaded or posted, without keeping the old one as v1.
- Never put a customer's details, a password, a key or a code in a file name or a shared file.
- Never sign in to a drive or storage page to get around the upload limit.
- Never loop on a failed upload.

## Cost

$0.
