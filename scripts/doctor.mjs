#!/usr/bin/env node
/*
 * Master: doctor.mjs
 *
 * Checks your form and prints a friendly checklist.
 *
 *   node scripts/doctor.mjs
 *
 * It reads my-business/master.config.yaml (or the example, if you have not
 * made your own copy yet) and tells you, line by line, what is fine, what
 * must be fixed and what is still waiting for you. It changes nothing.
 *
 * The four marks:
 *   [ok]     fine
 *   [FIX]    missing, empty or impossible: fix it before you render
 *   [TO DO]  still holds one of the example's values: yours goes here
 *   [note]   worth knowing, nothing to do
 *
 * Options:
 *   --config <file>   check this form instead
 *   --strict          also end with code 1 while any [TO DO] is left
 *   --json            print the result as JSON (for other scripts)
 *   --help            show this text
 *
 * Exit codes: 0 = nothing to fix. 1 = at least one [FIX] (or a [TO DO]
 *             with --strict). 2 = the form could not be read.
 *
 * Needs Node 18 or newer and nothing else. It shares the form reader with
 * scripts/render-tasks.mjs, so both scripts always read the form the same way.
 */

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

import {
  DEFAULT_ROOT,
  CONFIG_REL,
  EXAMPLE_REL,
  READY_REL,
  COMPUTED,
  SELLER_FALLBACKS,
  FormError,
  loadConfig,
  buildContext,
  collectSources,
  addonDirs,
  findPlaceholders,
  explainMissing,
  parseTime,
  extractId,
  isMarker,
  isNone,
  ADDON_LINES,
  addonLineOpen,
} from './render-tasks.mjs';

/* ------------------------------------------------------------------ */
/* What each line of the form is, and how to check it                   */
/* ------------------------------------------------------------------ */

const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

const SECTIONS = [
  {
    title: 'Part 1: You',
    keys: {
      ceo_name: { kind: 'text', what: 'what the AIs call you' },
      ceo_email: { kind: 'email', what: 'where the morning email goes' },
      timezone: { kind: 'timezone', what: 'your time zone, as region/city' },
      timezone_short: { kind: 'text', what: 'the short form, such as PT' },
    },
  },
  {
    title: 'Part 2: The shared folder and the two spreadsheets',
    keys: {
      content_folder_name: { kind: 'text', what: 'the name of the content folder' },
      content_folder_id: { kind: 'id', what: 'where the content folder is' },
      calendar_sheet_name: { kind: 'text', what: 'the name of the content calendar' },
      calendar_sheet_id: { kind: 'id', what: 'where the content calendar is' },
      scoreboard_sheet_name: { kind: 'text', what: 'the name of the scoreboard' },
      scoreboard_sheet_id: { kind: 'id', what: 'where the scoreboard is' },
      shared_sync_doc_id: { kind: 'id-or-none', what: 'one Sync Doc shared by several brands, or none' },
    },
  },
  {
    title: 'Part 3: Two names',
    keys: {
      main_chat_name: { kind: 'text', what: 'the name of your main chat with the Builder' },
      reminders_list_name: { kind: 'text', what: 'the list of posting times on your phone' },
    },
  },
  {
    title: 'Part 4: Your story slots',
    keys: {
      story_slots: { kind: 'slots', what: 'the fixed daily posting times' },
      quiet_hours: { kind: 'text', what: 'when only URGENT may buzz you' },
    },
  },
  {
    title: 'Part 5: When each task runs',
    keys: {
      content_pack_time: { kind: 'time', what: 'task 01, daily content pack' },
      scheduler_time: { kind: 'time', what: 'task 02, feed post scheduler' },
      ceo_todo_time: { kind: 'time', what: 'task 08, daily CEO to-do' },
      watcher_schedule: { kind: 'text', what: 'task 03, mention watcher' },
      check_in_times: { kind: 'times', what: 'task 04, Manager check-in' },
      evening_check_in_time: { kind: 'time', what: 'task 10, evening check-in' },
      tune_up_time: { kind: 'time', what: 'task 11, daily tune-up' },
      update_check_time: { kind: 'time', what: 'task 12, daily update check' },
      share_lessons_time: { kind: 'time', what: 'task 13, share lessons' },
      scoreboard_time: { kind: 'time', what: 'task 05, nightly scoreboard' },
      weekly_plan_day: { kind: 'day', what: 'task 06, weekly batch plan' },
      weekly_plan_time: { kind: 'time', what: 'task 06, weekly batch plan' },
      growth_report_day: { kind: 'day', what: 'task 07, weekly growth report' },
      growth_report_time: { kind: 'time', what: 'task 07, weekly growth report' },
      catch_up_day: { kind: 'day', what: 'task 09, weekly catch-up' },
      catch_up_time: { kind: 'time', what: 'task 09, weekly catch-up' },
      weekly_deep_day: { kind: 'day', what: 'the weekly day of the deeper tune-up' },
      week_starts_on: { kind: 'day', what: 'the first day of a content week' },
      release_window: { kind: 'text', what: 'when website changes may go live, or none' },
    },
  },
  {
    title: 'Part 6: Money and dates',
    keys: {
      money_reserves: { kind: 'text', what: 'paid tools to watch and the balance to keep, or none' },
      key_dates: { kind: 'text', what: 'dates for your morning list, or none' },
    },
  },
  {
    title: 'Part 7: Getting better every day',
    keys: {
      auto_update: { kind: 'bool', what: 'bring new versions in automatically' },
      share_lessons: { kind: 'bool', what: 'draft general lessons for the publisher' },
    },
  },
  {
    title: 'Part 9: Add-ons',
    afterBrands: true,
    keys: {
      manager_chat_url: { kind: 'text', what: "the Manager's chat address for Live Link, or none" },
      manager_chat_name: { kind: 'text', what: "the Manager's chat name for Live Link" },
    },
  },
];

