# Changelog

Every version of Master, newest first. Each entry says what changed and whether you need to do anything.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Versions follow [Semantic Versioning](https://semver.org/): the first number goes up when you must change something on your side, the second when something new arrives, the third for fixes and better wording.

How to read an entry:

- **Added**: something new. A new task is never switched on for you: `tasks/README.md` says when to turn it on.
- **Changed**: something works differently. A changed task prompt is listed by the update, and you replace it once in your main chat (`tasks/README.md`, "When something changes").
- **Fixed**: a mistake put right.
- **Removed**: something taken out. A removed task should be paused, not deleted.
- **What you do**: the steps on your side, if any. When this line is missing, there is nothing to do.

Updates never change your folder `my-business/`. How updates arrive: [docs/06-updating.md](docs/06-updating.md).

## [Unreleased]

Nothing yet.

## [1.2.1] - 2026-12-16

### Fixed

- START-HERE.md says which folder to use when the ZIP unpacks into a folder inside a folder.

## [1.2.0] - 2026-12-16

**Claude can now set Master up with you.**

### Added

- **[START-HERE.md](START-HERE.md)**: three short steps for you, and a guide that Claude follows. It asks one question at a time, fills in the form, runs the commands, checks each step, and remembers where you stopped. Setting up by hand still works the same way ([docs/01-quickstart.md](docs/01-quickstart.md)).

### Fixed

- The quickstart no longer says you must sign in to GitHub when a terminal asks for a username. The repository is public, so that question means the address is wrong.

## [1.1.0] - 2026-12-15

**Master is free.** The repository is public: anyone can copy it, use it, change it and learn from it.

### Added

- **Playbooks** in `playbooks/`: the check every video passes before it is made, the content system, the platform and video habits learned from things that went wrong, and why the team is built the way it is.
- **Nine skills**: approval-scope-check, outreach-presend-check, public-naming-check, scheduled-task-check, crosspost-coverage-check, facebook-approval-queue, tiktok-upload-check, comment-ideas-list and verify-facts-live.

### Changed

- **The licence** ([LICENSE.md](LICENSE.md)): free to use, change and share. Nobody may sell it.
- **No sign-in needed** to copy or update Master. The guides and the updater say so.
- **Live Link is free too**, in its own public repository.

### Removed

- Everything about buying, renewing and losing access.

### What you do

If you are new, start with [README.md](README.md). If you already have 1.0.0, point your link at the public address once: `git remote set-url master-upstream https://github.com/master-agent-hq/master`.

## [1.0.0] - 2026-11-17

The first version of Master.

### Added

- **The house rules** ([RULES.md](RULES.md)): twelve rules that keep the routine work safe, each with the reason behind it and one example. Both AIs receive them in their first message.
- **The guides** in `docs/`: what Master is (00), the quickstart for the first hour and the first week (01), the three roles (02), how the two AIs write to each other in the Sync Doc (03), a normal day and a normal week (04), the known problems and their fixes (05), how updates and the daily tune-up work (06), safety and platform rules (07), the operating lessons as rule, reason and check (08), and the four kinds of business with a starter week each (09).
- **The setup guides** in `docs/setup/`: an always-on computer on Windows and on Mac, Chrome with one profile per social account, remote access from the phone, the phone itself, and a checklist of every account Master needs.
- **The first messages** in `prompts/`: one that installs the Builder role in Claude, one that installs the Manager role in Muse, and a one-page cheat sheet of the phrases the CEO uses to steer.
- **Thirteen tasks** in `tasks/`, plus the one-line posting reminder: the daily content pack (01), the feed post scheduler (02), the mention watcher (03), the Manager check-in (04), the nightly scoreboard (05), the weekly batch plan (06), the weekly growth report (07), the daily CEO to-do (08), the weekly catch-up (09), the evening check-in (10), the daily tune-up (11), the daily update check (12) and, only for those who opt in, share lessons (13). Every prompt works for any number of brands. A brand marked `automation: never` is only ever prepared for.
- **The skills library** in `skills/`: video checks before posting, the privacy audit, sound levels, story cards, feed posting, prompts for AI video, money discipline, studying competitors, the weekly trend study, the website health check, the daily blog post, product research, local spotlight content, support for a personal brand, and handing files over. Add your own under `my-business/skills/`.
- **The form** (`master.config.example.yaml`): one place for your details and any number of brands, each with its own automation level (`schedule`, `prepare` or `never`). Also `auto_update`, `share_lessons` (both off) and `weekly_deep_day`.
- **The templates** in `templates/`: the Sync Doc, the content calendar and the scoreboard (each spreadsheet template has two example rows to delete after import).
- **The scripts**: `render-tasks.mjs` fills your details into every prompt (an add-on folder you name once with `--from` is remembered in `my-business/addons.txt` and included every time after that; an add-on's copies that need a form line it has not got yet, such as the Manager's chat address for Live Link, are marked "Not ready to paste yet" and the line is named), `doctor.mjs` checks your form, `update.sh` brings in new versions without touching `my-business/`, `test.sh` checks that all of it still works. Short names: `npm run render`, `npm run doctor`, `npm run update`, `npm test`; on Windows the last two find Git Bash by themselves. Node 18 or newer and Git, nothing else.
- **How the updater keeps you safe** (`update.sh`, [docs/06-updating.md](docs/06-updating.md)):
  - It stops and changes nothing when one of Master's own files holds a change of yours, whether that change is saved in git or not. It names the files and says how to move your change into `my-business/`.
  - It picks up an update that was cut off half way: it puts Master's files back and runs the update again, or shows the end of an update that was saved but never finished.
  - Exit code 6: this folder cannot be updated as it is (for example, git could not save the update step; the message gives the one line that finishes it). Exit code 7: updated, but your ready-to-paste prompts are not ready yet (your form needs a line). Exit code 8: held back, see the next point.
  - With `--yes` (the daily update check, when `auto_update` is on), a version that changes Master's scripts or tests (`scripts/`, `tests/`, `package.json` or `MASTER-MANIFEST.json`) is held back: nothing is changed, and you bring it in yourself with `bash scripts/update.sh` after reading its changelog entry. The plain command says so before it asks.
- **Short phrases the Builder understands** in your main chat ([prompts/ceo-cheatsheet.md](prompts/ceo-cheatsheet.md)): "refresh tasks", "sync overrides", "approved T-..." and "no T-...", "why? T-...", "undo T-..." and "restore T-...", "approved lessons L-..." and "no lessons L-...", and "sent".
- **Yes means the main chat.** A yes that spends money or posts something counts only when you say it in your main chat, never from a ping, a doc or a message somewhere else.
- **Sharing lessons** (only if you opt in): a batch is sent by email only, by you, and only after you approve that batch in the main chat. Nothing is sent before that.
- **MASTER-MANIFEST.json**: the list of which files are Master's and which are yours.
- **The Live Link add-on page** (`addons/live-link/README.md`): what the optional add-on is.

### What you do

Start with [README.md](README.md), then follow [docs/01-quickstart.md](docs/01-quickstart.md) from step 1.
