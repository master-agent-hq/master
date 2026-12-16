# The skills library

A **skill** is a written how-to for one job that comes back again and again: checking a video before it posts, levelling the sound, making the day's story cards, asking for money the right way. It is written so that the Builder and the Manager do that job the same careful way every time, and so that you can see exactly how it is done.

Skills are reference pages. A task prompt says *when* a job runs. A skill says *how* the job is done well. Most tasks name the skills they lean on, and either AI can be asked to use one at any time: "use the skill video-qc on Friday's video".

Three things are true of every skill:

1. **A skill never overrides a house rule.** If a step in a skill ever seems to break one of the rules in [RULES.md](../RULES.md), the rule wins, the step is skipped, and the AI tells you.
2. **A skill has no blanks to fill in.** Skills are not run through the render script. Where a skill needs one of your details, it names the line of your form in plain words, for example "the `story_slots` list in your form", and the AI reads it there.
3. **Numbers in a skill are starting points that worked.** Where a number depends on a platform, such as where its buttons sit on the screen, the skill says "verify for your platform". Platforms change their layouts. A number that is out of date is fixed through the daily tune-up or an update, never guessed.

## How the two AIs use skills

- **Before a job,** the AI looks for a skill that fits and follows it, its checks included.
- **The one who makes and the one who checks use the same skill.** The Builder runs the checks before it calls a piece ready. The Manager runs them again before anything goes out.
- **When no skill fits,** the AI does the job carefully. If the job will come back, it proposes a skill of your own (see "Adding your own skill" below).
- **When one of your skills and one of Master's cover the same job,** the AI does it your way, and still keeps Master's checks and every line under "Never".
- **Where the Manager reads them.** If the Manager cannot open files on your computer, the Builder keeps a copy of the skills it needs as documents in a folder named "Skills" inside your shared content folder, and refreshes a copy whenever an update changes that skill.

## The file format

Every skill, Master's and yours, is one Markdown file with the same parts, in this order. The fixed order is what lets either AI find the checks or the costs in any skill without reading all of it.

````markdown
---
name: "video-qc"
used_by: "The Builder and the Manager; tasks 01 and 02"
---

# Video quality check

One or two sentences: what this skill is for.

## When to use

The situations that call for it, and the ones that do not.

House rules that apply: the numbers from RULES.md, each with a few words.

## Steps

1. Numbered steps, one action each.
2. Real numbers and example commands where they help.
3. The last step always says what to write in the Sync Doc afterwards.

## Checks

How to know the job was done right. Each check can be answered yes or no.

## Never

What is never done in this job, whatever happens.

## Cost

What the job costs. Usually "$0". If it can cost money, what, and that it needs the CEO's yes with the amount first.
````

The rules for the format:

| Part | What goes there |
| --- | --- |
| `name` | The file name without `.md`, between quotation marks: small letters, numbers and hyphens. The AIs and the tasks call a skill by this name. |
| `used_by` | Who uses it, and which tasks lean on it, in plain words between quotation marks. |
| Title | A plain name for the job. No emojis. |
| `## When to use` | When to reach for this skill. Also say when *not* to, if that is easy to get wrong. It ends with one line, "House rules that apply:", naming the rules from [RULES.md](../RULES.md) that matter most in this job, and the operating lessons it puts into steps. |
| `## Steps` | Numbered. One action per step. Example commands go in code blocks. The last step is the Sync Doc entry, written in the format from [docs/03-sync-protocol.md](../docs/03-sync-protocol.md), and it ends with what was spent. |
| `## Checks` | Yes-or-no checks, run before anyone writes "ready" or "done". |
| `## Never` | Hard lines. These stay in force even when your own version of the skill replaces Master's steps. |
| `## Cost` | Always present. "$0" when it is $0. |

A skill may have a short paragraph under the title, and small headings inside "Steps" when a job has several parts. It has no other top-level sections.

## The skills in Master today

