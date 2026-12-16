# Keep a Mac on, day and night

**Time:** 20 to 40 minutes. **Who does it:** you, the CEO. **Written for:** recent versions of macOS, where the settings app is called **System Settings**.

This guide reaches the same goals as [windows-always-on.md](windows-always-on.md): the computer stays awake and online, and comes back after a restart.

**An honest note first.** The original Master setup ran on a Windows laptop. The Mac steps below use the standard macOS settings for the same job, but Apple moves and renames them between versions. Wherever this guide is not certain of the exact wording on your Mac, it says **verify on your version** and tells you what to look for. The search box at the top left of System Settings finds every setting by name: type the words shown in quotes.

## Which Mac

| Your Mac | How well it fits |
| --- | --- |
| A desktop Mac (Mac mini, iMac, Mac Studio) | The easy case. No lid, no battery. |
| A MacBook with the **lid open** | Works well. This is the recommended way for a MacBook. |
| A MacBook with the **lid closed** | Only with extra steps. A MacBook is built to sleep when the lid closes. See Part 2. |

## What you will have at the end

| Goal | On Windows | On a Mac | Part |
| --- | --- | --- | --- |
| Never sleeps while plugged in | Sleep "Never" | "Prevent automatic sleeping" switched on | 1 |
| Keeps running with the lid closed | Lid close "Do nothing" | Leave the lid open, or use one of two workarounds | 2 |
| Network does not drop | Wi-Fi power tick removed | "Wake for network access", and a cable if you can | 3 |
| No surprise restarts for updates | Active hours | Automatic install of macOS updates switched off | 4 |
| Apps reopen after a restart | "Restart apps" | Login Items and "Reopen windows" | 5 |
| Logs in by itself after a restart | Automatic sign-in | Automatic login (optional, bigger trade-off) | 6 |
| Battery survives being plugged in | Charge limit | Optimized charging | 7 |
| Remote tools are allowed to work | Not needed | Privacy permissions | 8 |
| Proof it works | Lid-closed test | Stay-awake test and restart test | 9 |

**Short on time?** Parts 1, 2 and 3 take about 10 minutes and stop the most common failure.

## Before you start

- [ ] The Mac is plugged in and will stay plugged in.
- [ ] You are logged in with an administrator account.
- [ ] You know your **Mac login password**: the one you type after a restart. Touch ID and your Apple Watch do not count. You need the typed password in Part 6.
- [ ] The Mac sits on a hard, flat surface with air around it.

---

## Part 1: Never sleep while plugged in

### On a MacBook

1. Click the **Apple menu** (top left) and choose **System Settings**.
2. Click **Battery** in the sidebar.
3. Click **Options…** (bottom right of the Battery page).
   You should see: a small list of switches.
4. Turn on **Prevent automatic sleeping on power adapter when the display is off**.
5. Set **Wake for network access** to **Always**, or to **Only on Power Adapter**.
6. Click **Done**.
7. Still on the Battery page, find **Low Power Mode**. Set it to **Never** or **Only on Battery**, so it is not active while plugged in.

**Verify on your version:** if you do not see these names, type `sleep` in the System Settings search box and look for a switch that prevents sleeping while on the power adapter.

### On a desktop Mac

1. Open **System Settings**.
2. Click **Energy** in the sidebar. On some versions it is called **Energy Saver**.
3. Turn on **Prevent automatic sleeping when the display is off**.
4. Turn on **Wake for network access**.
5. Turn on **Start up automatically after a power failure**.
   You should see: all three switches on.

### The screen

The screen may switch itself off. That is fine as long as the Mac itself stays awake. To match the tested setup, where the screen setting was also "Never":

1. In System Settings, click **Lock Screen**.
2. Set **Turn display off on power adapter when inactive** to **Never**.
3. Set **Start Screen Saver when inactive** to **Never**.
4. Turn the screen brightness all the way down with the brightness key when you walk away.

If you prefer the screen to switch off by itself, try it, then run the tests in Part 9. If a browser task or a remote session ever meets a black or locked screen, come back and set these to Never.

## Part 2: The lid (MacBook only)

A MacBook goes to sleep when you close the lid. macOS has no simple switch for "do nothing when the lid closes". These are your choices, from simplest to most involved.

**Choice A: leave the lid open (recommended).**
Keep the MacBook open on a desk with the brightness turned down. Nothing else to set. Everything in Master works this way.

**Choice B: lid closed with an outside screen.**
Apple supports running a MacBook with the lid closed when it is on its charger **and** connected to an outside display, with a keyboard and mouse available to wake it. If you have a monitor on that desk anyway, this works. Some owners use a small "display emulator" plug instead of a real monitor. Whether that suits your model: **verify on your version**.

