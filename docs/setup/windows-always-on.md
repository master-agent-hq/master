# Keep a Windows computer on, day and night

**Time:** 30 to 45 minutes. **Who does it:** you, the CEO. **Written for:** Windows 11.

This guide makes a Windows laptop (or desktop) stay awake and online with the lid closed, and come back by itself after a restart. It is the exact setup the original system ran on.

Windows moves its menus between versions. Where a path may differ on your computer, the step says **verify on your version**. The search box at the top of Settings finds every setting by name.

## What you will have at the end

| Goal | Setting | Part |
| --- | --- | --- |
| Never sleeps while plugged in | Screen and sleep set to "Never" | 1 |
| Keeps running with the lid closed | Lid close set to "Do nothing" | 2 |
| Wi-Fi does not switch itself off | Wi-Fi adapter power tick removed | 3 |
| Does not restart for updates in the middle of the day | Active hours | 4 |
| Apps reopen after a restart | "Restart apps" switched on | 5 |
| Signs in by itself after a restart | Automatic sign-in (optional, read the warning) | 6 |
| Battery survives being plugged in all year | Charge limit | 7 |
| You have proof it works | Lid-closed test and restart test | 8 |

**Short on time?** Parts 1, 2 and 3 take about 10 minutes and stop the most common failure. Do those now and the rest this week.

## Before you start

- [ ] The charger is plugged in and will stay plugged in.
- [ ] You are signed in to Windows with an administrator account.
- [ ] You know your **Microsoft account password**: the one you would type at account.microsoft.com. Your PIN is not this password. Test it now by signing in on the Microsoft website from your phone. You need it in Part 6.
- [ ] The computer sits on a hard, flat surface with air around it.

---

## Part 1: Never sleep while plugged in

1. Press the **Windows key + I**.
   You should see: the Settings window.
2. Click **System**, then **Power & battery**.
   You should see: a page with a battery picture and power settings.
3. Click **Screen, sleep, & hibernate timeouts**. On older versions it is called **Screen and sleep**.
   You should see: a list of lines, some for "on battery" and some for "plugged in". The exact wording differs a little between versions.
4. Find the **plugged in** line about turning the **screen** off. Set it to **Never**.
5. Find the **plugged in** line about putting the device to **sleep**. Set it to **Never**.
6. If you see a **plugged in** line about **hibernate**, set it to **Never** too.
   You should see: every "plugged in" line says Never.
7. Leave the "On battery" lines as they are. This computer stays plugged in.

Good to know:

- Windows may show "Energy recommendations" asking you to shorten these times. Ignore them on this computer.
- The screen setting is part of the tested setup. With the lid closed the screen is dark anyway.
- If the power at your place flickers often, the "On battery" sleep time matters too: during a power cut the laptop is on battery and will go to sleep after that time. You may raise it. The price is that a laptop whose charger has fallen out then runs until the battery is empty. That choice is yours; the tested setup left the battery lines alone and kept the charger in.

## Part 2: Closing the lid does nothing

Skip this part on a desktop computer.

1. Press the **Windows key** and type `lid`.
   You should see: a search result called **Change what closing the lid does**.
2. Click it.
   You should see: a Control Panel page with a small table. The row **When I close the lid** has two columns: **On battery** and **Plugged in**.
3. In the **Plugged in** column, choose **Do nothing**.
4. In the **On battery** column, choose **Do nothing** as well.
5. Click **Save changes**.
   You should see: the page closes or goes back. Open it again to check both columns say "Do nothing".

On newer versions of Windows 11 the same two choices also appear in **Settings > System > Power & battery > Lid, power & sleep button controls**. Either place works (**verify on your version**).

**Why both columns.** If the charger gets bumped out or the power flickers for a minute, the laptop is "on battery" for that moment. With the old setting it would go to sleep right then and stay asleep until someone opens it. This was the lesson from the original setup: the laptop went offline with the lid closed until both columns were changed.

**One warning that comes with it.** A laptop set this way keeps running in a bag. Never put it in a bag or a drawer while it is switched on. It can overheat. This computer lives on a desk.

## Part 3: Stop Windows from switching the Wi-Fi off

1. Right-click the **Start** button.
   You should see: a menu with "Device Manager" in it.
2. Click **Device Manager**.
3. Click the small arrow next to **Network adapters**.
   You should see: a short list of devices.
4. Find the Wi-Fi one. Its name contains "Wi-Fi", "Wireless", "WLAN" or "802.11".
5. Double-click it.
   You should see: a Properties window with several tabs.