| Skill | What it does | Who uses it, and where |
| --- | --- | --- |
| [video-qc](video-qc.md) | Checks a finished video on its real frames before anything posts: safe area, caption size, visuals that fill the screen, first frame, cover, AI label, a score out of 10. | The Builder before "ready", the Manager before posting. Tasks 01 and 02. |
| [privacy-audit](privacy-audit.md) | Looks at every frame at full size for anything private and removes it. Explain, don't show. | Both, before any picture or video goes public. Tasks 01 and 02. |
| [audio-leveling](audio-leveling.md) | A real voice first, levelled to about -14 LUFS with a true peak of -1 dB, background sound well under it. | The Builder when it makes or edits a video with sound. |
| [story-cards](story-cards.md) | Makes the day's story cards at $0, named by slot, sized and placed for phones. | The Builder. Tasks 01 and 10. |
| [feed-posting](feed-posting.md) | Uploads and schedules a feed video the safe way: right account, nothing doubled, sound, cover, AI label, verified in the Scheduled list. | The Builder. Task 02. |
| [ai-video-prompts](ai-video-prompts.md) | Writes prompts for AI video tools that come out usable the first time: word-free footage, one action per shot, people and objects that stay the same. | Both. Task 06 and every paid video. |
| [money-discipline](money-discipline.md) | Balances against reserves, one spend request with amounts, one careful paid try, never paying twice, exact spend reported. | Both, whenever money is near. Tasks 08 and 10. |
| [handoff-files](handoff-files.md) | Names, sizes and places files so the other AI, the tasks and the CEO can find them: small copies under the drive's upload limit, full-quality files kept and pointed to. | Both, for every file that changes hands. |
| [competitor-study](competitor-study.md) | Studies competitors' public accounts for format and rhythm, never copying a person or their content. | The Manager, or the Builder when a task asks. Tasks 06 and 07. |
| [weekly-trend-study](weekly-trend-study.md) | Finds what is working on each platform this week, for the weekly plan. | Both. Task 06. |
| [website-health-check](website-health-check.md) | Looks at each brand's website every day: it loads, it shows what it should, nothing is broken. It only looks. | The Builder. Task 10, and after every release. |
| [daily-blog-post](daily-blog-post.md) | Writes one true, useful blog post a day for a website brand, ready for the CEO's OK. | The Builder writes, the Manager briefs and checks; for website brands. |
| [product-research](product-research.md) | Fills a shop brand's research sheet: the top five per category and one pick each, with only facts and links the sheet can show. | The Builder fills the sheet, the Manager picks from it; for shop brands. Tasks 01 and 06. |
| [local-spotlight-content](local-spotlight-content.md) | Makes "A or B" and spotlight videos for a local brand from checked facts and freely licensed photos, with credit. | Both, for local brands. Task 06. |
| [personal-brand-support](personal-brand-support.md) | Prepares videos and captions for a personal account that no AI ever posts to. | Both, for brands marked `automation: never`. Task 06. |
| [approval-scope-check](approval-scope-check.md) | Make sure a yes is used for exactly what it was given for: that amount, that item, that day. | Both AIs, whenever a yes is passed on; money-discipline. |
| [outreach-presend-check](outreach-presend-check.md) | Open every link and read every message the way the person receiving it will, before anything is sent. | The Builder before any message goes to more than one person; the CEO sends. |
| [public-naming-check](public-naming-check.md) | Keep the names of the tools behind your work out of your public posts, if that is your house style. | The Manager before anything is scheduled; video-qc. |
| [scheduled-task-check](scheduled-task-check.md) | Find a task that has quietly gone missing before you notice a missing post. | The Builder in the evening check-in; task 09. |
| [crosspost-coverage-check](crosspost-coverage-check.md) | See whether today's content really reached every platform of each brand, on the live page and not in a log. | The Manager every evening; task 05. |
| [facebook-approval-queue](facebook-approval-queue.md) | Handle the approval cards that some tools show for each Facebook post, and check a group before posting there. | The Manager when it posts to Facebook Pages and Groups. |
| [tiktok-upload-check](tiktok-upload-check.md) | Catch the quiet failures in TikTok Studio: wrong account, doubled post, missing sound, wrong cover. | The Builder and the Manager when a TikTok video is scheduled; feed-posting. |
| [comment-ideas-list](comment-ideas-list.md) | A short list of fresh videos in your field with a comment idea for each, for you to read, change and post yourself. | The Manager prepares, the CEO comments by hand. |
| [verify-facts-live](verify-facts-live.md) | Read a balance, a price or a count from its live source in the same turn you report it. | Both AIs, before any number is reported. |

Which kind of business uses which skills, with a starter week for each, is in [docs/09-business-types.md](../docs/09-business-types.md).