**Choice C: a system command (advanced, optional).**
macOS has a built-in command that stops all sleep, including on lid close. Use it only if you are comfortable with the Terminal app, and only on a Mac that sits on a hard surface with air around it.

1. Open the **Terminal** app.
2. Type `sudo pmset -a disablesleep 1` and press **Return**.
3. Type your Mac login password when asked. You do this yourself. Never let an AI type it.
4. To check, type `pmset -g` and press **Return**.
   You should see: a line that shows sleep is disabled (**verify on your version**; the wording differs).
5. To undo it at any time: `sudo pmset -a disablesleep 0`.

A system update may reset this. If you use Choice C, add it to your monthly check and run Test 1 with the lid closed afterwards.

**The same warning as on Windows:** a MacBook that cannot sleep keeps running in a bag. Never carry it while this is set. Undo Choice C first.

## Part 3: Keep the network up

A Mac has no "let the computer turn off this device" tick for Wi-Fi, so there is nothing to untick. Do these instead:

1. Make sure **Wake for network access** is on (you set it in Part 1).
2. If the router is close enough, use a **network cable**. It is steadier than Wi-Fi.
3. In System Settings, click **Wi-Fi**.
4. Click **Details…** next to your home network.
5. Make sure **Automatically join this network** is on and **Low Data Mode** is off (**verify on your version**).
   You should see: the Mac rejoins your Wi-Fi by itself after a restart.

## Part 4: No surprise restarts for updates

Windows has "active hours". On a Mac you get the same result by installing system updates yourself, at a time you choose.

1. In System Settings, click **General**, then **Software Update**.
2. Click the small **(i)** button next to **Automatic Updates**.
   You should see: a list of switches.
3. Turn **Install macOS updates** to **Off**.
4. Leave **Download new updates when available** **On**.
5. Leave the switch for **security responses and system files** **On**. These are small safety fixes.
6. Click **Done**.

**Verify on your version:** the switches have slightly different names on different versions. The goal is: the Mac may download updates, but it does not install a full macOS update and restart without you.

Then put a reminder in your own calendar: **once a week, at a quiet time, check Software Update and install what is waiting.** Pick a time when no task with `runs_in: browser` is scheduled (see [tasks/README.md](../../tasks/README.md)). Do not skip this for months. Updates fix security problems, and this computer is online all day.

## Part 5: Apps reopen after a restart

