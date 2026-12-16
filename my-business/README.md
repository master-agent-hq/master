# my-business: your own folder

This folder is **yours**. Everything else in Master belongs to Master and is replaced by updates. This folder is not.

- **Updates never touch it.** The updater (`npm run update`, which works in any terminal, or `bash scripts/update.sh`, typed in Git Bash on Windows) replaces, adds and removes only Master's own files, as `MASTER-MANIFEST.json` lists them. It does not change, add or delete anything here, even when a new version of Master has files in a folder of this name.
- **The only things scripts write here** are the folder `ready/`, which the render command makes again from your form every time, and the file `addons.txt`, where the render command remembers an add-on folder you named once with `--from` (to stop including it, delete its line and also its folder in `ready/`: the render finds an add-on again from its ready copies).
- **This page itself is never updated.** It arrives with your first copy of Master, like `.gitkeep`, and stays as it was. The newest description of this folder is in `docs/06-updating.md`, Part 4.
- **Back this folder up once a week, yourself.** Git alone does not back it up: your copy of Master only reads from the publisher's repository, so nothing here is ever kept anywhere but on this one computer. Once a week, copy the folder `my-business` (without `ready/`) into your Google Drive, for example into a folder "backup" inside your "Master content" folder. If the computer is ever replaced, or its disk fails, this copy is what you move to the new copy of Master. The daily tune-up puts a reminder on your morning list on your weekly deep day.

## What lives here

| File or folder | What it is | Who writes it |
| --- | --- | --- |
| `master.config.yaml` | Your form: you, your brands, your times, your choices. Every prompt is filled from it. | You. Start from a copy of `master.config.example.yaml` (quickstart, step 2). |
| `overrides.md` | Your own rule additions, the standing rules in force (your OKs, in your own words), and the tune-up's changes to how the team works. Its twin is the doc "Overrides" in your content folder, which the tasks in the cloud can reach: the Builder writes every change to both, and every task except the one-line story reminder reads the copies it can reach. | The Builder, from what you say and from the daily tune-up. You may edit it. |
| `tune-up-log.md` | A dated note for every change the daily tune-up made or proposed: the reason, and how to undo it. | The Builder. You read it. |
| `lessons-to-share.md` | Only if you set `share_lessons: true`. Drafts of general lessons for the publisher. Nothing is sent to the publisher until you approve a batch. (If your tasks cannot open files here, the drafts are in the doc "Lessons to share" in your own Google Drive.) | The Builder. You read, change and approve. |
| `tasks/` | Your own tasks, in the same format as Master's (`tasks/README.md`, "Your own tasks"). | You, or the Builder when you ask. |
| `skills/` | Your own skills, in the same format as Master's (`skills/README.md`). | You, or the Builder when you ask. |
| `ready/` | The ready-to-paste copies of every task and first message, with your details filled in. Made by `npm run render`. Not saved in git. | The render script only. Never edit these: change the form and render again. |

Some of these appear only once they are needed. A new copy of Master has only this page and an empty `.gitkeep` file here (it keeps the empty folder in git).

## Three rules for this folder

1. **Never write a password, a key, a code or a card number here.** Not in the form, not in your rules, not anywhere. Account names are fine. (House rule 7.)
2. **Change Master's behaviour here, never in Master's own files.** A different rule goes in `overrides.md`, a different task in `tasks/`, a new skill in `skills/`. A change to a file outside this folder would be lost at the next update, and the updater stops until it is undone.
3. **Your rules can make Master stricter, never looser.** A line here that tries to loosen a house rule does not count. [RULES.md](../RULES.md) always wins.

## Moving to a new computer or a new copy

1. Make a fresh git copy of Master on the new computer, as [docs/06-updating.md](../docs/06-updating.md) shows.
2. Copy everything inside this folder from the old copy (or from your weekly backup in Google Drive) into the new copy's `my-business/`. Leave out `ready/`.
3. In the new copy, run `npm run doctor`, then `npm run render`.

**You should see:** the doctor reads your own form (not the example), and the render command writes the ready copies with your details.

## About this page

This page is also inside your folder, so updates do not change it either. When Master adds something new to this folder, the CHANGELOG says so, and [docs/06-updating.md](../docs/06-updating.md) has the current description.
