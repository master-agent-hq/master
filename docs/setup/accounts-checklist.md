# Accounts checklist: everything you sign in to

**Time:** 10 minutes to read. After that you tick it off while you work through the other guides. **Who does it:** you, the CEO.

Master runs on accounts that are yours: your two AI subscriptions, one Google account for the shared documents, and the social accounts of each brand. This page lists every one of them, says where each is signed in, and says what the Builder and the Manager can and cannot reach.

Nothing on this page is created or signed in to by an AI (house rule 3 in [RULES.md](../../RULES.md)).

## Make your own copy first

If you have not copied Master to your computer yet, read this page on GitHub for now. Do [Part 4](#part-4-free-tools-on-the-always-on-computer) (Node.js, Git and the GitHub account) first, then come back here and make your copy after the quickstart's ["Get Master onto the computer"](../01-quickstart.md#get-master-onto-the-computer).

This file belongs to Master, and updates replace it. Your ticks and account names go into a copy that is yours.

1. Open the `master` folder on your computer.
2. Copy this file, `docs/setup/accounts-checklist.md`, into the folder `my-business/`.
   You should see: a file called `my-business/accounts-checklist.md`.
3. Open your copy in any text editor. To tick a box, change `[ ]` to `[x]`.
4. In Part 3 of your copy, make one block for each of your brands.

If copying files is new to you, ask the Builder in your main chat: "Copy docs/setup/accounts-checklist.md into my-business/ and open the copy for me." That costs nothing and touches nothing public.

**What goes into your copy:** the names of your accounts, which Chrome profile each one lives in, and ticks.

**What never goes into it:** passwords, sign-in codes, backup codes, recovery keys, card numbers, the remote-access password. Not in this file, not in any file, not in a chat and not in a Sync Doc (house rule 7). They live in your password manager.

## Six rules for every account

1. **You open it and you own it.** Every account is in your name or your business's name. No AI opens an account for you.
2. **You sign in.** Passwords, codes and "prove you're human" puzzles are yours alone. An AI that meets one stops and pings you.
3. **One password per account,** made and kept by a password manager. Never one password for two accounts.
4. **Two-step verification on,** wherever it is offered, with the codes going to your own phone or your own authenticator app.
5. **Recovery details up to date.** Check the recovery email and phone number of each account now. A locked account stops that brand, and getting back in can take days.
6. **Each platform's own terms apply.** Use the account type the platform asks businesses to use. Some platforms offer scheduling from the web and the numbers pages only to business or creator accounts: check the platform's help pages (**verify on your version**).

---

## Part 1: Your two AI subscriptions

Master is the training. It does not include the AIs. You bring your own subscription to each one, under its maker's own terms. Plans and features change, so before you start, check that yours include what the right-hand column names.

| Account | Master uses it for | Check that your plan includes |
| --- | --- | --- |
| **Claude** (the Builder) | Building, the scheduled tasks, the browser work, your daily list | Scheduled tasks. Connections to your Google account (Claude calls them connectors). The browser extension for Chrome. The desktop app. The phone app with notifications. |
| **Muse** (the Manager) | Planning content, checking quality, verifying that posts landed | A chat you can keep coming back to. Its browser extension for Chrome. A way to read and add to your Sync Docs. How the Manager reaches the Sync Docs depends on what Muse offers today: see "The Manager's side" in [docs/03-sync-protocol.md](../03-sync-protocol.md). |

Where you sign in to them:

- [ ] Claude: the desktop app on the always-on computer.
- [ ] Claude: the browser extension, in every HQ Chrome profile ([chrome-hq.md](chrome-hq.md), Part 6).
- [ ] Claude: the chat page, in a tab of the main HQ profile.
- [ ] Claude: the app on your phone ([phone.md](phone.md), Part 1).
- [ ] Muse: the chat page, in a tab of the main HQ profile.
- [ ] Muse: the browser extension, in every HQ Chrome profile.
- [ ] Muse: the app on your phone, if it offers one and you want it. Master does not need it there.
- [ ] Two-step verification is on for both accounts.

If a feature in the table is missing from your plan, stop here and sort that out first. The tasks cannot run without scheduled tasks and the connections to your Google account, and the browser work cannot run without the extension. Master is not affiliated with Anthropic or Meta and cannot change what a plan includes.

## Part 2: One Google account for the shared work

The Sync Docs, the content folder and the two spreadsheets live in one Google account. The morning email is sent from its mailbox to you.

**Use one Google account for all of your brands, and make it a business one if you can.** The Builder can read and write in this account once you connect it. It is tidier, and more private, when your family photos and personal mail are somewhere else.

What lives in it:

| Thing | What it is | Made in |
| --- | --- | --- |
| The Sync Docs | One per brand, or one shared doc, as you chose in your config file | The quickstart, from [templates/sync-doc.md](../../templates/sync-doc.md) |
| The content folder | A cloud-drive folder with one dated folder per day | During setup. [docs/01-quickstart.md](../01-quickstart.md) says when. |
| The content calendar | A spreadsheet with next week's plan | From [templates/content-calendar.csv](../../templates/content-calendar.csv) |
| The scoreboard | A spreadsheet with one row per account per night | From [templates/scoreboard.csv](../../templates/scoreboard.csv) |
| The mailbox | Sends you the one morning email | Already there |

### The connections, and what each one is used for

The Builder reaches this Google account through connections that you switch on in its settings. Claude calls them connectors. Each task file names the ones it needs on its `needs:` line.

| Connection | What the tasks use it for | What they never use it for |
| --- | --- | --- |
| The drive | Saving each day's files in the dated folder. Finding the day's ready videos. | Sharing a file with anyone, or changing who can see it |
| Documents | Reading the end of each Sync Doc and adding entries at the end. Writing the day's "Story pack" doc. | Editing or deleting what is already in a Sync Doc |
| Spreadsheets | Adding next week's rows to the content calendar. Adding the nightly rows to the scoreboard. | Removing your rows |
| Mail | One morning email, to you | Writing to a customer or another business without your OK (house rule 2) |

**To take a connection away again:** switch it off in the Builder's settings. To be thorough, also open the page of your Google account that lists the apps with access to it, and remove the app there (**verify on your version**: both screens change). A task that needs that connection then cannot do that part of its work, and says so. Nothing else breaks.

### Where you sign in and what you connect

- [ ] The Google account has two-step verification on.
- [ ] Signed in to Google in each HQ Chrome profile. The feed post scheduler picks up the day's videos from the content folder in the browser.
- [ ] In the Builder's settings, the four connections above are switched on. You approved each one yourself, in Google's own sign-in window (**verify on your version**: names and screens change).
- [ ] The Manager can read the Sync Docs and add to them, in the way your Muse offers.
- [ ] You know where to take a connection away again.
- [ ] The content folder and both spreadsheets are shared with nobody: their sharing is set to "Restricted".

Two limits to know from day one:

- The mail connection is for the morning email to **you**. No customer and no other business is ever written to without your OK (house rule 2).
- The Sync Docs are open to both AIs. Never put a customer's personal details or a secret in them.

## Part 3: One block for each brand

Master runs any number of brands. Make one block per brand in your copy: one for every entry under `brands:` in `my-business/master.config.yaml`. The four kinds of business Master is built for are described in [docs/09-business-types.md](../09-business-types.md).

### The empty block

Copy this as many times as you have brands.

```
### Brand: (brand name)
Business type (as in your config): (type)
The AIs work on its accounts: yes / no
Chrome profile: (profile name, or "none, phone only")

| Platform | Account name | Two-step on | Signed in on the computer | Signed in on your phone |
| --- | --- | --- | --- | --- |
|  |  | [ ] | [ ] | [ ] |
|  |  | [ ] | [ ] | [ ] |
|  |  | [ ] | [ ] | [ ] |

- [ ] Recovery email and phone number checked for each account.
- [ ] The account type allows scheduling and shows the numbers on the web.
- [ ] I know where this platform's "AI-generated" label is switched on.
- [ ] The account name on each studio page matches this block.
```

### How to fill it in

- **Business type:** the type you gave this brand in your config file.
- **The AIs work on its accounts:** "yes" for a brand the AIs may schedule and read numbers for, inside your standing OKs. "no" for a brand whose config says `automation: never`.
- **Account name:** the public name of the account, as the platform shows it. Nothing secret.
- **Chrome profile:** the profile from your plan in [chrome-hq.md](chrome-hq.md), Part 1. Two accounts on the same platform never share a profile.
- **Signed in on the computer:** tick it when the studio page in that profile shows the right account name.
- **Signed in on your phone:** tick it when the platform's own app on your phone is signed in to that account. Stories, and any post that must come from the phone app, are posted from there by you.
- **The AI label:** Master turns the platform's AI-generated label on for AI-made content (house rule 6). Find the switch once yourself, so you can check that it was set.

### A brand marked `automation: never`

This is the setting for a personal account, and for any account you want no AI to act on.

- **Chrome profile:** write "none, phone only".
- **Signed in on the computer:** leave it unticked on purpose. Do not sign this account in to any profile that has an AI extension.
- **Signed in on your phone:** tick it. You post everything on this account yourself.
- The AIs only prepare its files and captions. They never post, schedule, read or open that account.

### Three example blocks

These use made-up brands. Your copy has your own.

```
### Brand: Sunny Side Bakery
Business type (as in your config): a business with its own website
The AIs work on its accounts: yes
Chrome profile: HQ Sunny Side Bakery (yellow)

| Platform | Account name | Two-step on | Signed in on the computer | Signed in on your phone |
| --- | --- | --- | --- | --- |
| Short-video platform | sunnyside.example | [x] | [x] | [x] |
| Photo platform | sunnyside.example | [x] | [x] | [x] |
| Video channel | Sunny Side Bakery | [x] | [x] | [ ] |
```

```
### Brand: Brand B
Business type (as in your config): a shop content account
The AIs work on its accounts: yes
Chrome profile: HQ Brand B (blue)

| Platform | Account name | Two-step on | Signed in on the computer | Signed in on your phone |
| --- | --- | --- | --- | --- |
| Short-video platform | brandb.example | [x] | [x] | [x] |
| Photo platform | brandb.example | [x] | [x] | [x] |
```

```
### Brand: My own account
Business type (as in your config): a personal account
The AIs work on its accounts: no (automation: never)
Chrome profile: none, phone only

| Platform | Account name | Two-step on | Signed in on the computer | Signed in on your phone |
| --- | --- | --- | --- | --- |
| Short-video platform | my own name | [x] | [ ] on purpose | [x] |
```

Sunny Side Bakery and Brand B both have an account on the same short-video platform. That is why each has its own Chrome profile.

## Part 4: Free tools on the always-on computer

| Tool | What it is for | Where to get it | Set up in |
| --- | --- | --- | --- |
| **Google Chrome** | The browser the AIs work in | google.com/chrome | [chrome-hq.md](chrome-hq.md) |
| **The Builder's desktop app** (Claude) | The Builder's home on the computer. In the tested setup it starts with the computer, next to Chrome. | The official Claude website: type claude.ai yourself and follow its link to the desktop app (**verify on your version**) | [chrome-hq.md](chrome-hq.md), Part 5 |
| **Both AI browser extensions** | Let the AIs work in the HQ profiles | The Chrome Web Store for the Builder's; the place Muse's own site sends you for the Manager's. Check the publisher before you add either. | [chrome-hq.md](chrome-hq.md), Part 6 |
| **Node.js, version 18 or newer** | Runs the two small scripts that fill your business details into the prompts | nodejs.org. Take the version marked "LTS" and accept the installer's standard choices. | The quickstart |
| **Git** | Brings in updates to Master | Windows: git-scm.com. Mac: open the Terminal app, type `git --version` and press Return; if Git is missing, the Mac offers to install it (**verify on your version**). | [docs/06-updating.md](../06-updating.md) |
| **GitHub CLI** | Signs Git in to GitHub once, through your own browser, so it can copy and update the private Master repository | cli.github.com, typed by hand (**verify on your version**) | [docs/01-quickstart.md](../01-quickstart.md), "Get Master onto the computer", step 4 |
| **A remote-access app** | Lets you reach the computer from your phone | rustdesk.com, typed by hand, never from an ad or an email link | [remote-access.md](remote-access.md) |
| **A password manager** | Holds every password on this page | Any well-known one. The one built into your phone or browser is a fair start. | Yours to choose |

To check Node.js and Git after installing:

1. Open a terminal. On Windows: press the **Windows key**, type `Terminal` and press **Enter**. On a Mac: open the **Terminal** app.
2. Type `node --version` and press **Enter**.
   You should see: a line that starts with `v` and a number of 18 or higher.
3. Type `git --version` and press **Enter**.
   You should see: a line that starts with `git version`.

Tick them off:

- [ ] Chrome installed.
- [ ] The Builder's desktop app installed, and signed in by me.
- [ ] Node.js shows version 18 or higher.
- [ ] Git shows a version.
- [ ] GitHub CLI installed (`gh --version` shows a version).
- [ ] Remote access installed, or decided against.
- [ ] Password manager in use.

### The GitHub account

Master is a free, public repository on GitHub, and updates come from that same place. You can copy it and update it without an account. An account is only useful if you want to keep your own copy there.

- [ ] Optional: I have a GitHub account, with two-step verification on.
- [ ] Optional: Git on the always-on computer is signed in to GitHub, by me: `gh auth login` in the terminal, finished in my own browser ([docs/01-quickstart.md](../01-quickstart.md), "Get Master onto the computer", step 4). If the terminal ever asks for a "Username for 'https://github.com'" or a password, I press Ctrl+C and do that step again, and never type my GitHub password there.
- [ ] Git can fetch from the repository ([docs/06-updating.md](../06-updating.md), Part 1, step 5).

If updates ever stop, nothing on your computer stops working. [docs/06-updating.md](../06-updating.md) explains what you see in that case.

## Part 5: On your phone

- [ ] The Claude app, signed in, notifications allowed ([phone.md](phone.md), Part 2).
- [ ] Your email app, signed in to the mailbox that receives the morning email.
- [ ] Each social platform's own app, signed in to **every** account from Part 3, including the ones marked `automation: never`.
- [ ] The remote-access app, if you use remote access.
- [ ] Your password manager.
- [ ] Your authenticator app, if you use one for two-step codes.
- [ ] A screen lock on the phone itself: a passcode of six digits or more, or better. This phone now opens your business.

## Part 6: Accounts that stay with you alone

The AIs never sign in to these, never change anything in them, and never hold their keys (house rules 3, 4 and 7). They are listed so that you know where each one is and can tick that it is protected.

| Kind of account | Examples | What the AIs may do |
| --- | --- | --- |
| Money in and out | Bank, payment provider, payout settings, invoicing | Nothing. They may suggest a change, with reasons. You make it. |
| The website's home | Hosting, domain name, app store developer accounts | Nothing in the account itself. Website changes go live only in your weekly release window (house rule 5). Keys are added by you, in the host's own settings page. |
| Paid tools with a balance | Image and video generators, stock libraries, advertising accounts | They use a paid tool only after your "yes" with the amount, once (house rule 1). They never top up a balance. When one is empty they pause that work and tell you. |
| Affiliate and shop programmes | Partner dashboards, shop seller accounts | Nothing in the account. Links and prices in content come only from the sheet you approved. |

- [ ] Two-step verification is on for each of these.
- [ ] None of their passwords or keys has ever been pasted into a chat or a doc. If one has, replace it with a new one today.

Some tasks compare a balance with a reserve you set. Each task's "Before you turn it on" section says how it gets that number. Reading is all it ever does.

## Part 7: What each AI can reach, at a glance

| Thing | The Builder | The Manager | How you take it away |
| --- | --- | --- | --- |
| The Google account's drive, docs, sheets and mail | Yes, through the connections you switched on | Only the Sync Docs and what you share with it | Switch the connection off, or remove the app's access in your Google account |
| The HQ Chrome profiles | Yes, through its extension, on the sites you allowed | Yes, through its extension, on the sites you allowed | Change the extension's site access, or remove the extension from that profile |
| A social account signed in to an HQ profile | Only through that browser, inside your standing OKs | Only through that browser, inside your standing OKs | Sign the account out of that profile, or end the standing OK |
| A brand marked `automation: never` | Its files and captions only | Its plan and captions only | Already out of reach: it is in no HQ profile |
| Passwords, codes, keys | Never | Never | Nothing to take away |
| Your phone | Sends notifications. Nothing else. | Nothing | Phone settings |
| Remote access | Never | Never | Nothing to take away |
| Bank, payments, hosting, domain | Never | Never | Nothing to take away |

A standing OK is your written permission for a named routine, such as scheduling feed posts on named accounts. How it is given and ended is in [docs/03-sync-protocol.md](../03-sync-protocol.md).

## When something changes

| What changed | What to do |
| --- | --- |
| You add a brand | Add its block here, add it to your config file, and follow "When you add a brand later" in [README.md](README.md). |
| You add an account to a brand | Add a row. If the brand already has an account on that platform, the new one gets its own Chrome profile. |
| You changed a password | Sign in again wherever that account was signed out. If it was the computer's own password and you use automatic sign-in, redo Part 6 of your always-on guide. |
| An account was signed out by the platform | Sign in yourself, at the desk or through remote access. Then say in the main chat which account is back. |
| Your phone is lost or replaced | From another device: change the passwords of the accounts on it, starting with Google and your remote-access password, and use each account's "sign out of all devices" option. Then set up the new phone with [phone.md](phone.md). |
| The always-on computer is replaced, repaired or sold | Before it leaves the house: turn automatic sign-in off, sign every HQ profile out of every account, and remove the remote-access app. Set the new one up with the guides in this folder. |
| You stop using Master | In the main chat, say "pause" and the name of each task, then ask the Builder to list every scheduled task so you can check none is left running. Switch the connections off, remove both extensions from the HQ profiles, and remove remote access. Your documents, your accounts and everything in `my-business/` stay yours. |

## The short version

1. Two AI subscriptions, one Google account, the social accounts of each brand, a GitHub account. All yours.
2. You sign in everywhere. Two-step on everywhere. Every password in a password manager and nowhere else.
3. One Chrome profile for each account that cannot share a login. No profile at all for a brand marked `automation: never`.
4. Money, hosting and keys stay with you alone.
5. Your ticks live in `my-business/accounts-checklist.md`, with account names and no secrets.

Next: [windows-always-on.md](windows-always-on.md) or [mac-always-on.md](mac-always-on.md).
