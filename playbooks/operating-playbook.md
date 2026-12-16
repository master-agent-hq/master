# Operating Playbook — Running Business Social Accounts with an AI Agent

Hard-won platform quirks, QC rules, and posting mechanics, written as general guidance. Every item here was learned by something going wrong first. Adapt the specifics to your accounts; keep the discipline.

---

## 1. "PROVE YOU'RE HUMAN" CHECKS

- **A person solves these. Always.** At a puzzle, a code box or a sign-in page, the AI stops, closes its own tab, and tells the CEO (house rule 3). It never tries to solve one, and never looks for a way around it.
- **Plan for it.** Put "sign in" and "solve the check" on the CEO's one daily list, so the day's posts do not wait on a surprise.
- **After a check, go read-only** in that window for the rest of the run.

## 2. ACTIONS THAT DON'T STICK

Sometimes a comment, a follow or a post looks done and is gone a minute later. The platform declined it.

- **Verify on a fresh reload.** An action that is not there after a reload did not happen, whatever the screen said.
- **Stop after two in a row.** Do not repeat the action, change windows or try to look different. Tell the CEO.
- **Comments and replies belong to a person.** The AIs prepare the words, the CEO posts them from their own phone.
- **The real fix is time and good content**, not volume.

## 3. TIKTOK STUDIO MECHANICS

- **Scheduled posts cannot be edited.** The Edit icon is disabled for scheduled posts. Fixing one means *replace*, with the CEO's yes: keep the file, cover, caption, time and labels at hand, delete the old copy, confirm it is gone from the content list, **then** upload the replacement and check it. Never upload a replacement while the old post is still scheduled: that creates a duplicate.
- **The cover picker is very wide.** Studio web's Edit-cover dialog is ~1360px wide; in a narrow browser window the filmstrip, preview, and buttons sit off-screen and unreachable. Widen/maximize the window first — do not conclude covers can't be set from the browser.
- **Cover workaround for narrow windows:** Edit cover has an upload-image option. Upload an extracted end-card/cover PNG directly; if the editor's Save button sits off-screen, pressing Enter on the Save element activates it.
- **Web delete can fail repeatedly** ("Post couldn't be deleted. Try again later.") — possibly a rate limit or transient fault. If web delete fails several times in a row, have the CEO delete from the app rather than hammering the web delete.
- **Sign-in is per browser window, not per account.** One window can hit a sign-in wall while another window for the same account stays signed in. A sign-out report from one run does NOT mean the account is signed out everywhere — verify in a known-good window before reporting the account as signed out.

## 4. VIDEO QC CHECKPOINTS

- **Frame 1 is the product/result in motion.** Every video must open on the product, result, or subject already moving — the first frame is NEVER the intro/brand card. The brand card goes at the END; a small corner logo stays on throughout. A video that opens on an intro card fails QC. (See also the pre-build gate in `viral-ready-playbook.md`.)
- **Covers are designed, not grabbed.** A cover is a proper designed thumbnail that reads well at profile-grid size — never a raw frame grab. Per-slot cover standards (e.g. category title cards for some slots, the product image for others) are set by the CEO and are non-negotiable once set: when a tool limitation blocks the standard cover workflow, use a saved workaround (like the upload-image route above) or escalate — never ship a fallback cover that breaks the grid standard.
- **Check the rendered file, not the maker's claim:** measure the audio (reject silence/dead tracks), scan frames and on-screen text against the approved script, reject ghosted/doubled text and any superseded claim, price, or policy line, and confirm words/logos stay inside the safe area.

## 5. SHARED-DOCUMENT HYGIENE

- **Re-publishing can duplicate.** Updating a shared document by uploading a replacement file can silently create a NEW file instead of updating in place. After every re-publish, list the folder, check for duplicates, and move extras to trash (reversible) — keep one canonical file and record its ID in the generator/header.
- **Append, don't overwrite,** when two agents share a running status doc; each entry is signed and dated so the other agent can tell what's new.

## 6. RULES FOR PAID GENERATION WORK (ANY AGENT)

1. **One try, no duplicate-charge retries** — never pay twice for the same generation. Failed generations that aren't charged are fine to redo; charged ones are not.
2. **Pause when an account is empty** — hence balance watches. Report a low balance as a blocker, not a surprise.
3. **Cheapest model and shortest length for tests,** and always report exactly what was spent. Lead reports with the spend line.
4. **Check current state before acting** (admin, balances, prior work) so agents don't overwrite each other's work.
5. **Propose changes; never push live** without the CEO's approval path. Improvements go as files/briefs the CEO (or the Builder agent under the CEO's rules) publishes.
6. **Never touch secrets or customer data.** Keys stay in the vault; the agent never sees raw values. Never contact customers, charge cards, or change prices/fees.
7. **When unsure, ask the CEO first.**

## 7. KEEPING THIS FILE ALIVE

Add an entry whenever you work something out worth keeping: a convention you've settled on, a tool or site quirk, a workflow that worked, or a mistake not to repeat. A short, accurate file beats a long, stale one — and when a newer note supersedes an older one, say so in the newer note and keep both, so the correction itself is on record.