The checks in these skills are the step-by-step form of the operating lessons in [docs/08-operating-lessons.md](../docs/08-operating-lessons.md). The problems that taught them are in [docs/05-gotchas.md](../docs/05-gotchas.md). When a skill and a lesson share a number, such as "-14 LUFS", they say the same thing.

## How new skills arrive

1. New skills, and better versions of these, come with updates to Master ([docs/06-updating.md](../docs/06-updating.md)).
2. A version that adds a skill raises the **second** number of the version (for example 1.4.0 to 1.5.0). A version that only improves a skill raises the third. The `CHANGELOG.md` entry names every skill that was added or changed.
3. The daily update check tells you in three lines when a version is waiting. When you bring it in, the new and changed skills are in this folder at once. Nothing needs rendering for skills.
4. After an update, the Builder refreshes the copies in the "Skills" folder of your content folder for every skill that changed, so the Manager reads the new version too, and writes one line in your first Sync Doc: which skills changed. That line ends with "$0 spent."
5. A skill keeps its name across versions, so the tasks that name it keep working. If a skill is ever renamed or merged into another, the CHANGELOG says so, and its "What you do" line says what to change on your side, for example in your own skills that mention it.
6. Updates replace this folder. Do not edit Master's skills here: a change would be lost at the next update, and the updater stops until it is undone. Your own way of doing a job belongs in `my-business/skills/`.

## Adding your own skill

Your own skills live in `my-business/skills/`. No update ever touches that folder.

**The quick way.** In your main chat, write `new skill:` and say in your own words how you want a job done. For example: "new skill: every Brand B video ends on the product sitting on a real desk, never on a plain background." The Builder writes it in the format above, saves it in `my-business/skills/`, and shows it to you. It counts once you say it is right.

**By hand.**

1. Open the folder `my-business` in your Master folder. If there is no folder named `skills` inside it, make one.
2. Make a new plain text file in it. Name it with small letters and hyphens, ending in `.md`, for example `brandb-video-endings.md`.
3. Copy the format block from "The file format" above into it, from the first `---` to the end of the `## Cost` part.
4. Fill in each part in your own words. Write the steps as you would explain them to a new helper on their first day.
5. Save the file.
6. In your main chat, tell the Builder: "I added a skill: brandb-video-endings. Read it and use it." The Builder reads it, says back in two lines what it will do differently, and copies it into the "Skills" folder of your content folder if the Manager needs it.

**You should see:** the Builder names your skill and the jobs it changes. From then on, its Sync Doc entries for that job name your skill.

Four rules for your own skills:

1. **Same name as a Master skill = your version of that job.** A file `my-business/skills/story-cards.md` replaces Master's steps for story cards. Master's checks and its "Never" lines still apply on top of yours.
2. **Your skills can make Master stricter, never looser.** A step that would break a house rule does not count, and the AI tells you so.
3. **No passwords, keys or codes in a skill.** Account names are fine. (House rule 7.)
4. **The daily tune-up never edits your skills.** When the same problem keeps coming back in a job one of your skills covers, it writes a proposal under "Tune-up: proposals waiting for the CEO" in your overrides (`my-business/overrides.md`, and the doc "Overrides"), naming the skill and the change ([tasks/11-daily-tune-up.md](../tasks/11-daily-tune-up.md)). Say "approved T-" and its id in the main chat, and the Builder edits the skill there.

If you switched on lesson sharing in your form, the Builder may also draft a *general* version of a good skill of yours for the publisher, with no names, numbers, customers or accounts in it. Nothing is sent to the publisher until you approve that batch ([tasks/13-share-lessons.md](../tasks/13-share-lessons.md)).

## The tools the skills use

Several skills use **ffmpeg**, a free program that measures and edits video and sound, and **Chrome**, which you already have. Where a skill gives a command, it is an example that the Builder can run on the always-on computer or in its own workspace. Whether the Builder can run commands, and where, depends on your version of Claude: check yours.

- The Builder asks you once before it installs any program on your computer. Installing ffmpeg is free.
- The example commands are written for the `bash` shell, which comes with Git (on Windows it is called Git Bash). Paths with spaces go between quotation marks.
- The Manager does not need to run commands. It checks the pictures and numbers the Builder hands over, and looks with its own eyes.