6. Click the **Power Management** tab.
7. Remove the tick from **Allow the computer to turn off this device to save power**.
8. Click **OK**.
   You should see: the window closes. Open it again to check the tick is gone.

Good to know:

- **No "Power Management" tab?** Some newer laptops manage this by themselves and do not show the tab. Skip this part and rely on Parts 1 and 2.
- **Using a network cable?** A cable is steadier than Wi-Fi. If the router is close enough, use one, and do steps 4 to 8 for the adapter with "Ethernet" in its name.
- A big Windows update or a driver update can put this tick back. It is on the monthly check in [README.md](README.md).

## Part 4: Active hours, so updates do not restart it mid-day

Windows restarts itself to finish updates. Active hours tell it when not to.

1. Open **Settings** (Windows key + I).
2. Click **Windows Update**, then **Advanced options**.
3. Click **Active hours**.
4. Change "Adjust active hours" to **Manually**.
   You should see: a start time and an end time.
5. Set the start and end so they cover the hours when your browser tasks run and when you post. The longest stretch Windows allows is 18 hours. Example: start 6:00 AM, end 12:00 AM.
   You should see: your two times saved on the page.
6. On the same Advanced options page, make sure **Get me up to date** is **Off**. When it is on, Windows may restart during active hours.
7. Turn **Notify me when a restart is required to finish updating** to **On**.

**Choosing the times.** Windows will use the hours you leave out (in the example, midnight to 6 AM) for restarts. Look at your task times in [tasks/README.md](../../tasks/README.md) and leave out the hours when no task with `runs_in: browser` is scheduled.

## Part 5: Apps reopen after a restart

1. Open **Settings**.
2. Click **Accounts**, then **Sign-in options**.
3. Scroll down to **Additional settings**.
4. Turn **Automatically save my restartable apps and restart them when I sign back in** to **On**.
5. Turn **Use my sign-in info to automatically finish setting up after an update** to **On**.
   You should see: both switches On.

Chrome and the Builder's desktop app also need to be in the list of startup apps. That step is in [chrome-hq.md](chrome-hq.md), Part 5.

## Part 6: Automatic sign-in after a restart (optional)

Read this box before you decide.

> **The trade-off, plainly.**
> Automatic sign-in means Windows opens your desktop after a restart without asking for a password. Chrome and the Builder's app then start again by themselves, even if you are away.
>
> It also means **anyone who can touch this computer gets your desktop**, and with it everything that is signed in there: your social accounts, your email, your documents, both AI apps. Windows keeps the password stored on the computer to do this.
>
> - Do this **only on a computer that stays at home**, in a place you trust.
> - **Never** do it on a laptop you carry around.
> - If the computer ever leaves the house (repair shop, a trip, a sale), turn automatic sign-in off first.
> - If the computer is ever lost or stolen: from another device, change your Microsoft and Google passwords, and use each social account's "sign out of all devices" option.
> - If you also set up remote access, the remote-access password becomes the only lock between the internet and this desktop. Make it long, use it nowhere else, and switch on its second step ([remote-access.md](remote-access.md), Part 4).
>
> **If you would rather not:** skip this part. After a restart, browser tasks wait until you sign in to Windows yourself, in person or from your phone with [remote-access.md](remote-access.md). You lose a little uptime and keep the lock on the door. That is a sound choice too.

### Step A: Let Windows show the option

On many Windows 11 computers the option is hidden until you change one switch.

1. Open **Settings > Accounts > Sign-in options**.
2. Under **Additional settings**, find **For improved security, only allow Windows Hello sign-in for Microsoft accounts on this device**.
3. Turn it **Off**. If you do not see this switch, go on to Step B.
   You should see: the switch Off. Your PIN still exists and still works.
4. Close the Settings window.

### Step B: Turn automatic sign-in on

1. Press the **Windows key + R**.
   You should see: a small "Run" box.
2. Type `netplwiz` and press **Enter**.
   You should see: a window called **User Accounts** with a list of users.
3. Click your own account in the list.
4. Remove the tick from **Users must enter a user name and password to use this computer**.
   If there is no such tick box, go back to Step A, then close and reopen this window.
5. Click **Apply**.
   You should see: a box called **Automatically sign in** asking for a user name and a password.
6. Check the **User name**. For a Microsoft account it should be your full email address. Type it in if it shows something shorter.
7. In **Password** and **Confirm Password**, type your **Microsoft account password**.
   **Not the PIN.** This is the most common mistake. The PIN is a short code that only works on this one computer. The box needs the real account password you tested in "Before you start".
8. Click **OK**, then **OK** again.

Windows does not check the password when you type it here. A typing mistake only shows at the next restart. So test it now.