const KNOWN_KEYS = new Set(['brands', ...SECTIONS.flatMap((s) => Object.keys(s.keys))]);

/** Lines whose name suggests a secret. A form never holds one (house rule 7). */
const SECRET_NAME = /(pass(word|wd)?|secret|token|api[_-]?key|private[_-]?key|recovery|(^|_)pin($|_)|(^|_)otp($|_))/i;
const SECRET_VALUE = /^(sk-|pk_live|ghp_|gho_|xox[abp]-|AKIA|-----BEGIN)/;

/* ------------------------------------------------------------------ */
/* The checks                                                           */
/* ------------------------------------------------------------------ */

const isBlank = (v) => v === undefined || v === null || (typeof v === 'string' && v.trim() === '');
const show = (v) => {
  const s = Array.isArray(v) ? v.join(', ') : String(v);
  return s.length > 60 ? `${s.slice(0, 57)}...` : s;
};

function validTimezone(tz) {
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

function splitTimes(value) {
  return String(value)
    .split(/,|;|\band\b|&/i)
    .map((x) => x.trim())
    .filter(Boolean);
}

function distance(a, b) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
  }
  return dp[a.length][b.length];
}

/** Checks one top-level line. Returns { mark, text }. */
function checkKey(key, spec, config, state) {
  const present = Object.prototype.hasOwnProperty.call(config, key);
  const value = config[key];
  const label = `${key}`;
  if (!present) {
    return { mark: 'FIX', text: `${label}: this line is missing (${spec.what}). Copy it from ${EXAMPLE_REL}.` };
  }
  if (spec.kind === 'slots') {
    const list = Array.isArray(value) ? value : isBlank(value) ? [] : String(value).split(',');
    const bad = state.findings.filter((f) => f.key === 'story_slots' && f.level === 'fix');
    if (bad.length) return { mark: 'FIX', text: `${label}: ${bad.map((f) => f.text).join(' ')}` };
    if (list.length === 0) return { mark: 'note', text: `${label}: no slots listed, so no story times are planned.` };
    return { mark: 'ok', text: `${label}: ${state.data.slots.length} a day (${state.data.slots.map((s) => s.label).join(', ')})` };
  }
  if (spec.kind === 'bool') {
    if (value === true || value === false) return { mark: 'ok', text: `${label}: ${value ? 'true (on)' : 'false (off)'}` };
    return { mark: 'FIX', text: `${label}: write true or false, without quotation marks. It says "${show(value)}".` };
  }
  if (isBlank(value)) {
    const hint = ['text', 'id-or-none'].includes(spec.kind) ? ' If you have none, write "none".' : '';
    return { mark: 'FIX', text: `${label}: this line is empty (${spec.what}).${hint}` };
  }
  if (typeof value === 'object') {
    return { mark: 'FIX', text: `${label}: this should be one value on one line. Compare it with the example.` };
  }
  const text = String(value).trim();
  if (isMarker(text)) {
    return { mark: state.usedExample ? 'note' : 'TO DO', text: `${label}: still says ${text}. Yours goes here (${spec.what}).` };
  }
  switch (spec.kind) {
    case 'email':
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(text)) {
        return { mark: 'FIX', text: `${label}: "${show(text)}" does not look like an email address.` };
      }
      break;
    case 'timezone':
      if (!validTimezone(text)) {
        return { mark: 'FIX', text: `${label}: I do not know the time zone "${show(text)}". Write it as region/city, for example America/New_York.` };
      }
      break;
    case 'time':
      if (!parseTime(text)) {
        return { mark: 'FIX', text: `${label}: "${show(text)}" is not a time I can read. Write it like "5:30 AM".` };
      }
      break;
    case 'times': {
      const parts = splitTimes(text);
      const bad = parts.filter((p) => !parseTime(p));
      if (parts.length === 0 || bad.length > 0) {
        return { mark: 'FIX', text: `${label}: write one or more times, like "9:30 AM, 1:30 PM and 5:30 PM". I could not read: ${bad.join(', ') || text}.` };
      }
      break;
    }
    case 'day':
      if (!DAYS.includes(text.toLowerCase())) {
        return { mark: 'FIX', text: `${label}: "${show(text)}" is not a day of the week. Write it in full, for example Sunday.` };
      }
      break;
    case 'id':
    case 'id-or-none':
      if (spec.kind === 'id-or-none' && isNone(text)) break;
      if (isNone(text)) return { mark: 'FIX', text: `${label}: this one is needed (${spec.what}). Paste its address or id.` };
      if (!extractId(text)) {
        return { mark: 'FIX', text: `${label}: this holds an address without a document id. Paste the address from the browser again, or just the id.` };
      }
      break;
    default:
      break;
  }
  if (state.example && !state.usedExample && ['ceo_name', 'money_reserves', 'key_dates'].includes(key)) {
    if (String(state.example[key] ?? '').trim() === text) {
      return { mark: 'note', text: `${label}: same as in the example ("${show(text)}"). Fine if that is really yours.` };
    }
  }
  return { mark: 'ok', text: `${label}: ${show(spec.kind.startsWith('id') && !isNone(text) ? `id ${extractId(text)}` : text)}` };
}

