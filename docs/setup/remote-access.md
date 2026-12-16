# Remote access: reach the computer from your phone

**Time:** about 20 minutes. **Who does it:** you, the CEO.

The AIs never sign in, type a code or solve a "prove you're human" puzzle (house rule 3 in [RULES.md](../../RULES.md)). When an account gets signed out while you are away, someone has to sign in, and that someone is you. Remote access lets you see and control the always-on computer from your phone, do the two-minute job, and leave.

This guide uses **RustDesk**, because that is what the original setup used: it has a phone app for both iPhone and Android, and the basic app is free. Two alternatives are named at the end.

RustDesk changes its screens from version to version. Where a button may be named differently, the step says **verify on your version**.

## What you will use it for

- Signing in to an account that got signed out.
- Typing a two-step code, or solving a "prove you're human" puzzle that a platform shows.
- Tapping a button only a person may tap.
- Looking at the computer when the Builder says the browser is not reachable.
- Signing in to Windows after a restart, if you chose not to use automatic sign-in.

It is not for daily work. A normal day needs no remote session at all.

## Read this first: three safety rules

1. **The remote-access password is one of the most powerful passwords you own.** Whoever has the ID and this password controls the computer, and with it every account that is signed in there.
2. **Never share it. With anyone.** Not with a helper, not with support, not with either AI. Nobody from Master will ever ask for your ID or your password. Remote-control apps are a favourite tool of phone scammers: if someone calls or messages and asks for these, it is a scam.
3. **It never goes into a chat, the Sync Doc or any file** (house rule 7). Keep it in your password manager.

---

## Part 1: Install RustDesk on the computer

1. On the always-on computer, open a new Chrome tab and go to **rustdesk.com**. Type the address yourself. Do not use a link from an email or an ad.
2. Click **Download** and choose the version for your computer (Windows or Mac).
   You should see: a file in your Downloads.
3. Open the downloaded file.
4. **Windows:** if the app opens and shows an **Install** button, click it, then accept. If you ran an installer, follow it to the end.
   **Mac:** drag RustDesk into the Applications folder, then open it from there.
   You should see: the RustDesk window, with a panel called **Your Desktop** that shows an **ID** and a **One-time password**.

Installing matters. A copy that is only "run" and not installed does not start again after a restart.

**Mac only: permissions.** RustDesk shows a note that it needs permissions. Click **Configure** next to each one, switch RustDesk on under **Screen Recording** and **Accessibility** in System Settings, and type your Mac password yourself. If RustDesk offers to install its service, accept. See [mac-always-on.md](mac-always-on.md), Part 8.

## Part 2: Write down the ID

1. Look at the **ID** in the RustDesk window. It is a number of about nine or ten digits.
2. Save it in your password manager, in a new entry called "HQ computer remote access".

The ID is like a phone number: it is not the secret, but there is no reason to hand it out.

## Part 3: Unlock the security settings first

This is the step people miss. Until you unlock, the password buttons are greyed out and nothing you click does anything.

1. In RustDesk, open **Settings**. It is behind the menu button (three dots or three lines) near your ID, or a gear icon (**verify on your version**).
2. Click **Security**.
   You should see: a page where most choices are grey.
3. Click **Unlock security settings** at the top.
4. **Windows:** click **Yes** when Windows asks whether to allow it. **Mac:** type your Mac password.
   You should see: the choices on the Security page are no longer grey.

## Part 4: Set a permanent password

RustDesk shows a **one-time password** on its main window. It changes. If you rely on it, the password you noted this morning will not work tonight. To get in while you are away, you need a **permanent** one.

Read this box before you set it.

> **The trade-off, plainly.**
> A one-time password is the safer kind: it keeps changing, and you can only read it while you sit at the computer. A permanent password never changes by itself. That is what makes it useful, and it is also the risk: **from the day you set it, anyone who learns the ID and this password can control the computer from anywhere in the world, at any hour, for as long as the password stays the same.** With it they hold every account that is signed in there.
>
> If you set one, do all of this:
>
> - Make it **long and random** (16 characters or more), made by your password manager, used for nothing else.
> - Switch on the app's **second step** (2FA) if your version offers it, so the password alone is not enough.
> - Keep it **only** in your password manager. Never in a chat, the Sync Doc, a note, a photo or a file.
> - **Change it** at once if your phone is lost, if someone you do not fully trust has used the computer or the phone, or if a session appears that you did not start. Changing it once or twice a year anyway is a good habit.
> - Remember what it adds up to: if the computer also signs in by itself after a restart, this password is the only lock on the door.
>
> **If you would rather not:** do not set a permanent password. Remote access then works only with the one-time password you read off the computer's own screen, which means only when you or someone you trust is at the computer. When an account gets signed out while you are away, it waits until you are home. Nothing breaks: the AIs carry on with everything else and the item stays on your list.

1. Still on the **Security** page, find the **Password** section.
2. Choose **Use permanent password**.
3. Click **Set permanent password**.
   You should see: a box asking for the new password twice.
4. Create a long, random password in your password manager (16 characters or more). Do not reuse any other password.
5. Type or paste it into both boxes and confirm.
   You should see: the box closes without an error.
6. Save the password in the same password manager entry as the ID.
7. If the Security page offers **two-factor authentication (2FA)**, switch it on and follow its steps with an authenticator app on your phone (**verify on your version**). It adds a code from your phone to every connection.

