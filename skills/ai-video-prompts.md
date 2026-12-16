---
name: "ai-video-prompts"
used_by: "the Manager when it writes a video brief; the Builder when it writes the prompts and makes the video; task 06 and every paid video"
---

# Prompts for AI video tools

How to write prompts for AI video and image tools so that the first paid try comes out usable. Every try costs money, so the prompt is planned and checked before anything is pressed. The tool names and settings change often: the method below works across tools, and the details of your tool are verified on your version.

## When to use

- When a video needs footage that does not exist yet: a product in use, a scene, a mood shot.
- When writing the Manager's brief for such a video, in the weekly plan or during the week.
- Before **any** paid generation, together with [money-discipline.md](money-discipline.md).
- Not when the footage already exists. Reuse first (house rule 12): the brand's own clips, earlier paid results in the content folder, photos, recordings.

House rules that apply: 1 (every paid try needs the CEO's yes with the amount), 6 (truth only, AI label ON), 12 ($0 first: reuse what exists). Operating lessons 5 and 16 ([docs/08-operating-lessons.md](../docs/08-operating-lessons.md)).

## Steps

### Before writing a word

1. **Look for what exists.** Search the content folder for footage, clips and pictures that could do the job. Earlier paid results are saved there under clear names so they never have to be bought twice. If something usable exists, stop here and edit with that.
2. **Decide what the AI makes and what the edit makes.**
   - The AI tool makes **footage with no words in it**: no titles, no signs, no labels, no captions, no screens with text. AI video tools garble letters (gotcha G1).
   - Every word the viewer reads is set **on top, in the edit**, by the Builder, where every letter is exact, inside the safe area ([video-qc.md](video-qc.md)).
   - Real logos and real products are shown from the business's own photos and footage, not drawn by the AI. If something must carry a brand, it carries the real one from a real picture, or none at all.
3. **Plan the shots.** Write the video as a short list of shots, each with its length in seconds. One shot = **one action**: "the baker lifts the loaf from the tray", not "the baker opens the oven, takes out the loaf and puts it on the counter". A shot of 5 seconds or less holds one action and nothing else (gotcha G2).
4. **Write the cast once.** Every person, animal and object that appears in more than one shot gets one exact description: what they look like, wear and hold, their colours, the shape and label of the object (or "plain, no label"). Write it once, then use **those exact words** in every shot, never a variation (gotcha G2). Example: "a woman in her forties with short grey hair, a mustard apron over a white T-shirt" in shot 1, shot 2 and shot 3, word for word.

### Writing each shot's prompt

5. Write each shot as plain sentences in this order, like a photographer describing the picture:
   1. **Subject:** who or what, from the cast line, word for word.
   2. **One action:** what happens in this shot.
   3. **Setting:** where, described with real details.
   4. **Light:** where it comes from ("soft morning light through a window on the left").
   5. **Camera:** framing and at most **one** camera move ("close-up, slow push in", or "locked off, no camera movement").
   6. **Look and mood:** realistic, natural colours, unless the brand's style notes ask for another look.
   7. **No words:** end with "No text, no letters, no signs, no logos, no captions in the picture."
6. **Start from the right picture.** If the tool can start a clip from a picture, give it a picture that **already shows** the pose and the place you want. The model then only has to continue the moment. Asking it to move a standing person into position gives awkward sliding and shuffling (gotcha G3).
7. **Real people and real places.** No real person's face, voice or name in AI-made content without that person's permission. No look-alike of anyone. A real place is shown from the business's own photos or footage. For a local brand, photos only from free, licensed sources, with credit ([local-spotlight-content.md](local-spotlight-content.md)).
8. **No logos by accident.** Laptops, cups, shoes and shirts pick up logos. Ask for plain, unbranded things, and check every shot afterwards: another company's logo is cropped or blurred (gotcha G4).
9. **Sound.** If the tool makes sound, describe it per shot in plain words ("the crackle of the crust, quiet café noise"). The voice and the captions are added in the edit ([audio-leveling.md](audio-leveling.md)). If the tool makes no sound, say nothing about sound.
10. **Length and size.** Ask for the shortest length that holds the action, and for tall 9:16 at the size the brand posts. Longer is dearer and drifts more.

### Before pressing the button

11. **Read the prompt against the brief once more**, shot by shot: one action each, the cast words identical, no words in the picture, the length and size right.
12. **Write the cost first.** Read the price on the tool's own page for this exact length, size and model. Put it in a `SPEND REQUEST` with the other items of the day or week, never on its own in the middle of a task ([money-discipline.md](money-discipline.md)). Nothing runs until the CEO says yes, with the amount, in the main chat.
13. **Test cheap.** If a test is needed to answer a question ("does this tool keep the apron the same colour?"), run it on the cheapest model at the shortest length, as its own line in the spend request.
14. **One careful try.** After the yes, generate once. On an error, do not press again: check whether the charge went through and report what was found. A second try needs a new yes.

### After the result arrives

15. **Save it at once** in the content folder, under a clear name with the brand, the date and what it shows: `2026-03-04 sunnyside oven-door 5s.mp4`. Write the prompt into a text file next to it with the same name, so it can be reused.
16. **Check it** like any footage: every shot shows the planned action, the cast looks the same in every shot, no garbled letters, no logos, nothing physically impossible, no warped hands or faces. A clip that fails is reported with its reason. It is not replaced without a new yes.
17. **Make the video:** cut the clips, set the words on top, add the voice and sound, then run [video-qc.md](video-qc.md), [privacy-audit.md](privacy-audit.md) and [audio-leveling.md](audio-leveling.md). The AI label goes ON at upload.
18. **Record** in the brand's Sync Doc:

    ```
    BUILDER — Mar 5, 2:30 PM PT (update): Sunny Side Bakery "new oven": 3 AI clips made in one try each (word-free, one action per shot, cast line kept), saved in the 2026-03-05 folder with their prompts. Video cut, titles set on top, checks next. AI label to be ON at upload. $6.00 spent (CEO approved Mar 5).
    ```

## Checks

- [ ] Existing footage was searched first, and the entry says so.
- [ ] Every shot has one action, and its length.
- [ ] Every recurring person and object has one description, used word for word in every shot.
- [ ] Every prompt asks for no words, no letters, no signs and no logos in the picture.
- [ ] Clips start from a picture that already shows the pose, where the tool allows it.
- [ ] No real person, voice or place is imitated without permission.
- [ ] The cost was read on the tool's own page and approved by the CEO, with the amount, before the try.
- [ ] One try per clip. The result was saved at once, with its prompt.
- [ ] The finished video passed the video check, the privacy audit and the sound check, with the AI label planned.

## Never

- Never ask an AI video tool to draw words, prices, names or logos into footage.
- Never generate before the CEO's yes with the amount, and never retry a paid generation in silence.
- Never make a look-alike of a real person, or use a real person's face or voice without their permission.
- Never present AI-made footage as a real event, a real customer or a real result.
- Never post AI-made content without the AI label.
- Never copy another account's video, script or style of a specific person ([competitor-study.md](competitor-study.md)).

## Cost

Writing prompts is $0. Generating costs money on most tools, per try, and depends on the model, length and size. Each generation needs a spend request and the CEO's yes with the amount first.