function minutesOf(config, key) {
  const t = parseTime(config[key]);
  return t ? t.minutes : null;
}

/** Runs every check. Returns { sections: [{ title, lines: [{mark,text}] }], counts, ... }. */
export function examine(opts = {}) {
  const root = path.resolve(opts.root || DEFAULT_ROOT);
  const loaded = loadConfig(root, opts.config || process.env.MASTER_CONFIG || null);
  const { config, usedExample, example } = loaded;
  const ctx = buildContext(config, { usedExample, example });
  const state = { findings: ctx.findings, data: ctx.data, usedExample, example };
  const sections = [];

  /* ---- the top-level lines, part by part ---- */
  const later = [];
  for (const section of SECTIONS) {
    const lines = [];
    for (const [key, spec] of Object.entries(section.keys)) lines.push(checkKey(key, spec, config, state));
    (section.afterBrands ? later : sections).push({ title: section.title, lines });
  }

  /* ---- a few checks across lines ---- */
  const cross = [];
  const pack = minutesOf(config, 'content_pack_time');
  const sched = minutesOf(config, 'scheduler_time');
  const todo = minutesOf(config, 'ceo_todo_time');
  const score = minutesOf(config, 'scoreboard_time');
  if (pack !== null && sched !== null && sched <= pack) {
    cross.push({ mark: 'note', text: 'The scheduler runs before the content pack. The tested order is: content pack, then scheduler, then the CEO to-do.' });
  }
  if (sched !== null && todo !== null && todo <= sched) {
    cross.push({ mark: 'note', text: 'The CEO to-do runs before the scheduler, so a signed-out account would not reach your morning list. Put the to-do after it.' });
  }
  if (sched !== null && score !== null) {
    const gap = Math.abs(sched - score);
    if (Math.min(gap, 1440 - gap) < 30) {
      cross.push({ mark: 'note', text: 'The scheduler and the scoreboard both work in your browser and are less than 30 minutes apart. Move one of them.' });
    }
  }
  const tune = minutesOf(config, 'tune_up_time');
  const share = minutesOf(config, 'share_lessons_time');
  if (tune !== null && share !== null && share <= tune) {
    cross.push({ mark: 'note', text: 'share_lessons_time is not after tune_up_time. The lesson draft reads the finished tune-up, so set it later in the evening (for example 90 minutes after the tune-up).' });
  }
  for (const f of ctx.findings.filter((x) => x.key === 'form')) {
    cross.push({ mark: 'FIX', text: f.text });
  }
  if (config.share_lessons === true) {
    cross.push({ mark: 'note', text: 'share_lessons is on. Nothing leaves until you approve a batch (tasks/13-share-lessons.md).' });
  }
  if (config.auto_update === true) {
    cross.push({ mark: 'note', text: 'auto_update is on. New versions are brought in for you; my-business/ is never touched (docs/06-updating.md).' });
  }

  /* ---- lines the doctor does not know ---- */
  const exampleKeys = example ? Object.keys(example) : usedExample ? Object.keys(config) : [];
  for (const key of exampleKeys) {
    if (KNOWN_KEYS.has(key) || Object.prototype.hasOwnProperty.call(config, key)) continue;
    cross.push({ mark: 'FIX', text: `${key}: this line is in the example but not in your form. A newer version of Master added it. Copy it from ${EXAMPLE_REL}.` });
  }
  for (const key of Object.keys(config)) {
    if (KNOWN_KEYS.has(key) || exampleKeys.includes(key)) continue;
    const near = [...KNOWN_KEYS].find((k) => !Object.prototype.hasOwnProperty.call(config, k) && distance(k, key) <= 2);
    if (near) cross.push({ mark: 'FIX', text: `${key}: I do not know this line. Did you mean "${near}"? That one is missing.` });
    else cross.push({ mark: 'note', text: `${key}: a line of your own. A prompt can use it as {{${key.toUpperCase()}}}.` });
  }

  /* ---- nothing secret in the form ---- */
  const secrets = [];
  const walk = (value, trail) => {
    if (Array.isArray(value)) value.forEach((v, i) => walk(v, `${trail}[${i + 1}]`));
    else if (value && typeof value === 'object') {
      for (const [k, v] of Object.entries(value)) {
        const here = trail ? `${trail}.${k}` : k;
        if (SECRET_NAME.test(k) && !isBlank(v) && typeof v !== 'object') secrets.push(here);
        walk(v, here);
      }
    } else if (typeof value === 'string' && SECRET_VALUE.test(value.trim())) secrets.push(trail);
  };
  walk(config, '');
  for (const where of new Set(secrets)) {
    cross.push({ mark: 'FIX', text: `${where}: this looks like a password, a key or a code. Never keep one in this file (house rule 7). Remove the line, and change that secret if it was real.` });
  }
  if (cross.length) sections.push({ title: 'Across the form', lines: cross });

  /* ---- the brands ---- */
  const brandLines = [];
  const levelMark = { unfilled: 'FIX', fix: 'FIX', todo: usedExample ? 'note' : 'TO DO', note: 'note' };
  const brandFindings = ctx.findings.filter((f) => f.key === 'brands' || f.key.startsWith('brands['));
  if (ctx.data.brands.length === 0) {
    brandLines.push({ mark: 'FIX', text: 'No brands yet. Add at least one block under "brands:".' });
  }
  for (const b of ctx.data.brands) {
    const mine = brandFindings.filter((f) => f.key.startsWith(`brands[${b.index}]`));
    const syncOpen = mine.filter((f) => f.key.endsWith('.sync_doc_id'));
    const rest = mine.filter((f) => !f.key.endsWith('.sync_doc_id'));
    const accounts = b.accounts.map((a) => `${a.platform} ${a.handle}`).join(', ') || 'no accounts';
    brandLines.push({
      mark: rest.some((f) => levelMark[f.level] === 'FIX') ? 'FIX' : rest.some((f) => levelMark[f.level] === 'TO DO') ? 'TO DO' : 'ok',
      text: `${b.index}. ${b.name}: ${b.typeWords}, automation ${b.automation}, ${b.stories} ${b.stories === 1 ? 'story' : 'stories'} a day, ${accounts}`,
    });
    for (const f of rest) brandLines.push({ mark: levelMark[f.level], text: `   ${f.text}`, sub: true });
    for (const f of syncOpen) {
      // A Sync Doc line that still holds the example's words waits for step 4 of the
      // quickstart. An empty or broken one has to be fixed.
      const waiting = f.level === 'todo';
      brandLines.push({
        mark: waiting ? (usedExample ? 'note' : 'TO DO') : 'FIX',
        text: `   ${f.text}`,
        sub: true,
        syncDoc: waiting,
      });
    }
  }
  for (const f of ctx.findings.filter((x) => x.key === 'shared_sync_doc_id' && x.level === 'unfilled')) {
    brandLines.push({ mark: levelMark[f.level], text: f.text });
  }
  for (const f of ctx.findings.filter((x) => x.key === 'story_slots' && x.level === 'note')) {
    brandLines.push({ mark: 'note', text: f.text });
  }
  sections.push({ title: `Part 8: Your brands (${ctx.data.brands.length})`, lines: brandLines });
  sections.push(...later);

  /* ---- can every prompt be filled? ---- */
  const promptLines = [];
  const addons = addonDirs(root, opts.from || []);
  const { sources, notes } = collectSources(root, addons.dirs);
  if (addons.dirs.length) notes.push(`Add-ons included: ${addons.dirs.map((d) => path.relative(root, d).split(path.sep).join('/')).join(', ')}.`);
  for (const m of addons.missing) notes.push(`The add-on folder ${path.relative(root, m).split(path.sep).join('/')} is not there now, so it was not checked.`);
  const needed = new Map();
  const addonNeeds = new Map();
  for (const source of sources) {
    const text = fs.readFileSync(source.file, 'utf8');
    for (const name of findPlaceholders(text)) {
      if (!needed.has(name)) needed.set(name, []);
      needed.get(name).push(source.srcRel);
      if (source.group === 'extra' && name in ADDON_LINES) {
        if (!addonNeeds.has(name)) addonNeeds.set(name, []);
        addonNeeds.get(name).push(source.srcRel);
      }
    }
  }
  const open = [...needed.keys()].filter((name) => !ctx.values.has(name)).sort();
  if (sources.length === 0) {
    promptLines.push({ mark: 'FIX', text: 'I found no task files in tasks/ and no prompts in prompts/. Run this from inside the Master folder.' });
  } else if (open.length === 0) {
    promptLines.push({ mark: 'ok', text: `${sources.length} task and prompt files need ${needed.size} different blanks. Your form can fill every one.` });
  } else {
    for (const name of open) {
      promptLines.push({ mark: 'FIX', text: `{{${name}}}: ${explainMissing(name, ctx)}. Used in ${needed.get(name).join(', ')}.` });
    }
  }
  for (const [name, files] of addonNeeds) {
    if (!ctx.values.has(name) || !addonLineOpen(name, ctx)) continue;
    const line = ADDON_LINES[name];
    promptLines.push({
      mark: usedExample ? 'note' : 'TO DO',
      text: `${line.key}: still says "${String(ctx.values.get(name)).trim()}", but ${line.why}. Fill in that line; until then the add-on's copies that use it are not ready to paste. Used in ${files.join(', ')}.`,
    });
  }
  for (const name of Object.keys(SELLER_FALLBACKS)) {
    if (needed.has(name) && ctx.values.get(name) === SELLER_FALLBACKS[name]) {
      promptLines.push({ mark: 'note', text: `{{${name}}} is filled in by the publisher, not by you. Nothing to do.` });
    }
  }
  for (const note of notes) promptLines.push({ mark: 'note', text: note });

  /* ---- are the ready copies up to date? ---- */
  const readyDir = path.join(root, READY_REL);
  if (!usedExample) {
    let newest = 0;
    if (fs.existsSync(readyDir)) {
      for (const name of fs.readdirSync(readyDir)) {
        const stat = fs.statSync(path.join(readyDir, name));
        if (stat.isFile()) newest = Math.max(newest, stat.mtimeMs);
      }
    }
    const formTime = fs.statSync(loaded.file).mtimeMs;
    if (newest === 0) promptLines.push({ mark: 'note', text: 'No ready copies yet. Make them with: node scripts/render-tasks.mjs' });
    else if (formTime > newest) promptLines.push({ mark: 'note', text: 'You changed your form after the last render. Run: node scripts/render-tasks.mjs' });
    else promptLines.push({ mark: 'ok', text: `The ready copies in ${READY_REL}/ are newer than your form.` });
  }
  sections.push({ title: 'The prompts', lines: promptLines });

  const all = sections.flatMap((s) => s.lines);
  const counts = {
    ok: all.filter((l) => l.mark === 'ok').length,
    fix: all.filter((l) => l.mark === 'FIX').length,
    todo: all.filter((l) => l.mark === 'TO DO').length,
    note: all.filter((l) => l.mark === 'note').length,
  };
  const todoLines = all.filter((l) => l.mark === 'TO DO');
  const onlySyncDocsOpen = counts.todo > 0 && todoLines.every((l) => l.syncDoc);

  return {
    root,
    form: loaded.fileRel,
    usedExample,
    brands: ctx.data.brands.map((b) => b.name),
    sections,
    counts,
    onlySyncDocsOpen,
    computed: COMPUTED,
  };
}

