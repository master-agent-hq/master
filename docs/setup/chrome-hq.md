# Chrome HQ: set up the browser the AIs work in

**Time:** 45 to 60 minutes for the first profile, 10 to 15 minutes for each extra one. **Who does it:** you, the CEO.

"Chrome HQ" is the Chrome browser on your always-on computer. Your social studio pages stay signed in there, and both AIs work there through their browser extensions. This guide sets it up so that:

- two accounts on the same platform never fight over one login,
- both AIs' extensions are installed and easy to see,
- everything comes back by itself after a restart,
- you have a backup of the tab layout,
- and the AIs behave like careful guests.

Do the always-on guide for your computer first ([windows-always-on.md](windows-always-on.md) or [mac-always-on.md](mac-always-on.md)).

Chrome and both AI extensions change over time. Where a menu may look different, the step says **verify on your version**. The search box at the top of Chrome's Settings page finds every setting by name.

## Three things to know before you start

1. **A Chrome profile is a separate Chrome inside Chrome.** Each profile has its own sign-ins, its own extensions, its own settings and its own tabs. Nothing is shared between profiles.
2. **Because nothing is shared, most steps below are done once per profile.** The guide says so each time.
3. **Minimizing Chrome is fine. Closing Chrome stops every browser task.** From today, the Chrome windows on this computer stay open.

---

## Part 1: Plan the profiles on paper

A platform lets you be signed in to one account at a time in one profile. So the rule is:

> **One Chrome profile for each social account that cannot share a login with another.**

Accounts on *different* platforms can live together in one profile. Two accounts on the *same* platform cannot. The simplest plan that always works is **one profile per brand**. Master runs any number of brands, so the plan simply gets one more row for each.

Write your plan down before you click anything. Example, with made-up brands:

| Profile name | Colour | Signed in here | Never signed in here |
| --- | --- | --- | --- |
| HQ Sunny Side Bakery | Yellow | The bakery's video account, photo account and channel. The business cloud drive. Both AI extensions. | Brand B's accounts. Your personal accounts. |
| HQ Brand B | Blue | Brand B's video account and photo account. The business cloud drive. Both AI extensions. | The bakery's accounts. Your personal accounts. |
| Personal (optional) | Grey | Your own browsing | No AI extensions |

Rules for the plan:

- **Name each profile after the brand**, starting with "HQ". The name shows on the window, which helps you and the AIs.
- **Give each profile a different colour.** You can tell the windows apart at a glance.
- **Pick one profile as the main one** (usually your first brand). The chat tabs and the shared documents live there.
- **Keep your personal browsing out of the HQ profiles.** Use a "Personal" profile without AI extensions, or a different browser.
- **A brand marked `automation: never` gets no HQ profile.** That is the setting for a personal account in your config file. The AIs only prepare its files and captions; you post from your phone. Do not sign that account in to any profile that has an AI extension. That way no task can reach it, even by mistake.
- **Each brand's content stays in its own profile.** Never upload one brand's video from another brand's profile because it happened to be open.
- **Two accounts of one brand on the same platform need two profiles.** Example: a brand account and a separate "behind the scenes" account. Name the second profile after the account, for example "HQ Sunny Side backstage".
- Copy the plan into your own copy of the accounts checklist: each brand's block there has a "Chrome profile" line ([accounts-checklist.md](accounts-checklist.md) explains where your copy lives).

## Part 2: Create the profiles

Do this once for each row of your plan.

1. Open Chrome.
2. Click the **profile circle** at the top right of the window.
   You should see: a small panel with your current profile and a way to add another.
3. Click **Add** (on some versions: **Add Chrome profile**).
   You should see: a window asking whether to sign in.
4. Choose **Sign in** to tie the profile to a Google account, or **Continue without an account**.
   Signing in lets Chrome sync your bookmarks and tab groups, which is a useful backup. If you sign in, use the business Google account, and type the password yourself.
5. Type the profile name from your plan and pick its colour.
6. **Windows only:** leave **Create a desktop shortcut** switched on.
   You should see: a new Chrome window in the new colour, and on Windows a new shortcut on the desktop with the profile's name.
