---
name: "video-qc"
used_by: "the Builder before it calls a video ready, the Manager before anything posts; tasks 01 and 02"
---

# Video quality check

The check every video passes before it goes anywhere public. It is done on the real, final file, by measuring and by looking. It ends with a score out of 10: under 9, the video goes back with the exact fix. This is operating lesson 2 ([docs/08-operating-lessons.md](../docs/08-operating-lessons.md)) step by step.

## When to use

- Every feed video, before anyone writes "ready" about it in the Sync Doc or sets its calendar row to "Ready".
- Every changed version of a video. A fix is a new file, and a new file is checked again from step 1.
- A still picture for a story or a post uses the same safe-area, size and privacy steps (2, 4, 5 and 7). [story-cards.md](story-cards.md) has the numbers for story cards.
- Not a replacement for the privacy audit. Step 7 runs [privacy-audit.md](privacy-audit.md) in full.

House rules that apply: 6 (truth only, AI label ON), 7 (nothing secret on screen), 9 (prevention instead of delete-and-reupload), 12 ($0 first: fix with what exists). Operating lessons 2, 6 and 12 to 16 ([docs/08-operating-lessons.md](../docs/08-operating-lessons.md)).

## Steps

### Get the facts of the file

1. Check the file you are about to judge is the **final encoded file**, the one that will be uploaded. Not the edit, not the design, not an earlier export. Write down its file name and folder.
2. Read its basic facts:

   ```bash
   ffprobe -v error -show_entries stream=codec_type,width,height,r_frame_rate:format=duration,size -of compact "final.mp4"
   ```

   A tall feed video should be 1080 wide and 1920 high, have one video stream and, if anyone speaks or music plays, one audio stream. Note the length in seconds. A file that is not what the plan says (wrong shape, no sound when sound was planned, the wrong length) goes back now.

### Take the frames you will judge

3. Make a folder for this check, then take these frames from the final file, at full size:

   ```bash
   mkdir -p qc
   # the first frame
   ffmpeg -v error -y -i "final.mp4" -frames:v 1 qc/first.png
   # the last frame
   ffmpeg -v error -y -sseof -0.1 -i "final.mp4" -update 1 qc/last.png
   # one frame at every cut or big change of picture
   ffmpeg -v error -y -i "final.mp4" -vf "select='eq(n\,0)+gt(scene\,0.3)'" -fps_mode vfr qc/change-%03d.png
   # two frames a second, so no moment with words is missed
   ffmpeg -v error -y -i "final.mp4" -vf "fps=2" qc/t-%04d.png
   ```

   File `t-0001.png` is the frame at 0 seconds, `t-0002.png` at 0.5 seconds, and so on.
4. Find every moment where words appear, change or leave the screen. If a title appears between two of the two-a-second frames, take that exact moment too: `ffmpeg -v error -y -ss 3.2 -i "final.mp4" -frames:v 1 qc/at-3.2.png`.

### Measure the words

5. **Safe area.** Every platform lays its own buttons, account name and description over the edges of a video. On a 1080 by 1920 video, the safe area that worked out was:
   - no words in the top **210** pixels,
   - no words lower than **1440** pixels from the top,
   - no words further right than **920** pixels from the left edge.

   **Verify these for your platform and year.** Platforms move their buttons. If a platform publishes its own safe-zone guide, it wins, and the change goes into your own rules through the daily tune-up.

   Draw the no-word zones over every frame that has words on it, and look:

   ```bash
   for f in qc/first.png qc/last.png qc/change-*.png qc/t-*.png qc/at-*.png; do
     [ -e "$f" ] || continue
     ffmpeg -v error -y -i "$f" -vf "drawbox=x=0:y=0:w=iw:h=210:color=red@0.4:t=fill,drawbox=x=0:y=1440:w=iw:h=ih-1440:color=red@0.4:t=fill,drawbox=x=920:y=0:w=iw-920:h=ih:color=red@0.4:t=fill" "${f%.png}-zones.png"
   done
   ```

   No letter, not even part of one, may touch a red zone. A word that is half inside counts as outside.