## Part 5: Keep it running as a service

"Running as a service" means RustDesk starts with the computer, before anyone signs in. Without it, RustDesk is gone after a restart, exactly when you need it.

1. In RustDesk **Settings**, click **General**.
2. Find the **Service** section.
   You should see: a button that says **Stop**, which means the service is running. If the button says **Start**, click it.
3. If there is a **Start on boot** or similar tick, leave it on (**verify on your version**).
4. Close the Settings page. You may minimize RustDesk. Do not quit it.

## Part 6: Set up the phone

1. On your phone, open the App Store (iPhone) or Google Play (Android).
2. Search for **RustDesk** and check the maker's name matches the one on rustdesk.com.
3. Install the app and open it.
   You should see: a box that asks for a **Remote ID**.
4. Type the computer's ID from your password manager.
5. Tap **Connect**.
   You should see: a box asking for the password.
6. Type or paste the **permanent** password.
7. Decide about "Remember password". If you let the app remember it, your phone's own lock becomes the lock on your computer, so keep a strong passcode on the phone. If you are unsure, do not remember it.
8. Tap **OK**.
   You should see: the computer's desktop on your phone.

Finding your way on the small screen:

- Pinch to zoom, drag with two fingers to move around.
- The toolbar has a keyboard button for typing, and a setting that switches between "touch" and "mouse" control. Try both and keep the one you like.
- The free public connection is shared with many people. It can feel slow. It is fast enough for signing in and tapping a button.

## Part 7: Disconnect when you are done

1. In the phone app, tap the **close** or **disconnect** button (often an X in the toolbar).
   You should see: the app goes back to its start screen.
2. Do not just switch to another app and leave the session open.

Make it a habit: **connect, do the one job, disconnect.**

After a sign-in you did remotely, tell the Builder in the main chat in a few words, for example "signed in to Brand B". The next run picks the account up.

## Part 8: Test it properly

A test on your home Wi-Fi proves little. Test it the way you will really use it.

1. On the computer, close the lid (or just walk away from a desktop or a Mac with the lid open).
2. On your phone, switch **Wi-Fi off** so the phone uses mobile data.
3. Open the RustDesk app and connect.
   You should see: the desktop, with Chrome and your HQ profiles.
4. Open a new Chrome tab, type a few letters in the address bar, then close that tab.
   You should see: typing works.
5. Disconnect.
6. Switch your phone's Wi-Fi back on.

Then test the restart case once:

1. Restart the computer.
2. Wait three minutes.
3. Connect from your phone.
   You should see: the desktop if automatic sign-in is on, or the sign-in screen if it is not. At the sign-in screen you can type your password or PIN through the phone.

Mac owners: with FileVault on, a Mac that has just restarted waits for a typed password before remote access can start. See [mac-always-on.md](mac-always-on.md), Part 6.

## What the AIs do and do not do here

- The Builder and the Manager **never** use the remote-access app, never open its settings, and never see its ID or password.
- They never ask you for either one. A message that does is not from them.
- When something needs your hands, they write one entry tagged `@ceo` that says exactly which account and by when. Your phone gets it as part of one grouped notification ([phone.md](phone.md)).
- You connect, do it, disconnect. They carry on.
- While you are connected, the browser is busy with you. If a browser task starts at that moment, let it finish or finish your own job first: two pairs of hands in one window get in each other's way.

## If you think someone else knows the password

1. On the computer, open RustDesk **Settings > Security**, unlock, and **set a new permanent password** right away. If you cannot get to the computer, ask someone at home you trust to switch it off until you can. Browser tasks wait while it is off; nothing else is lost.
2. Update your password manager.
3. Check the social accounts and the email that are signed in on that computer for anything you did not do, and change their passwords if in doubt.
4. If something was posted or changed that you did not do, tell the Builder in the main chat what you found, in words. Never paste a password.

## Two alternatives

You do not have to use RustDesk. Any well-known remote-control tool works with Master, as long as you can use it from your phone and the three safety rules above still hold.

- **Chrome Remote Desktop** (from Google). Simple and tied to your Google account. The original setup did not use it because it found no iPhone app for it at the time. Check what it offers for your phone today.
- **TeamViewer.** A long-established commercial tool with phone apps. Its free version is meant for personal use, so a business may need a paid licence. Check its current terms.

Whichever tool you pick: a long unique password, two-step protection if it is offered, and disconnect when you are done.

## Troubleshooting

| What you see | Most likely cause | Fix |
| --- | --- | --- |
| The password buttons in Security are grey | Security settings are still locked | Part 3: click "Unlock security settings" first. |
| The password worked yesterday and is refused today | You used the one-time password, which changes | Part 4: set a permanent password and choose "Use permanent password". |
| The phone says the computer is offline | The computer is asleep or has no internet, or RustDesk is not running as a service | Check the always-on guide. Then Part 5. |
| It worked until the computer restarted | RustDesk was only run, not installed, or the service is stopped | Part 1, step 4, and Part 5. |
| You connect but the screen is black | Mac: a permission is missing or macOS is asking again. Some laptops switch the screen signal off with the lid closed. | Mac: Part 1 permissions. Laptop: open the lid slightly and try again; if that fixes it, keep the lid open with the brightness down. |

More in [docs/05-gotchas.md](../05-gotchas.md), section "Remote access and the phone".

Next: [phone.md](phone.md).