7. Click **Done**.

Then make sure Chrome does not stop and ask which profile to open after a restart:

1. Click the profile circle, then the **gear** icon (Manage profiles).
   You should see: a window showing all your profiles.
2. At the bottom of that window, remove the tick from **Show on startup** (**verify on your version**).
3. Close that window.

## Part 3: Sign in to the accounts (you, in each profile)

Do this in each HQ profile, for that profile's brand only.

1. Open the platform's studio page in a new tab. The studio is the page where you upload, schedule and see your numbers.
2. Sign in yourself. If the page offers "Remember me" or "Stay signed in", accept it.
3. Complete the two-step code yourself.
   You should see: the studio page with **the right account name** in the corner.
4. Repeat for each platform this brand uses.
5. Open your **cloud drive** in a new tab and sign in with the business Google account. The feed post scheduler picks up the day's videos from your content folder, so the drive must be signed in wherever it works.
6. Tick each account off in your copy of the [accounts checklist](accounts-checklist.md).

Three rules that never change:

- **Only you sign in.** The AIs never type a password, enter a code or solve a "prove you're human" puzzle (house rule 3).
- If Chrome offers to save a password, that is your choice. A saved password does not change the rule: when an AI meets a sign-in page, it stops and pings you, even if Chrome has filled the boxes in.
- **Do not sign an HQ profile out of anything** once it works. If you need to use the account elsewhere, use your phone or your Personal profile.

## Part 4: Bring the tabs back after a restart

Do this in **each** profile. This setting is per profile, and forgetting it in one profile is a common miss.

1. Click the **three dots** at the top right of the Chrome window.
2. Click **Settings**.
3. Click **On startup** in the left menu.
4. Choose **Continue where you left off**.
   You should see: the dot next to "Continue where you left off" filled in.
5. Close the Settings tab.

## Part 5: Make Chrome and the Builder's app start with the computer

### On Windows

1. Open **Settings** (Windows key + I).
2. Click **Apps**, then **Startup**.
   You should see: a list of apps with On/Off switches.
