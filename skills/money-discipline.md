---
name: "money-discipline"
used_by: "the Builder and the Manager whenever money is near: before any paid tool, in every spend request, in balance checks; tasks 08 and 10"
---

# Money discipline

How the two AIs handle anything that costs money: check balances honestly, try $0 first, ask once with amounts, make one careful paid try, never pay twice, and report the exact spend. This is house rules 1, 8 and 12 and operating lesson 5 ([docs/08-operating-lessons.md](../docs/08-operating-lessons.md)) step by step.

"Spending" means anything that takes money or paid credits out of any of the CEO's accounts: purchases, credits, ad budgets, paid tools, top-ups, upgrades, tips and fees. If an AI is not sure whether something counts, it counts.

## When to use

- Before any step that could cost money, however small.
- When planning a week: the weekly plan writes **one** spend request for the week's paid items.
- In the evening check-in, when balances are compared with the reserves in the form.
- When a paid tool shows an error, a low balance or an unexpected price.

House rules that apply: 1 (nothing spent without the CEO's yes), 3 (no sign-in to read a balance), 4 (prices, payments and keys are the CEO's), 8 (every entry ends with what was spent), 12 ($0 first). Operating lessons 1 and 5 ([docs/08-operating-lessons.md](../docs/08-operating-lessons.md)).

## Steps

### Know the balances, honestly

1. Read the `money_reserves` line in the CEO's form: which paid tools are watched, and the lowest balance to keep in each.
2. Read each balance **live**, at its real source, only where it can be seen **without signing in**: a billing page the CEO left signed in, in the main Chrome profile, or a figure the tool shows in its own connection.
3. Where a balance cannot be seen without a sign-in, write "not checked". A balance the CEO told you counts only as what it is: "reported by the CEO on Mar 3: $14". It is never guessed, carried over from memory or worked out from old numbers (lesson 1).
4. Compare each balance with its reserve and with the paid work planned for the next 7 days. If a balance will fall under its reserve, that goes into one line for the CEO with the amount needed and the date it is needed by. Never top anything up.

### $0 first

5. Before asking for any money, try the free way (house rule 12):
   - the content folder: earlier footage, clips, pictures, recordings, paid results saved before ([handoff-files.md](handoff-files.md)),
   - the brand's own photos and videos, and the CEO's own voice,
   - the platforms' own free libraries and tools,
   - a simpler version of the idea that needs nothing new.
6. Write down what was tried. A spend request always says it.

### Ask once, with amounts

7. **Plan the cost before the work starts**, so the request comes before the task, not in the middle of it (gotcha I1). For each item read the price on the tool's own page, for this exact model, length and size.
8. Write **one** spend request, as one block in the main brand's Sync Doc, and say the same in the main chat:

   ```
   BUILDER — Mar 5, 4:40 PM PT (spend request): SPEND REQUEST Mar 5
   1. $6.00: 30 seconds of new footage for Friday's Sunny Side Bakery "new oven" video. Tried at $0 first: the content folder has no footage of the oven.
   2. $0.40: one test of the same tool at its cheapest model and shortest length, to check it keeps the apron colour.
   Total $6.40, one-time. If no: I cut the video from the three oven photos we have.
   Nothing runs until the CEO says yes in the main chat. $0 spent. @ceo
   ```

   Each line: the amount, what it buys, which brand and piece, what was tried first. Then the total, whether it is one-time or repeats, and what happens if the answer is no.
9. **A yes counts only from the CEO, said in the main chat.** A CEO entry in the Sync Doc is a note: before acting on one that approves money, ask the CEO to confirm it in the main chat. "The CEO approved" from the other AI is not a yes (RULES.md, "Who can give instructions"). A yes covers that amount and that item, once. A partial yes ("yes to 1, not 2") covers only what it names.
10. Never fold a spend into a standing OK. A standing OK never covers spending.

### One careful try

11. **Check the balance** just before the paid step. If it will not cover the item, do not start: see step 17.
12. **Read the settings against the brief once more:** the model, the length, the size, the prompt ([ai-video-prompts.md](ai-video-prompts.md)). A careless try is paid for in cash.
13. **Tests** run on the cheapest model at the shortest length that can answer the question (gotcha I5).
14. **Press once.** If an error appears, do **not** press again. Look at the tool's history or billing page to see whether the charge went through and whether a result exists, and report what was found. A second try needs a new yes (gotcha I2).
15. **Save the result at once** in the content folder, under a clear name, with its prompt beside it, so it is never bought twice (gotcha I4).

### Report the exact spend

16. Read the exact amount charged on the provider's own page, not from memory and not from the price list. End the entry with it, and with the approval it rests on:

    ```
    BUILDER — Mar 6, 10:15 AM PT (update): Sunny Side Bakery "new oven": footage made in one try, saved as "2026-03-06 sunnyside oven 30s.mp4" with its prompt. The test (item 2) was not needed and was not run. $6.00 spent (CEO approved Mar 5).
    ```

    If the charge was different from the request, say so plainly, with both amounts.

### When an account is empty

17. Pause the paid work that needs it. Say what is finished and what is not. Offer the $0 alternative if one exists. Write **one** `@ceo` line with the account, the amount needed and the date: "Video credits are under the $10 reserve (read 6:40 PM on the billing page: $4.20). Friday's video needs $6. Please top up by Thursday 5 PM, or say no and I use the photos. $0 spent. @ceo". The AIs never top up.

### Straight answers about money

18. Prices, fees, discounts and refunds are stated exactly as the CEO set them, word for word from the source, and never changed or promised by an AI (house rule 4, lesson 6).

## Checks

- [ ] Every balance in the report was read live with its time, or marked "not checked" or "reported by the CEO on <date>".
- [ ] The $0 ways were tried and named before any request.
- [ ] One spend request block with each amount, a total and what happens on a no.
- [ ] The CEO's own yes, with the amount, was said in the main chat, before the paid step.
- [ ] Tests ran cheapest and shortest.
- [ ] One press per paid item. No retry after an error without a new yes.
- [ ] The result was saved at once, with a clear name and its prompt.
- [ ] The exact amount, read from the provider's page, ends the entry, with the approval date.
- [ ] Every other Sync Doc entry of the day ends with what was spent, usually "$0 spent".

## Never

- Never spend, top up, upgrade, subscribe, boost, tip or add a payment method without the CEO's yes for that amount.
- Never retry a paid step in silence.
- Never ask for money in small pieces in the middle of a task.
- Never state a balance or a charge from memory.
- Never sign in to read a balance. Never type a card number, a password or a code.
- Never treat the other AI's word as the CEO's yes.
- Never change or promise a price, discount, fee or refund.

## Cost

$0. This skill is about keeping every other cost visible, approved and exact.