1. In System Settings, click **General**, then **Login Items**. On newer versions it is called **Login Items & Extensions**.
2. Under **Open at Login**, click **+**.
3. Choose **Google Chrome** from Applications and click **Open**.
4. Click **+** again and add **Claude** (the Builder's desktop app).
   You should see: both apps in the "Open at Login" list.
5. In System Settings, click **Desktop & Dock**.
6. Find **Close windows when quitting an application** and turn it **Off**, so apps reopen their windows.
7. When you restart the Mac yourself, leave the tick on **Reopen windows when logging back in** in the restart box.

Chrome's own setting for bringing its tabs back is in [chrome-hq.md](chrome-hq.md), Part 4.

## Part 6: Automatic login after a restart (optional)

Read this box before you decide. On a Mac the trade-off is bigger than on Windows.

> **The trade-off, plainly.**
> Automatic login means the Mac opens your desktop after a restart without asking for a password, so Chrome and the Builder's app start again while you are away.
>
> On a Mac, automatic login **only works when FileVault is switched off**. FileVault is the disk encryption that protects everything on the Mac if it is stolen. So this choice has two costs:
>
> 1. Anyone who can touch the Mac gets your desktop and everything signed in there.
> 2. With FileVault off, someone who takes the Mac can read the disk.
>
> - Consider it **only for a Mac that stays at home**, in a place you trust.
> - **Never** on a MacBook you carry around.
> - Before the Mac leaves the house, turn automatic login off and FileVault back on.
> - If it is lost or stolen: from another device, change your Apple, Google and social account passwords and use each account's "sign out of all devices" option.
> - If you also set up remote access, the remote-access password becomes the only lock between the internet and this desktop. Make it long, use it nowhere else, and switch on its second step ([remote-access.md](remote-access.md), Part 4).

### The two paths

**Path 1: keep FileVault on, no automatic login (the careful choice).**
After a restart, somebody must type the password **at the Mac's own keyboard**. On most versions, remote-access tools cannot reach a Mac that is waiting at that first password screen (**verify on your version**). Macs restart rarely once Part 4 is done, so for many owners this is fine: you restart it yourself, when you are there.

**Path 2: FileVault off, automatic login on (comes back alone).**

1. In System Settings, click **Privacy & Security**.
2. Scroll to **FileVault**.
3. If it says FileVault is on, click **Turn Off…** and confirm with your password. Turning it off can take a while. The Mac stays usable.
4. In System Settings, click **Users & Groups**.
5. Find **Automatically log in as** and choose your own user.
   If the choice is greyed out, FileVault is still on or still switching off.
6. Type your **Mac login password** when asked.
   **The typed password, not Touch ID.** This is the Mac version of the Windows "password, not PIN" mistake.
7. Restart the Mac from the Apple menu and do not touch it.
   You should see: it goes straight to your desktop.

**Redo step 5 whenever you change your Mac login password.**

## Part 7: Look after the battery (MacBook only)

1. In System Settings, click **Battery**.
2. Click the **(i)** next to **Battery Health**.
3. Turn **Optimized Battery Charging** **On**.
4. If your version shows a **charge limit** choice, pick the lowest value it offers (**verify on your version**).

macOS also holds the charge below 100% by itself when it notices the Mac is always plugged in. You do not need a 60% cap for Master to work.

**Safety:** once a month, look at the MacBook. If the case bulges, the trackpad lifts or it rocks on a flat table, the battery may be swelling. Shut it down, unplug it and have it serviced.

## Part 8: Let the remote tools work

macOS asks your permission before an app may show or control the screen. You will meet these questions when you set up [remote-access.md](remote-access.md), and possibly from the AI apps.

1. When an app asks for **Accessibility** or **Screen Recording** permission, read which app is asking.
2. If it is an app from this setup (the remote-access app, the Builder's desktop app), open **System Settings > Privacy & Security**, find that permission and switch the app on. On newer versions the screen permission is called **Screen & System Audio Recording** (**verify on your version**).
3. Type your password yourself when asked.

Two things to know:

- Only you approve these. An AI never approves a permission for itself or for another app.
- Some macOS versions ask again every few weeks whether a screen-sharing app may keep seeing the screen (**verify on your version**). If remote access suddenly shows a black screen, that question is probably waiting on the Mac's own display.

## Part 9: Test it

### Test 1: stays awake and online

1. Check the charger is in.
2. Open Chrome and play a **live internet radio station** at low volume. A live station stops within seconds if the internet drops, which makes it a good test.
3. Leave the Mac alone for **30 minutes**. Lid open for Choice A. Lid closed only if you set up Choice B or C.
   You should hear: the radio still playing when you come back.

### Test 2: overnight

1. Leave the radio playing very quietly for the night.
2. In the morning it is still playing, and the page shows no error.

### Test 3: comes back after a restart

Do this after you have finished [chrome-hq.md](chrome-hq.md).

1. Choose **Apple menu > Restart…**, leave the "Reopen windows" tick on, and click **Restart**.
2. Path 1: type your password at the keyboard. Path 2: do not touch anything.
   You should see, within a few minutes: your desktop, each Chrome profile window with its tabs, and the Builder's desktop app.

### Test 4: reach it from your phone

Do this after [remote-access.md](remote-access.md): switch your phone to mobile data and connect. You see the desktop.

**Do not use the Sync Doc as proof.** The hourly entries there come from tasks that run in the cloud. They keep appearing even when this Mac is off.

## Troubleshooting

| What you see | Most likely cause | Fix |
| --- | --- | --- |
| The Mac goes offline after a while | It is sleeping, or a MacBook lid was closed | Part 1. For a MacBook, keep the lid open or set up Part 2. Keep it plugged in. |
| "Automatically log in as" is greyed out | FileVault is on | Part 6: choose Path 1, or turn FileVault off for Path 2. |
| After a restart it waits at the password screen and remote access cannot reach it | FileVault is on, so the Mac waits for a typed password before anything else starts | Type the password at the keyboard. Restart only when you are there. |
| The Mac restarted by itself and installed an update | Automatic install of macOS updates is on | Part 4. |
| After a restart, Chrome or the Builder's app did not come back | Not in Login Items, or "Reopen windows" was unticked | Part 5 here, and Part 5 of [chrome-hq.md](chrome-hq.md). |

Anything else: see [docs/05-gotchas.md](../05-gotchas.md), section "The always-on computer".

## What the AIs do and do not do here

- The Builder and the Manager **never** change these settings, type your password, approve a macOS permission or run a `sudo` command (house rules 3 and 4 in [RULES.md](../../RULES.md)).
- They never turn automatic login or FileVault on or off, and never ask you to. Part 6 is your decision.
- If a browser task finds the computer unreachable, it does the rest of its work, says so in the Sync Doc, and tags you with `@ceo`. It does not try to "fix" the computer.

Next: [chrome-hq.md](chrome-hq.md).