3. Turn **Claude** (the Builder's desktop app) **On**. If it is not in the list, add its shortcut to the Startup folder in step 5, the same way as Chrome.
4. If **Google Chrome** is in the list, turn it **On**.
5. If Chrome is **not** in the list, add each profile by hand:
   1. Press the **Windows key + R**, type `shell:startup` and press **Enter**.
      You should see: an empty folder called Startup.
   2. Go to your desktop and find the shortcut for your first HQ profile (made in Part 2).
   3. Right-click it and choose **Copy**.
   4. Right-click inside the Startup folder and choose **Paste**.
   5. Repeat for each HQ profile.
      You should see: one shortcut per HQ profile in the Startup folder.

### On a Mac

1. Open **System Settings > General > Login Items** (on newer versions: **Login Items & Extensions**).
2. Under **Open at Login**, click **+**, choose **Google Chrome**, and click **Open**.
3. Click **+** again and add **Claude**.
   You should see: both in the list.

On a Mac, Chrome reopens the profile windows that were open when it last quit. Check this with the restart test in Part 10. If one profile does not come back, open it once by hand and it will be remembered next time (**verify on your version**).

### The Builder's desktop app

Open the Builder's desktop app once and sign in yourself. If its own settings offer "open at login" or "run on startup", switch that on as well (**verify on your version**).

## Part 6: Install and pin both AI extensions

Extensions are per profile. **Do this in every HQ profile** where an AI will work. Do not install them in your Personal profile.

### The Builder's extension (Claude)

1. In the HQ profile, open the **Chrome Web Store** (chromewebstore.google.com).
2. Search for **Claude**.
3. Check the publisher is **Anthropic** before you click anything.
4. Click **Add to Chrome**, then **Add extension**.
   You should see: a message that the extension was added.
5. Open the extension and sign in to your Claude account yourself.
6. Follow its own setup screens. When it asks which sites it may work on, allow the sites this profile is for: this brand's studio pages and your cloud drive.

### The Manager's extension (Muse)

1. In the same profile, install the Manager's browser extension from the place the Manager's own app or website sends you (**verify on your version**).
2. Check the publisher is the maker of Muse before you add it.
3. Sign in to your Muse account yourself.
4. Follow its setup screens and allow the same sites.

### Pin both

1. Click the **puzzle piece** icon at the top right of Chrome.
   You should see: a list of installed extensions.
2. Click the **pin** next to the Builder's extension.
3. Click the **pin** next to the Manager's extension.
   You should see: both icons in the toolbar, next to the address bar, in this profile.

Good to know:

- The two extensions and what they can do change with new versions. If a screen looks different from this guide, follow the extension's own instructions. The goal stays the same: **installed, signed in by you, allowed on the right sites, pinned, in every HQ profile.**
- You decide which sites an extension may use. An AI never widens its own permissions.
- The Live Link add-on uses these same two extensions in this same Chrome. There is nothing extra to install in this guide for it.

## Part 7: Open the standing tabs and group them

These are the tabs that stay open all the time.

### In every HQ profile

1. Open this brand's studio pages, one tab each.
2. Open the page that lists **scheduled posts** for each platform, if it is a separate page.
3. Right-click one of these tabs and choose **Add tab to new group**.
4. Type a name, for example "Sunny Side studio", and pick a colour.
5. Drag the other studio tabs into the group.
   You should see: the tabs sitting together under a coloured label.

### In the main profile only

1. Open the Manager's chat page.
2. Open the Builder's chat page.
3. Open every Sync Doc (one per brand, or the one shared doc if you chose that in your config), the content calendar sheet and the scoreboard sheet.
4. Put them in a second group called "HQ desk".
   You should see: two coloured labels in the main profile, one for the studio tabs and one for the desk.

### Save the groups

Current versions of Chrome save tab groups by themselves and show them at the left of the bookmarks bar. If you click a group's label and see a **Save group** switch, turn it on (**verify on your version**).

These groups are **yours**. The AIs never move, rename or close them (house rule 11).

## Part 8: Stop Chrome from putting the important tabs to sleep

Chrome's Memory Saver puts tabs to sleep when you have not used them for a while. A sleeping studio tab has to reload when it is needed, and a reload sometimes loses a half-finished upload or shows a sign-in page. So the important sites are kept awake.

Do this in **each** HQ profile.

1. Click the **three dots**, then **Settings**.
2. Click **Performance** in the left menu.
   You should see: a "Memory" section with **Memory Saver**.
3. Find **Always keep these sites active** and click **Add**.
4. Choose a site from the list of open tabs, or type its address, and click **Add**.
5. Add each of these that this profile uses:
   - each platform's studio site,
   - the Manager's chat site,
   - the Builder's chat site,
   - your documents site (the Sync Docs and the two sheets).
   You should see: every one of them listed under "Always keep these sites active".

If the computer has plenty of memory, you may instead switch Memory Saver **Off** in each HQ profile. Either way works.

## Part 9: Back up the layout with "Bookmark all tabs"

This is your safety net. If Chrome ever loses the tabs after a crash or an update, you get the whole layout back in two clicks.

Do this in **each** HQ profile, in each window.

### On Windows

1. Click the **three dots**.
2. Point at **Bookmarks and lists**.
3. Click **Bookmark all tabs…**
   You should see: a small box asking for a folder name.
4. Type a name with the profile and the date, for example `HQ layout Sunny Side 2026-01-15`.
5. Click **Save**.
   You should see: a new folder with that name in your bookmarks.

### On a Mac

1. Click **Bookmarks** in the menu bar at the top of the screen.
2. Click **Bookmark All Tabs…**
3. Type the folder name and click **Save**.

**Use the menu, not the keyboard shortcut.** The shortcut for this command can be taken over by an extension, and then it does something else. The menu always works.

**To restore:** right-click the folder in your bookmarks and choose **Open all**.

**Redo it** whenever you add or remove a standing tab. Delete the old folder afterwards so there is only one current backup per profile.

## Part 10: Test it

1. Restart the computer and do not touch it.
   You should see, within a few minutes: one Chrome window per HQ profile, each with its tab groups and tabs.
2. Click into each studio tab.
   You should see: the right account name, still signed in.
3. Look at the toolbar in each HQ profile.
   You should see: both extension icons, pinned.
4. Ask the Builder: "Open a new tab in my Chrome, load example.com, tell me the page title, then close that tab."
   You should see: a tab opens and closes, you get the title "Example Domain", and your own tabs have not moved. If your version of the Builder cannot reach the browser from where you asked, ask from its desktop app or its extension on this computer instead.
5. Minimize every Chrome window.
   You should see: nothing changes for the AIs. Minimized is fine.

## The rules for the AIs in your browser

These come from the house rules in [RULES.md](../../RULES.md), mainly rules 3 and 11. They are repeated here so you know what to expect when you watch the browser.

| The AIs always | The AIs never |
| --- | --- |
| Work in a **new tab** that they open themselves | Work in one of your tabs |
| Close **only the tabs they opened** | Close your tabs, a window or Chrome itself |
| Leave your tab groups exactly as they are | Move, rename, ungroup or close a saved tab group |
| Pick the profile by **which account is signed in**, and read the account name on the page before any upload | Guess the profile from the window title alone |
| Stop at a sign-in page, a code box or a "prove you're human" puzzle and ping you with `@ceo` | Sign in, type a password or a code, solve the puzzle, or sign anything out |
| Use Chrome's **menus** | Rely on keyboard shortcuts an extension may have taken over |
| Do the rest of the job when one account is unreachable, and name exactly what you must sign in to | Stop everything because one account is signed out |
| Check the platform's Scheduled or Posts list after every upload | Trust that an upload worked because the form closed |
| Leave a brand marked `automation: never` alone: files and captions only | Open, post to or schedule on that brand's account |
| Write one line in the Sync Doc after browser work, ending with what was spent | Change Chrome settings, extensions, saved passwords or payment details |

If you ever see an AI break one of these, tell it in the main chat and name the rule. Then ask the Builder to note it for the daily tune-up ([tasks/11-daily-tune-up.md](../../tasks/11-daily-tune-up.md)), so the fix is written into your own rules file and stays.

## The rules for you in this browser

- **Minimize, never close.** If you close Chrome by accident, open it again. With Part 4 done, the tabs come back.
- **Do not sign the HQ profiles out** of any account.
- **Do not drag AI tabs around while a task is working.** Give it a minute.
- **After you change the layout, redo the backup** (Part 9).

## Troubleshooting

| What you see | Most likely cause | Fix |
| --- | --- | --- |
| After a restart Chrome shows a "Who's using Chrome?" window and waits | "Show on startup" is ticked in the profile window | Part 2, second list. |
| One profile comes back with a single empty tab | "Continue where you left off" was not set in that profile | Part 4, in that profile. Restore the tabs from your backup folder (Part 9). |
| An extension icon is missing in one profile | Extensions are per profile, or it is not pinned | Part 6, in that profile. |
| A studio tab shows a sign-in page although you signed in | The platform signed the account out, or the tab slept and reloaded | Sign in yourself. Check Part 8 for that site. |
| Two accounts on one platform keep signing each other out | Both are in the same profile | Part 1: one profile each. |
| Browser tasks did nothing all night | Chrome was closed, or the computer slept | Open Chrome. Recheck the always-on guide. |
| "Bookmark all tabs" opened something else | An extension took over the keyboard shortcut | Use the menu (Part 9). |
| A post went out on the wrong brand's account | The upload was started in the wrong profile | Tell the Builder at once in the main chat. From then on it reads the account name on the page before every upload. What happens to the post is your decision (house rule 9). |

More in [docs/05-gotchas.md](../05-gotchas.md), section "The browser". The working habits behind these rules are in [docs/08-operating-lessons.md](../08-operating-lessons.md), lessons 8 and 10.

Next: [remote-access.md](remote-access.md).
