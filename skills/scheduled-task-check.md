---
name: "scheduled-task-check"
used_by: "the Builder in the evening check-in; task 09"
---

# Scheduled task check

Find a task that has quietly gone missing before you notice a missing post.

## When to use

- Once a week, and after any folder, chat or task was deleted or moved.

House rules that apply: 8 (say plainly what failed).

## Steps

### Inventory the standing jobs

- List the standing scheduled jobs the CEO expects to run, with each job name, its cadence and what a missed run costs.
- Pull the live schedule with the list of scheduled tasks and compare it name by name against that inventory.
- Treat a job that is absent from the list of scheduled tasks as lost, even when no run has reported a failure.

### Check run recency, not just presence

- Compare each present job last run time against its expected cadence and flag any job that has gone silent past one full cycle.
- Check the task's run history when a job is present but has produced no recent report, and name the last actual run date in your report.
- Report silence as a gap to investigate, never as a job that ran fine.

### Verify a rebuild before calling it restored

- Rebuild a lost job from its last known spec, preserving its cadence, caps, exclusions and fallback rules.
- Run the list of scheduled tasks again after the rebuild and confirm the job appears with the expected cadence and a future next run time.
- State the verified next run time to the CEO, and only then call the job restored.

### Recheck after deletions and folder changes

- Recheck the full inventory after any goal folder, workspace folder or job definition is deleted or moved, because a job tied to a deleted folder can disappear with it.
- Recheck the inventory at the start of a daily operations review, so a loss is found by you before the CEO finds a missing post, pack or engagement run.
- Name every missing or silent job you find in the same report, with what was missed while it was gone and what catch up is still owed.

### Better ways

- Keep the standing job inventory in the job owning document or daily recap, so the comparison list stays current as jobs are added or retired.
- Bundle the catch up for everything a lost job missed into one session while the CEO is awake, instead of scattering approval requests across the gap.

### Last step

- Write one entry in the brand's Sync Doc: what was checked, what was found, what is still open. End it with what was spent.

## Checks

- [ ] Every task you expect is in the live list, with a next run time.
- [ ] Every task ran inside its last cycle, or is named as silent.

## Never

- Never report silence as a run that went fine.
- Never call a task restored before its next run time is confirmed.

## Cost

$0.
