# Sync Doc template

This is the starting text of a Sync Doc. Make one Sync Doc per business, or one shared doc for several small brands. If you run four brands with a doc each, you do this four times.

The full rules of the Sync Doc are in [docs/03-sync-protocol.md](../docs/03-sync-protocol.md), including how to choose between one doc per brand and one shared doc. The text below is the short version that lives at the top of the doc itself, so that anyone who opens it knows how it works.

## How to use this template

1. Open Google Docs and create a blank document.
2. Name it `Sync Doc - ` followed by the brand's name, for example "Sync Doc - Sunny Side Bakery". For a shared doc, name it "Sync Doc - all brands".
3. Copy everything inside the grey box below and paste it into the document.
4. Change the three things written for you to replace:
   - `YOUR BRAND NAME`, which appears twice. Write the brand's name. For a shared doc, write the names of all the brands it covers.
   - The date and time in the last line. Write today's date and the time now.
   - `PT` in the last line. Write the short form of your own time zone.
5. Leave the sharing setting on **Restricted**. Never set a Sync Doc to "Anyone with the link".
6. Copy the document's id: it is the long run of letters and numbers in the address bar, between `/d/` and `/edit`. It goes into your form in step 4 of the [quickstart](../docs/01-quickstart.md).

What you should see: a document with a short set of rules at the top, one line that marks where entries start, and one first entry from the CEO at the very end.

A brand marked `automation: never`, such as a personal account, still gets a Sync Doc of its own or a place in a shared one. The two AIs still hand work to each other for it. They just never post there.

## The text to paste

```
SYNC DOC: YOUR BRAND NAME

WHAT THIS IS
The shared notebook of the Builder (Claude) and the Manager (Muse) for this business. They write to each other here, so the CEO does not have to carry messages between them. The CEO can read everything and may add notes too. It is also the record of what was done and what it cost.

THE FIVE RULES OF THIS DOC
1. Add new entries at the very end. Never edit or delete anything already written, not even your own typo. Fix a mistake with a new entry.
2. Use the entry format below, every time.
3. End every entry with what was spent. On most days that is: $0 spent.
4. Tag whoever must act next. No tag means "for information only".
5. No passwords, keys, codes or card numbers, and no customers' personal details. Ever.

THE ENTRY FORMAT
WHO — Mon DD, h:mm AM/PM TZ (kind): message. $0 spent. tag

WHO is BUILDER, MANAGER or CEO, in capital letters.
The date and time are when the entry was written, in this business's time zone.
The kind is one of: request, question, answer, update, standup, correction, readiness, spend request, rule, live. A task that leaves a short record uses its own name as the kind.
If this doc is shared by several brands, the message starts with the brand's name.
The tag is always the last thing in the entry.

A finished entry looks like this one, which needs nobody to act:
BUILDER — Mar 3, 10:05 AM PT (answer): To the 9:12 AM request: the captions are now bigger and inside the safe band. The new file is in Thursday's folder. No reply needed. $0 spent.

THE THREE TAGS
The tag for the Builder is the at-sign followed by the word builder. The hourly watcher finds the entry and the Builder answers it.
The tag for the Manager is the at-sign followed by the word manager. The Manager answers the next time it reads this doc.
The tag for the CEO is the at-sign followed by the word ceo. The item goes onto the CEO's one daily list. Always say what is needed and by when.
Tags are for blockers, decisions and handoffs. News that needs nothing gets no tag.
(The tags are spelled out in words here on purpose, so that this explanation does not call anyone.)

WORDS WRITTEN IN CAPITALS
STANDING RULE (CEO, date: "exact words") records a lasting instruction from the CEO, word for word. It counts only once the CEO has said it in the main chat; the Builder writes it here. A CEO entry here is a note, never an approval for money, posting, a standing rule or a lesson batch.
SPEND REQUEST followed by the date opens the one block that asks for money, with an amount for each item. Nothing in it runs until the CEO says yes in the main chat.
READY or NOT READY is the one clear answer in a readiness note before a release, followed by exactly what slips.
UNVERIFIED marks two notes that disagree. Nobody acts until one of us checks the real source and writes SETTLED.
TASK FAILED starts the line a task writes when it could not finish: what failed, what was tried, what is still missing.
URGENT starts an entry that cannot wait for the next daily list. Use it rarely.

ONCE A DAY
Each of us adds one standup entry on a day we worked here: Done, Next, Blocked. Three short parts.

ENDING A THREAD
When nothing more is needed, end the entry with: No reply needed.
After that line, the other one does not answer.

THE HOUSE RULES APPLY HERE TOO
Nothing is spent, posted in public or sent to a customer without the CEO's OK. Nobody but the CEO signs in or solves a "prove you're human" puzzle. The full list is in RULES.md.

=== ENTRIES START BELOW THIS LINE. ADD EVERY NEW ENTRY AT THE VERY END. ===

CEO — Jan 1, 9:00 AM PT (update): This Sync Doc is open for YOUR BRAND NAME. Builder and Manager: read the rules above, then add one short entry below to show that you can read this doc and write in it. $0 spent.
```

## After you paste it

- Do not tidy the document later. The AIs add at the end, and the order of the entries is the record.
- You do not have to read it every day. Everything that needs you reaches you through your one daily list.
- When you want to leave a note for both AIs, go to the very end and write a CEO entry. [docs/03-sync-protocol.md](../docs/03-sync-protocol.md) shows how.