### Step C: Test it

1. Save anything open.
2. Click **Start > Power > Restart**.
3. Do not touch the computer.
   You should see: Windows starts and goes straight to your desktop without asking for anything.

If it stops and says "The user name or password is incorrect", or shows your account twice: sign in the normal way, open `netplwiz` again, put the tick back, click Apply, remove the tick again, click Apply, and type the email and the account password again with care.

### Keep your PIN

Do not remove your PIN. You still use it when you lock the screen yourself (Windows key + L) and when Windows asks you to confirm a setting. Automatic sign-in only covers the moment after a restart.

**Redo Step B whenever you change your Microsoft account password.** The stored copy does not update by itself.

## Part 7: Look after the battery

A laptop that is plugged in all year at 100% wears its battery out faster. Many makers include a setting that stops charging at about 60%. If yours has one, use it.

1. Press the **Windows key** and type the name of your laptop's maker (for example Lenovo, ASUS, Dell, HP, Acer, MSI, Samsung).
   You should see: the maker's own app, if one is installed.
2. Open it and look for a battery setting with a name like "Conservation mode", "Battery health charging", "Battery care", "Protect battery" or "Charge limit". The name differs from maker to maker (**verify on your version**).
3. Choose the option that stops charging at about **60%**. If the lowest choice is 80%, take 80%.
   You should see: the battery icon stays at or below that level even though the charger is in.

If your laptop has no such setting, leave it. Nothing in Master depends on it.

**Safety:** once a month, look at the laptop. If the case bulges, the trackpad lifts or the laptop rocks on a flat table, the battery may be swelling. Switch it off, unplug it and have it serviced. Do not keep using it.

## Part 8: Test it with the lid closed

### Test 1: stays awake and online

1. Check the charger is in.
2. Open Chrome and play a **live internet radio station** at low volume.
   A live station is the right test: it stops within seconds if the internet drops. A normal video can keep playing from memory.
3. Close the lid.
   You should hear: the radio keeps playing. It may sound muffled.
4. Leave it for **30 minutes**.
   You should hear: the radio still playing when you come back.
5. Open the lid.
   You should see: your desktop exactly as you left it.

If the sound stopped, use the troubleshooting table below.

### Test 2: overnight

1. Leave the radio playing very quietly and close the lid for the night.
2. In the morning, open the lid.
   You should see and hear: the station still playing, and no error on the page.

### Test 3: comes back after a restart

Do this after you have finished [chrome-hq.md](chrome-hq.md).

1. Click **Start > Power > Restart** and do not touch anything.
   You should see, within a few minutes: your desktop, each Chrome profile window with its tabs, and the Builder's desktop app.

### Test 4: reach it from your phone

Do this after [remote-access.md](remote-access.md): close the lid, leave the house or switch your phone to mobile data, and connect. You see the desktop.

**Do not use the Sync Doc as proof.** The hourly entries there come from tasks that run in the cloud. They keep appearing even when this computer is off.

## Troubleshooting

| What you see | Most likely cause | Fix |
| --- | --- | --- |
| The laptop goes offline some time after the lid is closed | One of three settings is missing, or the charger slipped out | Check Part 1 (sleep "Never"), Part 2 (**both** lid columns "Do nothing") and Part 3 (Wi-Fi tick off). Keep it plugged in. |
| After a restart it waits at the sign-in screen, or says the password is incorrect | The PIN was typed into `netplwiz` instead of the Microsoft account password, or the password was changed since | Redo Part 6, Step B, with the account password. |
| The tick box is missing in `netplwiz` | The "only allow Windows Hello sign-in" switch is on | Part 6, Step A. Then close and reopen `netplwiz`. |
| The computer restarted in the middle of the day | Active hours are not set, or "Get me up to date" is on | Part 4. |
| After a restart, Chrome or the Builder's app did not come back | "Restart apps" is off, or the app is not a startup app | Part 5 here, and Part 5 of [chrome-hq.md](chrome-hq.md). |

Anything else: see [docs/05-gotchas.md](../05-gotchas.md), section "The always-on computer".

## What the AIs do and do not do here

- The Builder and the Manager **never** change these settings, type your password or PIN, or approve a Windows security prompt (house rules 3 and 4 in [RULES.md](../../RULES.md)).
- They never turn automatic sign-in on or off, and never ask you to turn it on. Part 6 is your decision.
- If a browser task finds the computer unreachable, it does the rest of its work, says so in the Sync Doc, and tags you with `@ceo`. It does not try to "fix" the computer.

Next: [chrome-hq.md](chrome-hq.md).