6. **Measure, don't estimate.** When a word sits close to a line, measure it. If the Builder set the words itself, read their position and size from its own edit settings and write them down. If not, crop the strip around the word at full size and read the pixel rows where the letters start and end:

   ```bash
   # the strip from 1380 to 1500 pixels down, full width, to see whether a caption crosses 1440
   ffmpeg -v error -y -i qc/t-0009.png -vf "crop=1080:120:0:1380" qc/strip.png
   ```

7. **Size.** Captions and any small text are about **3.5% of the video's height or more**. On a 1920-pixel-tall video that is a font size of about 67 pixels; the capital letters of such a font stand roughly 45 to 50 pixels tall on the frame. Smaller text cannot be read on a phone, however good it looks on a computer.
8. **Spelling and truth.** Read every on-screen word letter by letter. Read brand and product names twice. Compare every price, offer, date and claim word for word with its source: the form, the live website, the research sheet or a standing rule (lesson 6). A word with no source comes out.

### Look at the pictures

9. **Visuals fill the screen.** Every screenshot, photo and clip is scaled to cover the whole frame. No small picture floating in the middle with empty space around it. To find black or empty borders, run:

   ```bash
   ffmpeg -hide_banner -nostats -i "final.mp4" -vf "cropdetect=24:2:0" -an -f null - 2>&1 | grep -o "crop=[0-9:]*" | sort | uniq -c
   ```

   On a full-frame 1080 by 1920 video the answer is `crop=1080:1920:0:0`. Any smaller size means bars or empty space somewhere. Find the moment and look.
10. **Nothing black or frozen by mistake:**

    ```bash
    ffmpeg -hide_banner -nostats -i "final.mp4" -vf "blackdetect=d=0.5:pix_th=0.10,freezedetect=n=0.003:d=1" -an -f null - 2>&1 | grep -E "black_|freeze_"
    ```

    No output means no black stretch of half a second and no frozen stretch of a second. Anything it lists is looked at: a still end card held on purpose is fine, a stuck frame in the middle is not.
11. **The craft lessons** (lessons 12 to 16):
    - The **first frame** shows the finished result, not the build-up. It makes sense as a picture on its own.
    - The **hook** is on screen or spoken within the first **2 seconds**. Watch them once with sound and once without: it is there both times.
    - There is **one** call to action, the same one in the video and the caption, and it is true: the page, offer or place exists.
    - Every spoken line has a **caption**, word for word.
    - Every picture **matches the words** over it at that moment: the right product, place or step.
12. **Other companies' logos.** Look for logos on laptops, cups, clothes, signs and screens. Crop or blur another company's logo (gotcha G4). Private details are a different case: step 13.

### The other checks

13. **Privacy.** Run [privacy-audit.md](privacy-audit.md) on this same file. Its result goes into this check.
14. **Sound.** If the video has sound, measure it as [audio-leveling.md](audio-leveling.md) says, and write the two numbers down: integrated loudness and true peak. Listen once on a phone speaker.
15. **Cover.** Choose the cover frame now, so the person or task that uploads it can set it:
    - a video with one subject: the frame at about **5 seconds**,
    - an "A or B" video: the frame at about **8 seconds**, once both cards have settled,
    - or the second the calendar row names.

    Take that frame and check two things. Its message reads in one glance at thumbnail size. Its words survive the profile grid's crop: grids crop a tall video to about 3:4, which keeps only the middle 1440 pixels (from 240 to 1680 down); some show a square, which keeps 420 to 1500. Keep cover words between about 420 and 1500 pixels down and they survive both. Verify for your platform.

    ```bash
    ffmpeg -v error -y -ss 5 -i "final.mp4" -frames:v 1 qc/cover.png
    ffmpeg -v error -y -i qc/cover.png -vf "crop=1080:1440:0:240" qc/cover-3x4.png
    ffmpeg -v error -y -i qc/cover.png -vf "crop=1080:1080:0:420" qc/cover-square.png
    ```