/* ------------------------------------------------------------------ */
/* The command line                                                     */
/* ------------------------------------------------------------------ */

const HELP = `Master doctor: check your form.

  node scripts/doctor.mjs

Reads  my-business/master.config.yaml  (or the example, if you have no copy yet)
Prints a checklist. Changes nothing.

  [ok]     fine
  [FIX]    missing, empty or impossible: fix it before you render
  [TO DO]  still holds one of the example's values
  [note]   worth knowing, nothing to do

Options
  --config <file>   check this form instead
  --strict          also end with code 1 while any [TO DO] is left
  --json            print the result as JSON
  --help            show this text

Exit codes: 0 nothing to fix, 1 something to fix, 2 form unreadable.`;

function parseArgs(argv) {
  const opts = { from: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const need = () => {
      if (i + 1 >= argv.length) throw new FormError(`${a} needs a value after it.`);
      return argv[++i];
    };
    if (a === '--config') opts.config = need();
    else if (a.startsWith('--config=')) opts.config = a.slice(9);
    else if (a === '--root') opts.root = need();
    else if (a.startsWith('--root=')) opts.root = a.slice(7);
    else if (a === '--from') opts.from.push(need());
    else if (a.startsWith('--from=')) opts.from.push(a.slice(7));
    else if (a === '--strict') opts.strict = true;
    else if (a === '--json') opts.json = true;
    else if (a === '--help' || a === '-h') opts.help = true;
    else throw new FormError(`I do not know the option ${a}. Try --help.`);
  }
  return opts;
}

