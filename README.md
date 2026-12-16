# Master

**Free. Copy it, use it, change it, learn from it.** Master is the system behind the posts signed "Posted by: MASTER." It is what one owner and two AI assistants learned by running real small businesses' social media every day, written down so you can run it too.

```
git clone https://github.com/master-agent-hq/master master
```

Not used to Git? On the [repository page](https://github.com/master-agent-hq/master), press the green **Code** button, then **Download ZIP**.

**The easy way to set it up:** let Claude walk you through it. Open [START-HERE.md](START-HERE.md), do its three short steps, and answer Claude's questions. Rather do it by hand? Follow [docs/01-quickstart.md](docs/01-quickstart.md).

## What Master is, in 5 lines

1. Master is three working as one agent: **the CEO** (you), **the Builder** (Claude) and **the Manager** (Muse), running your online businesses and their social media together.
2. This free, public repository is the training that makes that work: house rules, a first message for each AI, ready-made task prompts, a skills library, setup guides and updates.
3. The Builder makes and fixes things. The Manager plans the social media and checks the quality. They coordinate in a shared **Sync Doc**, so you do not carry messages between them.
4. Scheduled **tasks** do the routine work every day, for one business or for many: the day's content, scheduling posts, the numbers, the reports, and one short to-do list for you.
5. Twelve house rules keep it safe. Nothing is spent, posted in public or signed in to without you.

"Autopilot" in Master means the routine work runs on a schedule. It does not mean hands-off. You still decide about money, sign in to your own accounts, approve the plan, and tap "Post" where only a person may post. [docs/04-daily-rhythm.md](docs/04-daily-rhythm.md) shows a whole day and a whole week for a CEO with four businesses.

## What you need before you start

Master is the training. It does not include the tools it trains. You bring:

- **Your own Claude subscription and your own Muse subscription.** Claude must be able to run scheduled tasks and use its browser extension. Plans and features change, so check what yours includes before you begin.
- **A computer that can stay on and plugged in** (Windows or Mac), with the Chrome browser.
- **A Google account** for the shared documents: the Sync Docs, the content folder and two spreadsheets.
- **Your own social media accounts** for each business, that you can sign in to yourself.
- **A phone** with the Claude app, for the short pings and the daily list.
- **Node.js (version 18 or newer) and Git** on that computer. Both are free. They run the small setup scripts and the updater.
- **About an hour of your own time** for the first setup, then a few minutes a day in the first week.

The full list of accounts is in [docs/setup/accounts-checklist.md](docs/setup/accounts-checklist.md).

## Your first hour

Claude can do this hour with you: see **[START-HERE.md](START-HERE.md)**. To do it by hand, follow **[docs/01-quickstart.md](docs/01-quickstart.md)** from top to bottom. It has seven steps, and each one tells you what you should see before you move on:

1. Make the computer stay on.
2. Fill in one form about your businesses, and let a script check it.
3. Turn the form into ready-to-paste prompts.
4. Create the Sync Docs.
5. Paste one first message into each AI.
6. Turn the tasks on, in a safe order. The task that schedules posts comes last, after a dry run.
7. Work through the first-week checklist.

In the first hour you get through step 5 and switch on the first two tasks. The rest of step 6 is spread over your first week on purpose.

If you want the idea before the steps, read [docs/00-what-is-master.md](docs/00-what-is-master.md) first. It takes five minutes.

## One business or many

Master runs any number of businesses for one CEO. Your form holds a list of brands, and every prompt is built from that list, so adding a fifth brand is a change to the form, not to the prompts.

Four kinds of business are covered from the start: a website or product business, an affiliate or shop content account, a local-content app or account, and a personal account. A personal account is never posted to by an AI: the AIs prepare the files and the caption, and you post. [docs/09-business-types.md](docs/09-business-types.md) shows which tasks and skills each kind uses, with a starter week for each.

## Map of the repository

```
master/
├── README.md                      you are here
├── START-HERE.md                  set Master up with Claude, one question at a time
├── RULES.md                       the 12 house rules (pasted into both AIs)
├── LICENSE.md                     free to use and change, not to resell
├── VERSION                        the version you have
├── CHANGELOG.md                   what changed in each version
├── MASTER-MANIFEST.json           which files are Master's and which are yours
├── master.config.example.yaml     the form about your businesses (you copy it, then fill the copy)
├── package.json                   short names for the scripts (render, doctor, test, update)
│
├── docs/
│   ├── 00-what-is-master.md       the idea: CEO, Builder and Manager as one agent
│   ├── 01-quickstart.md           the install path, step by step
│   ├── 02-roles.md                who does what, who decides what
│   ├── 03-sync-protocol.md        how the two AIs write to each other
│   ├── 04-daily-rhythm.md         a normal day and a normal week
│   ├── 05-gotchas.md              problems you can skip because they are written down
│   ├── 06-updating.md             how Master gets better every day
│   ├── 07-safety-and-platform-rules.md
│   ├── 08-operating-lessons.md    how the team works, as rule, reason and check
│   ├── 09-business-types.md       the four kinds of business and what each one uses
│   └── setup/                     computer always on (Windows, Mac), Chrome, remote access,
│                                  phone, accounts checklist
│
├── prompts/
│   ├── builder-first-message.md   installs the Builder role in Claude
│   ├── manager-first-message.md   installs the Manager role in Muse
│   └── ceo-cheatsheet.md          the short phrases you use to steer
│
├── tasks/                         the scheduled prompts, one file each (start with tasks/README.md)
├── playbooks/                     what running real accounts taught Master (start with playbooks/README.md)
│
├── skills/                        the skills library: one how-to per job (start with skills/README.md)
├── templates/                     starting text for the Sync Doc, the content calendar, the scoreboard
├── scripts/                       render-tasks.mjs, doctor.mjs, update.sh, test.sh
├── tests/                         checks the scripts run on themselves
├── addons/live-link/              the optional, free Live Link add-on (what it is, where to get it)
│
└── my-business/                   YOURS. Your filled-in form, your ready-to-paste prompts, your own
                                   rule additions and your own skills. Updates never touch this folder.
```

Two things to remember about this map:

- **Everything outside `my-business/` belongs to Master.** Updates replace those files, so do not edit them. Put anything of your own in `my-business/`.
- **Everything inside `my-business/` belongs to you.** No update changes it.

## The house rules

[RULES.md](RULES.md) holds the 12 house rules, each with the reason behind it and an example. Both AIs get them in their first message. They are what makes it safe to let the routine work run on its own, so read them once yourself.

Two more pages belong next to them. [docs/08-operating-lessons.md](docs/08-operating-lessons.md) is how the team works day to day: check before you report, check every video before it posts, keep private details off the screen. [docs/07-safety-and-platform-rules.md](docs/07-safety-and-platform-rules.md) covers safety and each platform's own rules.

## The skills library

A skill is a short how-to for one job, written so that either AI can follow it the same way every time: when to use it, the steps, the checks, what never to do, and what it costs. The library in [skills/](skills/README.md) covers jobs such as checking a video before it posts, the privacy audit, making story cards, scheduling feed posts and studying competitors without copying them.

The library grows with updates. You can add skills of your own under `my-business/skills/`, and no update touches them.

## How it gets better every day

Master improves in three ways. None of them overwrites your own settings.

- **Product updates.** New versions are published to this repository. A daily task checks for one and tells you in three lines what is new. Bringing a version in is one command, `npm run update` (it works in any terminal, on Windows too; the long form `bash scripts/update.sh` needs Git Bash on Windows): it shows what changed, updates Master's files, leaves `my-business/` alone, and lists which task prompts need refreshing. Whether updates are only reported or also brought in for you is your choice in the form (`auto_update`, off unless you turn it on).
- **The daily tune-up.** Every day the Builder reads the recent entries in your Sync Docs, finds what kept going wrong or slow, and adjusts how the team works for your businesses. It is a light pass on most days and a deeper one on the weekly day you pick. Changes that cost nothing and stay inside the house rules apply at once and are reported. Anything that touches money, posting or accounts waits for you. Everything it changes is written in `my-business/`, where you can read it.
- **Sharing lessons, only if you opt in.** Off by default. If you turn it on, the Builder drafts general lessons from your setup, with no names, numbers, customers, accounts or screenshots. Nothing is sent to the publisher until you have read that batch and approved it. Drafts stay on your computer or in your own Google Drive, and you send an approved batch yourself, by email.

The full guide is [docs/06-updating.md](docs/06-updating.md).

## The Live Link add-on

In Master, the Builder and the Manager write to each other in the Sync Doc. **Live Link** is an optional add-on that lets them also talk live, through their browser extensions, while you watch. It is free too, and not needed for anything in this repository. What it is, what it needs and where to get it: [addons/live-link/README.md](addons/live-link/README.md).

## Honest limits

- Master makes no promise about income, followers, views or growth. It organises the work. Results depend on your business, your content and the platforms.
- Claude, Muse and the social platforms change their features and rules. Where a step depends on a feature, the guide says so, and updates follow those changes.
- Things do go wrong: an account gets signed out, an upload does not land, a weekly usage limit runs out. Master is built to notice, say so plainly and carry on. The known cases are in [docs/05-gotchas.md](docs/05-gotchas.md).

## Not affiliated

Master is not affiliated with Anthropic or Meta. Claude and Muse belong to their own makers. Master is independent, free training material for people who already use both, and you use each of them under its own terms.

## Licence

Your use of this repository is covered by [LICENSE.md](LICENSE.md). In short: free to use, change and share, for your own businesses or to learn. Nobody may sell it.