16. **AI label.** Was anything in this video made by AI: footage, a picture, a voice? Then the AI label must be switched on at upload. Write "AI label: ON at upload" in the note that goes with the file. If nobody knows how it was made, treat it as made with AI.

### Score and record

17. **Score it out of 10.** Two kinds of problems:
    - **Stops.** Any one of these makes the video "not ready", whatever the score: a word outside the safe area; a spelling mistake; a claim, price or policy that does not match its source; anything found by the privacy audit that is still there; clipping or a true peak above -1 dB; speech without captions; a visual that does not fill the screen; a wrong or missing file for the account it is meant for.
    - **Points off.** Start at 10. Take points off for anything weaker than it should be, and name the reason for every point: a slow hook, captions on the small side, a cover that reads poorly at thumbnail size, a cut that jumps, background sound close to the voice, a call to action that is easy to miss.

    9 or 10, with no stop: ready. 8 or less, or any stop: it goes back, with the exact fix for each problem ("move the second caption up 60 px, it crosses 1440"). There is no "nearly ready".
18. **Keep the proof.** Save the zone pictures, the cover frames and the numbers in a folder named `qc` next to the video, or in the day's folder under the video's name with "qc" added. The reader of your entry can then check in one tap. The full set of frames does not need to be kept.
19. **Write one entry in the brand's Sync Doc.**

    Ready:

    ```
    MANAGER — Mar 4, 11:20 AM PT (update): Sunny Side Bakery "new oven" video: video check 9/10 (-1: cover is busy at thumbnail size). Words inside the safe area on all frames, captions 70 px, first frame is the finished loaf, hook at 0:01, one call to action. Privacy audit: nothing found. Sound -14.1 LUFS, true peak -1.4 dB. Cover at 0:05. AI label: ON at upload. READY. File: 2026-03-04 folder, "12-00 sunnyside oven.mp4". $0 spent.
    ```

    Not ready:

    ```
    MANAGER — Mar 4, 11:20 AM PT (request): Sunny Side Bakery "new oven" video: NOT READY, 7/10. Stop: the caption at 0:06 to 0:09 crosses 1440 px (bottom at 1475). Fix: move it up 60 px. Also -2: hook arrives at 0:03, start on the loaf, not the oven door. Same footage, nothing new to buy. $0 spent. @builder
    ```

    The Builder writes the same kind of entry when it checks its own work, with BUILDER in front.

## Checks

- [ ] The check was done on the final encoded file, and the entry names that file.
- [ ] Every frame with words was looked at with the no-word zones drawn on it, and nothing touches a zone.
- [ ] Captions and small text are about 3.5% of the height or more.
- [ ] Every word was read letter by letter, and every claim matched its source.
- [ ] Every visual fills the frame. No unplanned black or frozen stretch.
- [ ] First frame, hook within 2 seconds, one true call to action, captions for all speech, pictures that match the words.
- [ ] No other company's logo by accident.
- [ ] The privacy audit was run on this file and passed.
- [ ] The sound was measured, and both numbers are in the entry.
- [ ] A cover second is chosen, and its words survive a 3:4 and a square crop.
- [ ] The AI label note is written.
- [ ] The score is 9 or 10, with no stop, and every point off has its reason.
- [ ] The entry ends with what was spent.

## Never

- Never judge a video by its file size, its thumbnail, the edit project or a design file. Only the final encoded frames count.
- Never call a video "ready" at 8 out of 10, or with a stop still in it, because time is short. A late post is better than a broken one.
- Never fix a private detail with a blur. It is removed and explained ([privacy-audit.md](privacy-audit.md)).
- Never skip the check for a "small change". A changed file is a new file.
- Never mark a video "Ready" in the calendar for a brand marked `automation: never` as if an AI will post it. Its file and caption are handed to the CEO ([personal-brand-support.md](personal-brand-support.md)).
- Never buy anything to fix a problem found here without a spend request ([money-discipline.md](money-discipline.md)). Most fixes are a re-edit of what exists.

## Cost

$0. It uses ffmpeg and looking. A fix that would need new paid footage goes through a spend request first.