const PAD = { ok: '[ok]   ', FIX: '[FIX]  ', 'TO DO': '[TO DO]', note: '[note] ' };

function print(result) {
  const say = (line = '') => process.stdout.write(`${line}\n`);
  say('Master doctor: checking your form');
  say('');
  if (result.usedExample) {
    say(`You have not made your own form yet, so I checked the example (${EXAMPLE_REL}).`);
    say(`To make yours: copy ${EXAMPLE_REL} to ${CONFIG_REL} and fill it in.`);
  } else {
    say(`Form: ${result.form}`);
  }
  const major = Number(process.versions.node.split('.')[0]);
  say(`Node: ${process.versions.node}${major >= 18 ? ' (fine)' : ' (too old: Master needs Node 18 or newer)'}`);
  for (const section of result.sections) {
    say('');
    say(section.title);
    for (const line of section.lines) say(`  ${PAD[line.mark]} ${line.text}`);
  }
  say('');
  const { ok, fix, todo, note } = result.counts;
  say(`Summary: ${ok} fine, ${fix} to fix, ${todo} to do, ${note} ${note === 1 ? 'note' : 'notes'}.`);
  say('');
  if (result.usedExample) {
    say('This was the example form. Its made-up values are expected here.');
    say(`Next: copy ${EXAMPLE_REL} to ${CONFIG_REL}, fill in your own details, and run this again.`);
  } else if (fix > 0) {
    say(`Next: fix the lines marked [FIX] in ${result.form}, save, and run this again.`);
    say('If a line looks right to you, compare it with the same line in the example: same spaces in front, no Tab, quotation marks closed.');
  } else if (todo > 0 && result.onlySyncDocsOpen) {
    say('Only the Sync Docs are still open. That is step 4 of the quickstart (docs/01-quickstart.md).');
    say('You can render now to look at your prompts: node scripts/render-tasks.mjs');
    say('Do not paste a task until the Sync Doc lines are filled in and you have rendered again.');
  } else if (todo > 0) {
    say(`Next: replace the values marked [TO DO] in ${result.form} with your own, save, and run this again.`);
  } else {
    say('Your form is complete. Next: node scripts/render-tasks.mjs');
  }
}

export function main(argv = process.argv.slice(2)) {
  let opts;
  try {
    opts = parseArgs(argv);
  } catch (err) {
    process.stderr.write(`${err.message}\n`);
    return 2;
  }
  if (opts.help) {
    process.stdout.write(`${HELP}\n`);
    return 0;
  }
  let result;
  try {
    result = examine(opts);
  } catch (err) {
    if (err instanceof FormError) {
      process.stderr.write('Master doctor: I could not read the form.\n');
      process.stderr.write(`  ${err.message}\n`);
      process.stderr.write('Compare that line with the same line in the example form: same spaces in front, no Tab, quotation marks closed.\n');
      return 2;
    }
    throw err;
  }
  if (opts.json) process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
  else print(result);
  if (result.counts.fix > 0) return 1;
  if (opts.strict && result.counts.todo > 0 && !result.usedExample) return 1;
  return 0;
}

function isMain() {
  if (!process.argv[1]) return false;
  try {
    return fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return false;
  }
}

if (isMain()) {
  process.exitCode = main();
}
