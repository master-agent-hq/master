---
name: "story-cards"
used_by: "the Builder when it makes the day's cards; the Manager when it briefs or checks them; tasks 01 and 10"
---

# Story cards

How to make the day's story cards: at $0, sized and placed for a phone, named by their posting slot, with the words that go with them. The daily content pack ([tasks/01-daily-content-pack.md](../tasks/01-daily-content-pack.md)) runs this skill every morning. The CEO posts every story by hand from the phone.

## When to use

- Every morning in the content pack, for every brand whose `stories_per_day` in the form is more than 0.
- When the Manager or the CEO asks for an extra or a replacement card during the day.
- When the evening check-in writes tomorrow's story to-do: it uses the slots and the naming below.
- Not for feed videos. Those follow [video-qc.md](video-qc.md) and [feed-posting.md](feed-posting.md).

House rules that apply: 2 (the CEO posts every story), 6 (truth only, AI label note), 7 (nothing private on a card), 10 (story times reach the CEO on the one list), 12 ($0 first: no paid generator). Operating lessons 2, 3, 6 and 8 ([docs/08-operating-lessons.md](../docs/08-operating-lessons.md)).

## Steps

### Know the slots

1. Read the `story_slots` list in the CEO's form. These are the posting times, **the same every day**, shared by all brands. The CEO's phone has a list of reminders at exactly these times (the `reminders_list_name` line of the form names it).
2. Never add a time, move a card to a time that is not on the list, or change the times on your own. If the CEO changes the list, the form, the phone list and the file names change on the same day (gotcha C7).
3. Give each card a slot. Read the plan in this order: the content calendar's "stories" row for that brand and day, then the `STORY TO-DO` block that the evening check-in wrote at the end of the brand's Sync Doc, then any brief from the Manager. A brand with fewer cards than slots leaves its other slots free. Cards with no slot are **spares**.

### Decide what each card says

4. One card, one idea, few words: a headline and at most one short line under it. A viewer reads a story in about two seconds.
5. Use only true facts from the brand's `facts_from` sources, read today:
   - **A website or product business:** read the live website now. Prices and offers exactly as the website shows them today. A different angle on each card: a product, a moment, a question, a how-to.
   - **An affiliate or shop content account:** only products, facts and prices that its research sheet shows today ([product-research.md](product-research.md)). Story, not ad: a real-life moment or a question the product fits into. No product that was in the last 7 packs.
   - **A local-content app or account:** stills of the **end cards** of today's finished videos (step 9). If today's videos are not ready, yesterday's, and say so.
   - **A personal account:** only when the calendar or a brief asks, and only words the CEO gave ([personal-brand-support.md](personal-brand-support.md)).
6. Pick angles that were not used in the last 7 days. Look in the last few dated folders.
7. Follow the brand's `style_notes`: its colours, its voice, and what it must never say.

### Make the card at $0

8. **Size and file:** 1080 by 1920 pixels, PNG or JPG, **under 1 MB**.
9. **Two ways to make it, both $0:**
   - **A still from a finished video.** For a local brand's end card, take the last fully settled frame at full size:

     ```bash
     ffmpeg -v error -y -sseof -0.3 -i "matchup.mp4" -update 1 "end-card.png"
     ```

     Look at it: the words have finished arriving and nothing is half faded. If not, take a frame a little earlier (`-sseof -0.8`).
   - **A page laid out and captured as a picture.** The Builder writes a simple web page exactly 1080 by 1920 pixels in the brand's look and captures it with Chrome, which is already on the computer:

     ```bash
     google-chrome --headless=new --hide-scrollbars --force-device-scale-factor=1 \
       --window-size=1080,1920 --screenshot="$PWD/card.png" "file://$PWD/card.html"
     ```

     On Windows the program is `chrome.exe` in Chrome's install folder; on a Mac it is inside the Google Chrome app. Check the result is exactly 1080 by 1920.
   - Photos on a card: the brand's own photos, frames from its own videos, or pictures from free, licensed sources with the credit the licence asks for ([local-spotlight-content.md](local-spotlight-content.md)). Never a photo copied from a map, a review site or another business's pages.
   - No paid image generator for daily cards. If a card truly needs a paid picture, that is a spend request ([money-discipline.md](money-discipline.md)), not part of the daily pack.
