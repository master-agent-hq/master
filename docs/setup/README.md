# Setup guides: get the machines ready

These guides set up the three machines Master leans on: a computer that stays on, the Chrome browser on it, and your phone. You do them once.

Everything in this folder is done by you, the CEO. The Builder and the Manager can read a guide out to you one step at a time, but they never sign in, type a password, enter a code or change a security setting for you (house rule 3 in [RULES.md](../../RULES.md)).

## Why a computer has to stay on

Master's tasks run in one of two places. Every task file in `tasks/` says which one on its `runs_in:` line.

| `runs_in:` | Where the work happens | Does it need your computer? |
| --- | --- | --- |
| `cloud` | In the cloud, on the servers of the Builder's maker, using the connectors you turned on | No. It runs even when your computer is off. |
| `browser` | Inside Chrome on your computer, through the Builder's browser extension | Yes. The computer must be awake and online, Chrome must be open, and the account must be signed in. |

Scheduling posts and reading your studio pages are browser work. So are the Live Link add-on's live chats. If the computer sleeps, loses Wi-Fi or Chrome gets closed, that work waits until you notice. These guides remove the usual reasons that happens.

## What you need before you start

- [ ] The computer that will stay on, **plugged in**, in a place at home you trust. A laptop or a desktop both work.
- [ ] An administrator account on that computer, and its **password** (not only the PIN or the fingerprint).
- [ ] Your phone.
- [ ] Your passwords within reach, best in a password manager. You will sign in to several accounts.
- [ ] Your phone ready to receive two-step codes.
- [ ] A list of your brands and the social accounts of each one. The accounts checklist in step 1 helps you write it.
- [ ] A hard, flat surface for the computer with air around it. Not a bed, a sofa or a closed drawer.

## The order to do them in

Do the guides in this order. Each one builds on the one before.

| Step | Guide | What you do | Time |
| --- | --- | --- | --- |
| 1 | [accounts-checklist.md](accounts-checklist.md) | Read it once so you know every account you will sign in to. Make your own copy as it tells you, and tick that copy off as you go through the other guides. | 10 min to read |
| 2 | [windows-always-on.md](windows-always-on.md) **or** [mac-always-on.md](mac-always-on.md) | Stop the computer from sleeping, make it survive a closed lid and a restart, look after the battery. | 30 to 45 min on Windows, 20 to 40 min on a Mac |
| 3 | [chrome-hq.md](chrome-hq.md) | One Chrome profile per social account that cannot share a login, both AI extensions installed and pinned, tabs that come back by themselves, a backup of the layout. | 45 to 60 min, plus 10 to 15 min for each extra profile |
| 4 | [remote-access.md](remote-access.md) | Control the computer from your phone, so you can sign in or tap a button when you are away. | 20 min |
| 5 | [phone.md](phone.md) | Notifications, quiet hours, and the list of fixed posting times. | 15 to 20 min |
| 6 | The final check, at the bottom of this page | Prove it all works with the lid closed and after a restart. | 10 min of your time, plus 30 min of waiting |

**In total: about 2.5 to 3 hours** for one brand with two or three social accounts, counting the 30 minutes of waiting in the final check. These are honest estimates, not a race: a slow, careful setup saves you many interrupted days later.

Master runs any number of businesses. Here is how more of them change the time:

| What you add | Extra time |
| --- | --- |
| One more brand that the AIs work for | One more Chrome profile in step 3: 10 to 15 minutes |
| A second account on a platform you already use | Its own Chrome profile: 10 to 15 minutes |
| A brand you marked `automation: never` in your config, for example your own personal account | None. It gets no Chrome profile on this computer. The AIs only prepare its files and captions, and you post from your phone. |

Steps 2, 4 and 5 are done once, however many brands you have.

### If you only have 15 minutes today

The quickstart ([docs/01-quickstart.md](../01-quickstart.md)) asks you early on to make the computer stay on. The part that matters most on day one is short:

1. Do **Parts 1 to 3** of the always-on guide for your computer (sleep, lid, Wi-Fi). About 10 minutes.
2. Open Chrome and leave it open. Minimizing it is fine.

That is enough to carry on with the quickstart. Come back and finish every guide in this folder within the first week. Until you do, expect the occasional gap after a restart or a sign-out, and nothing worse.

### A good way to split it

- **Sitting 1 (about 1.5 to 2 hours):** steps 1, 2 and 3.
- **Sitting 2 (about 45 minutes):** steps 4, 5 and 6.

## Two security choices that are yours alone

Two steps in these guides make life easier and make the computer less locked. Both are optional. Master works without either one; you then do a little more by hand.

| Choice | What you gain | What you give up | The full warning |
| --- | --- | --- | --- |
| **Automatic sign-in** after a restart | The computer comes back by itself after a restart, even when you are away | Anyone who can touch the computer gets your desktop and everything signed in there | Part 6 of your always-on guide |
| **A permanent remote-access password** | You can reach the computer from your phone at any time | Anyone who learns the ID and that password controls the computer from anywhere | Part 4 of [remote-access.md](remote-access.md) |

