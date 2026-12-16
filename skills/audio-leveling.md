---
name: "audio-leveling"
used_by: "the Builder when it makes or edits any video with sound; the Manager when it checks one; video-qc step 14"
---

# Audio: a real voice, properly levelled

How to get the sound of a video right: a real person's voice where possible, levelled to platform loudness with no clipping, and background sound kept well under the voice. This is operating lesson 4 ([docs/08-operating-lessons.md](../docs/08-operating-lessons.md)) step by step.

The targets that worked when this was written:

| What | Target |
| --- | --- |
| Integrated loudness of the finished video | about **-14 LUFS** |
| True peak | **-1 dB** or lower (dBTP) |
| Clipping | none |
| Background music or sound in a mix the Builder makes | **10 to 20%** of full volume, so about 14 to 20 dB under the voice |
| A sound added at upload from the platform's own library | about **20 to 30%** of its volume, the video's own sound at 100% ([feed-posting.md](feed-posting.md)) |

Verify these for your platform and year. If a platform publishes its own loudness target, it wins.

## When to use

- Every video with a voice, music or sound, before it is called ready.
- After any change to the sound, even a small one. Measure the new file.
- When choosing whose voice a video uses.
- Not for silent videos, except to confirm they are meant to be silent.

House rules that apply: 1 (a paid voice or music tool needs the CEO's yes), 6 (platform rules, AI label for an AI voice), 12 ($0 first: a real recording). Operating lesson 4 ([docs/08-operating-lessons.md](../docs/08-operating-lessons.md)).

## Steps

### Choose the voice

1. **A real voice first.** When the CEO, or someone on the CEO's team who agreed to it, can record the line, use that recording. It sounds like the business and costs nothing.
2. To ask for a recording, write the exact words, one line per sentence, in the brand's Sync Doc with `@ceo` and a due time. Add these tips for recording on a phone:
   - a quiet room with soft things in it (a bedroom is better than a kitchen),
   - the phone about a hand's width from the mouth, a little to the side,
   - the phone's voice memo app, no music playing, notifications off,
   - two seconds of quiet before the first word, then each line twice.
3. **An AI voice is the fallback.** Use one only when no real recording is available, the CEO knows, and it is a stock voice of the tool. An AI voice never imitates a real person who has not clearly agreed to it ([docs/07-safety-and-platform-rules.md](../docs/07-safety-and-platform-rules.md)). An AI voice makes the video AI-made: the AI label goes on. A paid voice tool needs a spend request first ([money-discipline.md](money-discipline.md)).
4. For a brand marked `automation: never`, such as a personal account: the person's own voice only, never an AI voice ([personal-brand-support.md](personal-brand-support.md)).

### Clean the recording

5. Cut the silence before and after each line, the false starts and the second takes you did not choose. Keep a short natural pause between sentences.
6. If there is a steady hum or hiss, a gentle high-pass filter takes out the rumble under the voice without changing it:

   ```bash
   ffmpeg -v error -y -i "voice.m4a" -af "highpass=f=80" "voice-clean.wav"
   ```

   Do not stack strong noise filters. A voice that sounds underwater is worse than a little room sound.

### Mix the background

7. Put music or background sound at **10 to 20%** of full volume under the voice. A starting point is 15%:

   ```bash
   ffmpeg -v error -y -i "video.mp4" -i "music.m4a" \
     -filter_complex "[1:a]volume=0.15[bg];[0:a][bg]amix=inputs=2:duration=first:normalize=0[mix]" \
     -map 0:v -map "[mix]" -c:v copy -c:a aac -b:a 192k "mixed.mp4"
   ```

   Here the video's own track is the voice. If the voice is a separate file, mix it in the same way, at full volume.
8. Music comes only from a source the brand may use for business: the platform's own library inside its rules for business accounts, or music the business owns or has a licence for. Never a track pulled from somewhere else.
9. Listen to the mix once. Every word is clear over the music. If not, lower the music toward 10%, never raise the voice past the targets below.

### Level the finished file

10. Measure the loudness of the finished file:

    ```bash
    ffmpeg -hide_banner -nostats -i "mixed.mp4" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):"
    ```

    The answer has two lines: `I:` is the integrated loudness in LUFS, `Peak:` is the true peak.
11. If it is not close to -14 LUFS with a true peak at or under -1, level it in two passes. The first pass only measures:

    ```bash
    ffmpeg -hide_banner -nostats -i "mixed.mp4" \
      -af loudnorm=I=-14:TP=-1:LRA=11:print_format=json -f null - 2>&1 | sed -n '/{/,/}/p' > loud.json
    cat loud.json
    ```

12. The second pass uses the five measured numbers from `loud.json` (`input_i`, `input_tp`, `input_lra`, `input_thresh`, `target_offset`) and copies the picture untouched:

    ```bash
    get() { grep "\"$1\"" loud.json | cut -d'"' -f4; }
    ffmpeg -v error -y -i "mixed.mp4" -c:v copy \
      -af "loudnorm=I=-14:TP=-1:LRA=11:measured_I=$(get input_i):measured_TP=$(get input_tp):measured_LRA=$(get input_lra):measured_thresh=$(get input_thresh):offset=$(get target_offset):linear=true" \
      -ar 48000 -c:a aac -b:a 192k "final.mp4"
    ```

13. Measure `final.mp4` again with the command in step 10. Integrated loudness within about 1 LU of -14, true peak at or under -1.0. If the loudness is low but the peak is already at -1, the voice has a few very loud moments: lower those words in the edit, or let the file stay a little quieter. Never push it louder into clipping.
14. Listen once on a **phone speaker** at normal volume, start to end. Nothing crackles on loud words, every word is clear, and the music never covers a word.

### Record

15. Write the two numbers in the video's check entry, or on their own:

    ```
    BUILDER — Mar 4, 10:55 AM PT (update): Sunny Side Bakery "new oven" video: sound levelled. Voice: the CEO's recording. Music at 15%. Final file -14.0 LUFS, true peak -1.3 dB, no clipping, checked on a phone speaker. File: 2026-03-04 folder, "12-00 sunnyside oven.mp4". $0 spent.
    ```

## Checks

- [ ] A real voice was used, or the entry says why an AI voice was the fallback and that the CEO knows.
- [ ] No AI voice imitates a real person who has not agreed to it.
- [ ] The music or sound is from a source the brand may use for business.
- [ ] Background at 10 to 20% in the Builder's own mix.
- [ ] The final file was measured, not the edit: about -14 LUFS integrated, true peak at or under -1 dB.
- [ ] Nothing clips. Listened to once on a phone speaker.
- [ ] Both numbers are written in the entry, and the entry ends with what was spent.

## Never

- Never judge loudness by the look of the waveform, or by the edit's own meter. Measure the final file.
- Never push a voice past a true peak of -1 dB to make it louder. Clipping cannot be repaired afterwards.
- Never let music bury the voice to make a video feel bigger.
- Never use an AI voice that sounds like a real person without that person's clear agreement, and never on a personal account.
- Never use music from outside the platform's library or the business's own licences.
- Never pay for a voice or music tool without a spend request and the CEO's yes.

## Cost

$0 with a real recording and ffmpeg. A paid AI voice or a paid music licence costs money and goes through a spend request first.