10. **Where the words go.** The platform puts its own name, reply box and buttons over the top and bottom of a story. On a 1080 by 1920 card:
    - words start no higher than **about 210 pixels** from the top,
    - words end by **about 70% of the height**, which is about 1344 pixels down,
    - the bottom **250 pixels** stay free of anything that matters.

    Verify these for your platform and year. If the numbers change, the change goes into your own rules through the daily tune-up and the task picks it up.
11. **How big.** Words large enough to read on a phone at arm's length. No line smaller than **about 3.5% of the height**, a font size of about 67 pixels; a headline is much bigger than that. High contrast: dark on light or light on dark, never pale grey on white.
12. **If it shrinks to 1 MB.** A detailed PNG can pass 1 MB. Make a high-quality JPG of it and check the size:

    ```bash
    ffmpeg -v error -y -i "card.png" -q:v 3 "card.jpg"
    ls -l "card.jpg"
    ```

### Check every card

13. Look at every finished card at **full size**:
    - draw the no-word zones on it and check nothing touches them:

      ```bash
      ffmpeg -v error -y -i "card.png" -vf "drawbox=x=0:y=0:w=iw:h=210:color=red@0.4:t=fill,drawbox=x=0:y=1344:w=iw:h=ih-1344:color=red@0.4:t=fill" "card-zones.png"
      ```

    - every word true and spelled right, every name checked against its source,
    - the privacy audit on the card ([privacy-audit.md](privacy-audit.md)): nothing private readable, a sensitive picture removed and replaced with words, never blurred,
    - no other company's logo by accident,
    - a score out of 10. Under 9, fix it. If it cannot be fixed today, leave it out and say so. A weaker card never goes into the pack.

### Name and save

14. Save each card in the day's folder (named `YYYY-MM-DD`) inside the content folder, named by its slot:
    - the slot time with a hyphen instead of the colon, the brand's `short_name`, a number: `8-45 sunnyside 1.png`,
    - a spare: `spare sunnyside 1.png`, shown in the pack as "spare, post any time",
    - a replacement during the day keeps the **same name**, and the pack doc gets a "REVISED" note with the time. The old file is kept with "v1" added to its name ([handoff-files.md](handoff-files.md)).

### Write the words that go with it

15. For each card:
    - one caption line under 12 words, in the brand's voice,
    - 3 to 5 hashtags: the brand's usual ones from the form plus one or two that fit,
    - a link sticker line with the exact address, when the story should send people somewhere real,
    - "Made with AI: switch the platform's AI label ON when you post" for every card that used anything AI-made.

### Record

16. The content pack writes the pack doc, the one email and the reminders ([tasks/01-daily-content-pack.md](../tasks/01-daily-content-pack.md)). When this skill is used outside the pack, for an extra or a replacement card, write one entry:

    ```
    BUILDER — Mar 4, 11:05 AM PT (update): Sunny Side Bakery: replacement card for the 12:15 PM slot, same name "12-15 sunnyside 2.png", the price now matches the website. Old card kept as v1. Story pack doc marked REVISED 11:05 AM. $0 spent. @ceo
    ```

    Tag `@ceo` only when the CEO may already have downloaded the old card, and say which slot.

## Checks

- [ ] Every card sits in one of the fixed slots from the form, or is marked spare.
- [ ] 1080 by 1920, PNG or JPG, under 1 MB.
- [ ] Words between about 210 pixels from the top and 70% of the height; the bottom 250 pixels free.
- [ ] No line smaller than about 3.5% of the height; high contrast.
- [ ] Every fact from the brand's own sources, read today. Prices exactly as the source shows them.
- [ ] Privacy audit passed. No other company's logo.
- [ ] Score 9 or 10.
- [ ] Named by slot and short name, saved in today's dated folder.
- [ ] Caption, 3 to 5 hashtags, link sticker if any, AI label note if any.

## Never

- Never post or schedule a story. The CEO posts every story by hand.
- Never invent a slot, move a time, or name a file with a time that is not on the list.
- Never put a price, offer, review, number or claim on a card that its source does not show today.
- Never copy a photo or logo from a map, a review site or another business's pages.
- Never use a paid image generator for a daily card without a spend request and the CEO's yes.
- Never put words into a personal account's card that the person did not say.

## Cost

$0. Cards are made from what exists, by capturing a page or taking a still.