Read each warning before you decide. If you turn both on, the remote-access password is the only lock between the internet and your desktop, so it must be long, used nowhere else, and backed by a second step if the tool offers one.

Nobody decides these for you. The Builder and the Manager never turn either one on, and never ask you to.

## Rules while you set up

1. **You sign in everywhere.** Every account, every extension, every app. If an AI offers to do it, the answer is no. The same goes for any "prove you're human" puzzle a site shows: you solve it, never an AI.
2. **Passwords stay out of chats and documents.** Never paste a password, a code or the remote-access password into a chat, the Sync Doc or any file (house rule 7). Keep them in your password manager.
3. **Turn on two-step verification** for every account that offers it, and keep the codes coming to your own phone.
4. **One step at a time.** Each step says what you should see afterwards. If you do not see it, stop and look at the troubleshooting table in that guide before going on.
5. **Minimize, never close.** From now on, treat Chrome on this computer like a shop that is open: you may minimize the window, but closing Chrome stops the browser work.

## The final check

Do this after all five guides. It takes about 10 minutes of your time.

- [ ] **Lid closed, still online.** Run "Test 1" in your always-on guide. The live radio keeps playing for 30 minutes with the lid closed (on a Mac: with the lid open and nobody touching it).
- [ ] **Restart, comes back alone.** Restart the computer and do not touch it. Within a few minutes you see the desktop, every Chrome profile window with its tabs, and the Builder's desktop app. If you chose not to use automatic sign-in, sign in once and then check the rest.
- [ ] **Accounts still signed in.** In each Chrome profile, the studio page shows the right account name without asking for a password.
- [ ] **Both extensions pinned** in every profile the AIs work in.
- [ ] **Remote access from outside.** With your phone on mobile data (Wi-Fi off), connect to the computer, look at the desktop, then disconnect.
- [ ] **The Builder can reach the browser.** Ask the Builder in the main chat: "Open a new tab in my Chrome, load example.com, tell me the page title, then close that tab." It answers "Example Domain", and your own tabs are exactly as they were. If your version of the Builder cannot reach the browser from your phone, ask from its desktop app or its extension on the computer.
- [ ] **Your phone buzzes.** A test message from the Builder shows up as a notification on your lock screen.
- [ ] **The posting-times list exists** on your phone and every entry repeats daily.

When every box is ticked, the machines are ready. Go back to [docs/01-quickstart.md](../01-quickstart.md) and carry on from where you left it.

## Keeping it healthy

Once a month, or right after a big system update, spend five minutes on this:

- [ ] Sleep is still "Never" when plugged in, and the lid setting has not changed. Big updates sometimes reset them.
- [ ] The Wi-Fi power tick is still off (Windows).
- [ ] Automatic sign-in still works: restart once and watch. If you changed your account password, it will not, until you enter the new one.
- [ ] Each studio page still shows the right account, signed in.
- [ ] Take a fresh "Bookmark all tabs" backup if your tab layout changed ([chrome-hq.md](chrome-hq.md), Part 9).
- [ ] Remote access still connects from mobile data, its second step is still on, and no session was left open on your phone.
- [ ] Your copy of the accounts checklist still matches reality: every account is in the profile it names.
- [ ] The battery looks normal. No bulge, no trackpad that has started to lift.

## If something goes wrong

- Each guide ends with a short troubleshooting table for that machine.
- [docs/05-gotchas.md](../05-gotchas.md) lists the problems the original setup ran into, each with its symptom, the reason and the fix. Check there first: most surprises are already written down.
- [docs/08-operating-lessons.md](../08-operating-lessons.md) holds the working habits that keep those problems from coming back.

## When you add a brand later

1. Add the brand to your config file and to your copy of the accounts checklist.
2. If the AIs will work for it: plan and create its Chrome profile ([chrome-hq.md](chrome-hq.md), Parts 1 to 9, for that profile only).
3. If it is marked `automation: never`: no profile. Sign it in on your phone only.
4. Add its posting times to the list on your phone if they are new ([phone.md](phone.md), Part 4).
5. Ask the Builder in your main chat to refresh the tasks. [tasks/README.md](../../tasks/README.md) explains how.

Nothing else in this folder has to be redone.

## A note on menu names

Windows, macOS, Chrome and the two AIs' apps change their menus from version to version. The guides give the path as it was when they were written. Where a path is known to move around, the step says **verify on your version** and tells you what to look for instead. The search box inside Settings (on Windows, on a Mac and in Chrome) finds almost every setting by its name, so when a menu looks different, search for the words in quotes.

Master is not affiliated with Anthropic, Meta, Google, Microsoft, Apple, RustDesk or any social platform. Each tool named in these guides belongs to its own maker and is used under its own terms.
