#!/usr/bin/env node
/*
 * Master: tests/render.test.mjs
 *
 * Checks scripts/render-tasks.mjs and scripts/doctor.mjs on copies of the
 * example form, in a temporary folder:
 *   - the example form with its four brands renders with exit 0 and leaves no blank;
 *   - the same with one brand, and with five brands;
 *   - a missing line ends with exit 1, a broken line with exit 2;
 *   - without your own form, the example is used, with a warning;
 *   - the doctor ends with a non-zero exit code when a required line is blank;
 *   - a "never" brand and a personal brand are only ever prepared for;
 *   - a form saved with Windows line endings gives the same copies;
 *   - an unquoted value that starts with # is caught;
 *   - a finished form gives copies marked "Ready copy";
 *   - the add-on folder (../master-live-link, when it is there) is remembered and
 *     its ready copies are never removed while their originals exist;
 *   - every task file keeps the exact task format.
 *
 * The checks run on a copy of the Master folder with an empty my-business/,
 * so your own add-ons (my-business/addons.txt) and ready copies never change
 * the results.
 *
 *   node tests/render.test.mjs        exit 0 = every check passed
 *
 * No network. Nothing is written inside the Master folder.
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { fillForm } from './fill-form.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const EXAMPLE = path.join(ROOT, 'master.config.example.yaml');

/** Every file and folder of the Master folder with its size and time, to prove nothing changed. */
function snapshot(dir, base = '') {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!base && (e.name === '.git' || e.name === 'node_modules')) continue;
    const rel = base ? `${base}/${e.name}` : e.name;
    const full = path.join(dir, e.name);
    const st = fs.lstatSync(full);
    out.push(`${rel}|${e.isDirectory() ? 'dir' : st.size}|${e.isDirectory() ? '' : st.mtimeMs}`);
    if (e.isDirectory()) out.push(...snapshot(full, rel));
  }
  return out.sort();
}
const SNAP_BEFORE = snapshot(ROOT).join('\n');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'master-render-test-'));

// The checks run on a copy of the Master folder with an empty my-business/.
// Your own add-ons (my-business/addons.txt), ready copies and own tasks are
// left out, so they can never change what the tests see.
const CLEAN = path.join(TMP, 'master');
fs.cpSync(ROOT, CLEAN, {
  recursive: true,
  filter: (src) => {
    const r = path.relative(ROOT, src).split(path.sep)[0];
    return r !== '.git' && r !== 'node_modules' && r !== 'my-business';
  },
});
fs.mkdirSync(path.join(CLEAN, 'my-business'), { recursive: true });
const RENDER = path.join(CLEAN, 'scripts', 'render-tasks.mjs');
const DOCTOR = path.join(CLEAN, 'scripts', 'doctor.mjs');

let pass = 0;
let fail = 0;
function check(what, ok, detail) {
  if (ok) {
    pass++;
    process.stdout.write(`  ok    ${what}\n`);
  } else {
    fail++;
    process.stdout.write(`  FAIL  ${what}\n`);
    if (detail) process.stdout.write(`${String(detail).split('\n').slice(0, 30).map((l) => `        ${l}`).join('\n')}\n`);
  }
  return ok;
}

function run(script, args, cwd = CLEAN) {
  const r = spawnSync(process.execPath, [script, ...args], {
    cwd,
    encoding: 'utf8',
    env: { ...process.env, MASTER_CONFIG: '', NO_COLOR: '1' },
  });
  return { code: r.status, out: r.stdout || '', err: r.stderr || '', all: `${r.stdout || ''}${r.stderr || ''}` };
}

/** Every .md file under a folder, as [relative path, text]. */
function readAll(dir, base = '') {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const rel = base ? `${base}/${e.name}` : e.name;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) return readAll(full, rel);
    return e.name.endsWith('.md') ? [[rel, fs.readFileSync(full, 'utf8')]] : [];
  });
}

const PLACEHOLDER = /\{\{[A-Z][A-Z0-9_]*\}\}/g;
function leftovers(files) {
  const found = [];
  for (const [rel, text] of files) {
    for (const m of text.match(PLACEHOLDER) || []) found.push(`${rel}: ${m}`);
  }
  return found;
}

/* ---------- making forms from the example ---------- */

const example = fs.readFileSync(EXAMPLE, 'utf8').replace(/\r\n/g, '\n');
const lines = example.split('\n');
const brandsAt = lines.findIndex((l) => /^brands:\s*$/.test(l));
// The brands list ends at the first line after it that starts at the left edge
// (another line of the form). Notes and empty lines do not end it.
let brandsEnd = lines.length;
for (let i = brandsAt + 1; i < lines.length; i++) {
  if (/^[^\s#]/.test(lines[i])) {
    brandsEnd = i;
    break;
  }
}
const blockStarts = lines.map((l, i) => (/^ {2}- name:/.test(l) ? i : -1)).filter((i) => i > brandsAt && i < brandsEnd);

/** The lines of brand number n (0-based), from its "- name:" line to the next one. */
function brandBlock(n) {
  const start = blockStarts[n];
  let end = n + 1 < blockStarts.length ? blockStarts[n + 1] : brandsEnd;
  // Leave out the note lines just before the next block.
  while (end > start && /^\s*(#.*)?$/.test(lines[end - 1])) end--;
  return lines.slice(start, end);
}

function formWithBrands(blocks) {
  const head = lines.slice(0, brandsAt + 1);
  const tail = lines.slice(brandsEnd);
  const body = [];
  for (const b of blocks) body.push('', ...b);
  return `${[...head, ...body, '', ...tail].join('\n')}\n`;
}

function writeForm(name, text) {
  const file = path.join(TMP, name);
  fs.writeFileSync(file, text);
  return file;
}

function renderInto(label, formFile) {
  const out = path.join(TMP, `ready-${label}`);
  const r = run(RENDER, ['--config', formFile, '--out', out]);
  const json = run(RENDER, ['--config', formFile, '--out', out, '--check', '--json']);
  let data = null;
  try {
    data = JSON.parse(json.out);
  } catch {
    data = null;
  }
  return { ...r, out: r.out, dir: out, files: readAll(out), data };
}

try {
  process.stdout.write('render-tasks.mjs and doctor.mjs\n');

  check('the tests use a copy without your my-business/ files',
    fs.readdirSync(path.join(CLEAN, 'my-business')).length === 0 && fs.existsSync(RENDER) && fs.existsSync(DOCTOR));

  check('the example form has a brands list with at least four brands', brandsAt !== -1 && blockStarts.length >= 4,
    `brands: line ${brandsAt}, blocks ${blockStarts.length}`);

  /* 1. The example, as it is (four brands). */
  {
    const form = writeForm('four.yaml', example);
    const r = renderInto('four', form);
    check('example form: exit code 0', r.code === 0, r.all);
    check('example form: ready copies were written', r.files.length >= 10, `${r.files.length} files`);
    const left = leftovers(r.files);
    check('example form: no placeholder left unfilled', left.length === 0, left.join('\n'));
    check('example form: the JSON says ok', r.data && r.data.ok === true, r.data ? JSON.stringify(r.data.missing) : 'no JSON');
    check('example form: four brands read', r.data && r.data.brands.length === blockStarts.length,
      r.data ? r.data.brands.join(', ') : 'no JSON');
    const watcher = r.files.find(([rel]) => rel === '03-mention-watcher.md');
    check('example form: the watcher names every brand', watcher && r.data && r.data.brands.every((b) => watcher[1].includes(b)));
  }

  /* 2. One brand. */
  {
    const one = formWithBrands([brandBlock(0)]);
    const form = writeForm('one.yaml', one);
    const r = renderInto('one', form);
    check('one brand: exit code 0', r.code === 0, r.all);
    const left = leftovers(r.files);
    check('one brand: no placeholder left unfilled', left.length === 0, left.join('\n'));
    check('one brand: exactly one brand read', r.data && r.data.brands.length === 1, r.data ? r.data.brands.join(', ') : 'no JSON');
    const otherName = /name:\s*"([^"]+)"/.exec(brandBlock(1)[0]);
    const watcher = r.files.find(([rel]) => rel === '03-mention-watcher.md');
    check('one brand: the second example brand is not in the prompts',
      watcher && otherName && !watcher[1].includes(otherName[1]));
  }

  /* 3. Five brands: the four of the example and a copy of the first, renamed. */
  {
    const first = brandBlock(0);
    const nameLine = first[0];
    const fifth = first.map((l, i) => {
      if (i === 0) return nameLine.replace(/name:\s*"[^"]*"/, 'name: "Brand E"');
      if (/^\s+short_name:/.test(l)) return l.replace(/"[^"]*"/, '"brande"');
      return l;
    });
    const blocks = blockStarts.map((_, i) => brandBlock(i));
    const five = formWithBrands([...blocks.slice(0, 4), fifth]);
    const form = writeForm('five.yaml', five);
    const r = renderInto('five', form);
    check('five brands: exit code 0', r.code === 0, r.all);
    const left = leftovers(r.files);
    check('five brands: no placeholder left unfilled', left.length === 0, left.join('\n'));
    check('five brands: five brands read', r.data && r.data.brands.length === 5, r.data ? r.data.brands.join(', ') : 'no JSON');
    const watcher = r.files.find(([rel]) => rel === '03-mention-watcher.md');
    check('five brands: the fifth brand is in the prompts', watcher && watcher[1].includes('Brand E'));
    check('five brands: the brand count says 5', watcher && /\(5\)/.test(watcher[1]));
  }

  /* 4. A line missing entirely: something stays unfilled, exit 1. */
  {
    const without = example.replace(/^timezone:.*\n/m, '');
    const form = writeForm('missing.yaml', without);
    const r = run(RENDER, ['--config', form, '--out', path.join(TMP, 'ready-missing'), '--quiet']);
    check('a missing line: exit code 1', r.code === 1, r.all);
    check('a missing line: the message names it', r.all.includes('TIMEZONE'), r.all);
  }

  /* 5. A broken line: the form cannot be read, exit 2. */
  {
    const broken = example.replace(/^ceo_name: "([^"]*)"/m, 'ceo_name: "$1');
    const form = writeForm('broken.yaml', broken);
    const r = run(RENDER, ['--config', form, '--out', path.join(TMP, 'ready-broken'), '--quiet']);
    check('a broken line: exit code 2', r.code === 2, r.all);
    check('a broken line: nothing was written', !fs.existsSync(path.join(TMP, 'ready-broken')));
  }

  /* 6. No form of your own: the example is used, with a warning. */
  {
    const copy = path.join(TMP, 'copy');
    for (const entry of ['scripts', 'tasks', 'prompts']) {
      fs.cpSync(path.join(ROOT, entry), path.join(copy, entry), { recursive: true });
    }
    fs.copyFileSync(EXAMPLE, path.join(copy, 'master.config.example.yaml'));
    fs.mkdirSync(path.join(copy, 'my-business'), { recursive: true });
    const r = run(path.join(copy, 'scripts', 'render-tasks.mjs'), ['--check'], copy);
    check('no form of your own: exit code 0', r.code === 0, r.all);
    check('no form of your own: a warning names the example', /WARNING/.test(r.err) && r.err.includes('master.config.example.yaml'), r.err);
    check('no form of your own (--check): nothing was written', !fs.existsSync(path.join(copy, 'my-business', 'ready')));
  }

  /* 7. The doctor. */
  {
    const good = run(DOCTOR, ['--config', path.join(TMP, 'four.yaml')]);
    check('doctor, example form: exit code 0', good.code === 0, good.all);

    const blank = example.replace(/^ceo_name: "[^"]*"/m, 'ceo_name: ""');
    const r = run(DOCTOR, ['--config', writeForm('blank.yaml', blank)]);
    check('doctor, a blank required line: exit code is not 0', r.code !== 0 && r.code !== null, r.all);
    check('doctor, a blank required line: it is named', r.all.includes('ceo_name'), r.all);

    const blankBrand = example.replace(/^( {2}- name: )"[^"]*"/m, '$1""');
    const b = run(DOCTOR, ['--config', writeForm('blank-brand.yaml', blankBrand)]);
    check("doctor, a brand with a blank name: exit code is not 0", b.code !== 0 && b.code !== null, b.all);

    const broken = run(DOCTOR, ['--config', path.join(TMP, 'broken.yaml')]);
    check('doctor, a broken line: exit code 2', broken.code === 2, broken.all);
  }

  /** The block of one brand in a rendered prompt: from "n. Name" to its "Short name" line. */
  const blockOf = (text, n, name) => {
    const at = text.indexOf(`${n}. ${name}\n`);
    if (at === -1) return '';
    const end = text.indexOf('Short name in file names', at);
    return text.slice(at, end === -1 ? undefined : end);
  };

  /* 8. Six brands: a "never" brand of another kind, and a personal brand set to schedule. */
  {
    const first = brandBlock(0);
    const personal = blockStarts.map((_, i) => brandBlock(i)).find((b) => b.some((l) => /^\s+type:\s*"personal"/.test(l)));
    const neverOne = first.map((l, i) => {
      if (i === 0) return l.replace(/name:\s*"[^"]*"/, 'name: "Brand Never"');
      if (/^\s+short_name:/.test(l)) return l.replace(/"[^"]*"/, '"brandnever"');
      if (/^ {4}automation:/.test(l)) return '    automation: "never"';
      return l;
    });
    const loose = (personal || []).map((l, i) => {
      if (i === 0) return l.replace(/name:\s*"[^"]*"/, 'name: "Brand Personal"');
      if (/^\s+short_name:/.test(l)) return l.replace(/"[^"]*"/, '"brandpersonal"');
      if (/^ {4}automation:/.test(l)) return '    automation: "schedule"';
      if (/^ {4}chrome_profile:/.test(l)) return '    chrome_profile: "HQ Personal"';
      return l;
    });
    check('six brands: the example has a personal brand to copy', !!personal);
    const blocks = blockStarts.map((_, i) => brandBlock(i));
    const r = renderInto('six', writeForm('six.yaml', formWithBrands([...blocks, neverOne, loose])));
    check('six brands: exit code 0', r.code === 0, r.all);
    check('six brands: six brands read', r.data && r.data.brands.length === 6, r.data ? r.data.brands.join(', ') : 'no JSON');
    const watcher = (r.files.find(([rel]) => rel === '03-mention-watcher.md') || ['', ''])[1];
    const nb = blockOf(watcher, 5, 'Brand Never');
    check('six brands: the "never" brand is PREPARE ONLY', nb.includes('PREPARE ONLY'), nb);
    check('six brands: the "never" brand has no browser profile', nb.includes('Browser profile: none'), nb);
    const pb = blockOf(watcher, 6, 'Brand Personal');
    check('six brands: a personal brand is always never', /Automation: never\. PREPARE ONLY/.test(pb), pb);
    check('six brands: the personal brand set to schedule is flagged',
      r.data && r.data.findings.some((f) => f.key === 'brands[6].automation' && f.level === 'fix'));
    const doc = run(DOCTOR, ['--config', path.join(TMP, 'six.yaml')]);
    check('six brands: the doctor asks to fix the personal brand', doc.code === 1 && doc.all.includes('personal account is never automated'), doc.all);
  }

  /* 9. The same form saved with Windows line endings gives the same copies. */
  {
    const r = renderInto('crlf', writeForm('crlf.yaml', example.replace(/\n/g, '\r\n')));
    check('Windows line endings: exit code 0', r.code === 0, r.all);
    const lf = Object.fromEntries(readAll(path.join(TMP, 'ready-four')));
    const same = r.files.length === Object.keys(lf).length && r.files.every(([rel, text]) => lf[rel] === text);
    check('Windows line endings: the copies are the same as with plain line endings', same);
  }

  /* 10. An unquoted value that starts with # is read as a note: it is caught. */
  {
    const hashy = example.replace(/^( +hashtags: )"(#[^"]*)"/m, '$1$2');
    check('hash test: the form was changed', hashy !== example);
    const form = writeForm('hash.yaml', hashy);
    const r = run(RENDER, ['--config', form, '--out', path.join(TMP, 'ready-hash')]);
    check('unquoted # value: render ends with exit code 1', r.code === 1, r.all);
    check('unquoted # value: render says to put it in quotation marks', r.all.includes('quotation marks') && r.all.includes('hashtags'), r.all);
    const d = run(DOCTOR, ['--config', form]);
    check('unquoted # value: the doctor asks to fix it', d.code === 1 && /\[FIX\].*starts with #/.test(d.all), d.all);
  }

  /* 11. A finished form: every copy is "Ready copy", the personal brand's example name included. */
  {
    const r = renderInto('filled', writeForm('filled.yaml', fillForm(example)));
    check('finished form: exit code 0', r.code === 0, r.all);
    check('finished form: nothing open', r.data && r.data.open.length === 0, r.data ? JSON.stringify(r.data.open) : 'no JSON');
    const notReady = r.files.filter(([, text]) => !text.includes('**Ready copy.**')).map(([rel]) => rel);
    check('finished form: every copy says "Ready copy"', r.files.length > 0 && notReady.length === 0, notReady.join(', '));
    check('finished form: it says nothing is left', r.out.includes('Nothing left unfilled'), r.all);
  }

  /* 11b. Without an add-on, the add-on's line never holds Master's own copies back. */
  {
    const r = renderInto('chatpaste', writeForm('chatpaste.yaml', fillForm(example).replace(/^manager_chat_url: .*$/m, 'manager_chat_url: "PASTE-THE-CHAT-ADDRESS"')));
    check('no add-on, manager_chat_url "PASTE...": exit code 0, nothing open', r.code === 0 && r.data && r.data.open.length === 0, r.data ? JSON.stringify(r.data.open) : r.all);
    const notReady = r.files.filter(([, text]) => !text.includes('**Ready copy.**')).map(([rel]) => rel);
    check('no add-on, manager_chat_url "PASTE...": every copy says "Ready copy"', r.files.length > 0 && notReady.length === 0, notReady.join(', '));
  }

  /* 12. One empty line counts once, however many files use it. */
  {
    const form = writeForm('tzs.yaml', example.replace(/^timezone_short: "[^"]*"/m, 'timezone_short: ""'));
    const r = run(RENDER, ['--config', form, '--out', path.join(TMP, 'ready-tzs'), '--quiet']);
    check('one empty line: exit code 1', r.code === 1, r.all);
    check('one empty line: counted once', r.all.includes('NOT FINISHED: 1 line of your form needs filling in.'), r.all);
  }

  /* 13. The add-on folder, when it sits next to the Master folder. */
  const ADDON = path.resolve(ROOT, '..', 'master-live-link');
  if (fs.existsSync(path.join(ADDON, 'tasks')) || fs.existsSync(path.join(ADDON, 'prompts'))) {
    const top = path.join(TMP, 'addon-copy');
    const copy = path.join(top, 'master');
    for (const entry of ['scripts', 'tasks', 'prompts']) fs.cpSync(path.join(ROOT, entry), path.join(copy, entry), { recursive: true });
    fs.copyFileSync(EXAMPLE, path.join(copy, 'master.config.example.yaml'));
    for (const entry of ['tasks', 'prompts']) {
      if (fs.existsSync(path.join(ADDON, entry))) fs.cpSync(path.join(ADDON, entry), path.join(top, 'master-live-link', entry), { recursive: true });
    }
    fs.mkdirSync(path.join(copy, 'my-business'), { recursive: true });
    fs.writeFileSync(path.join(copy, 'my-business', 'master.config.yaml'), fillForm(example));
    const R = path.join(copy, 'scripts', 'render-tasks.mjs');
    const ready = path.join(copy, 'my-business', 'ready', 'master-live-link');

    const a = run(R, ['--from', '../master-live-link'], copy);
    check('add-on: --from renders with exit code 0', a.code === 0, a.all);
    const addonFiles = readAll(ready);
    check('add-on: its ready copies were written', addonFiles.length > 0);
    const left = leftovers(readAll(path.join(copy, 'my-business', 'ready')));
    check('add-on: no placeholder left unfilled', left.length === 0, left.join('\n'));
    // The form says manager_chat_url: "none": the add-on's copies that use it are not ready,
    // Master's own copies are not affected.
    const usesChat = addonFiles.filter(([rel]) => {
      const src = ['tasks', 'prompts'].map((f) => path.join(ADDON, f, path.basename(rel))).find((f) => fs.existsSync(f));
      return src && fs.readFileSync(src, 'utf8').includes('{{MANAGER_CHAT_URL}}');
    });
    check('add-on chat line: the add-on has files that use {{MANAGER_CHAT_URL}}', usesChat.length > 0);
    const notReadyChat = usesChat.filter(([, text]) => text.includes('**Not ready to paste yet:**') && text.includes('"manager_chat_url:"'));
    check('add-on chat line "none": those copies say "Not ready to paste yet" and name the line', notReadyChat.length === usesChat.length, usesChat.map(([r]) => r).join(', '));
    const mainNotReady = readAll(path.join(copy, 'my-business', 'ready')).filter(([rel, text]) => !rel.includes('/') && !text.includes('**Ready copy.**')).map(([rel]) => rel);
    check('add-on chat line "none": Master\'s own copies are still "Ready copy"', mainNotReady.length === 0, mainNotReady.join(', '));
    check('add-on chat line "none": the render names the form line', a.out.includes('manager_chat_url') && a.out.includes('not finished yet'), a.all);
    const formFile = path.join(copy, 'my-business', 'master.config.yaml');
    const filledForm = fs.readFileSync(formFile, 'utf8');
    fs.writeFileSync(formFile, filledForm.replace(/^manager_chat_url: .*$/m, 'manager_chat_url: "PASTE-THE-CHAT-ADDRESS"'));
    const p1 = run(R, ['--json', '--check'], copy);
    let pj = null;
    try { pj = JSON.parse(p1.out); } catch { pj = null; }
    check('add-on chat line "PASTE...": exit code 0, the line is listed once', p1.code === 0 && pj && pj.open.filter((f) => f.key === 'manager_chat_url').length === 1, p1.all);
    fs.writeFileSync(formFile, filledForm.replace(/^manager_chat_url: .*$/m, 'manager_chat_url: "https://chat.test/manager-chat"'));
    const p2 = run(R, ['--from', '../master-live-link'], copy);
    const stillNot = readAll(path.join(copy, 'my-business', 'ready')).filter(([, text]) => !text.includes('**Ready copy.**')).map(([rel]) => rel);
    check('add-on chat line filled in: every copy says "Ready copy"', p2.code === 0 && stillNot.length === 0, stillNot.join(', ') || p2.all);
    fs.writeFileSync(formFile, filledForm.replace(/^manager_chat_url: .*$/m, 'manager_chat_url: "PASTE-THE-CHAT-ADDRESS"'));
    fs.writeFileSync(formFile, filledForm);
    run(R, ['--quiet'], copy);

    const remembered = path.join(copy, 'my-business', 'addons.txt');
    check('add-on: remembered in my-business/addons.txt', fs.existsSync(remembered) && fs.readFileSync(remembered, 'utf8').includes('../master-live-link'));

    const b = run(R, [], copy);
    check('add-on: a plain render still exits 0', b.code === 0, b.all);
    check('add-on: a plain render includes it by itself', readAll(ready).length === addonFiles.length && b.out.includes('Add-ons included'), b.all);
    check('add-on: a plain render removes nothing', !b.out.includes('removed'), b.all);
    const doc = run(path.join(copy, 'scripts', 'doctor.mjs'), [], copy);
    check('add-on: the doctor checks it too', doc.code === 0 && doc.all.includes('Add-ons included'), doc.all);

    fs.unlinkSync(remembered);
    const c = run(R, [], copy);
    check('add-on: found again from the ready copies when addons.txt is gone', c.code === 0 && readAll(ready).length === addonFiles.length, c.all);

    fs.renameSync(path.join(top, 'master-live-link'), path.join(top, 'moved-away'));
    const d = run(R, [], copy);
    check('add-on folder moved away: its ready copies are kept', readAll(ready).length === addonFiles.length, d.all);
    check('add-on folder moved away: a note says so', d.out.includes('is not there now'), d.all);
    fs.renameSync(path.join(top, 'moved-away'), path.join(top, 'master-live-link'));

    const [firstRel] = addonFiles[0];
    const srcTask = ['tasks', 'prompts'].map((f) => path.join(top, 'master-live-link', f, path.basename(firstRel))).find((f) => fs.existsSync(f));
    fs.unlinkSync(srcTask);
    const e = run(R, [], copy);
    check('add-on: a copy whose original was deleted is removed', !fs.existsSync(path.join(ready, path.basename(firstRel))) && e.out.includes('its original no longer exists'), e.all);
  } else {
    process.stdout.write('  skip  add-on checks: no ../master-live-link folder next to this one\n');
  }

  /* 14. Every task file keeps the exact format the render script and the updater rely on. */
  {
    const dirs = [path.join(ROOT, 'tasks'), path.join(ADDON, 'tasks')].filter((d) => fs.existsSync(d));
    const problems = [];
    let count = 0;
    for (const dir of dirs) {
      for (const name of fs.readdirSync(dir).filter((n) => n.endsWith('.md') && n.toLowerCase() !== 'readme.md')) {
        count++;
        const t = fs.readFileSync(path.join(dir, name), 'utf8').replace(/\r\n/g, '\n');
        const fm = /^---\n([\s\S]*?)\n---\n/.exec(t);
        if (!fm) { problems.push(`${name}: no front matter between --- lines at the top`); continue; }
        for (const key of ['name', 'schedule', 'runs_in', 'needs', 'cost']) {
          if (!new RegExp(`^${key}:\\s*\\S`, 'm').test(fm[1])) problems.push(`${name}: front matter has no "${key}:"`);
        }
        const runsIn = /^runs_in:\s*"?([a-z]+)"?\s*$/m.exec(fm[1]);
        if (!runsIn || !['cloud', 'browser'].includes(runsIn[1])) problems.push(`${name}: runs_in must be cloud or browser`);
        const heads = [...t.matchAll(/^## (.+?)\s*$/gm)].map((m) => m[1]);
        const want = ['What it does', 'Before you turn it on', 'The prompt', 'How to check it worked'];
        const order = want.map((h) => heads.indexOf(h));
        if (order.some((i) => i === -1) || order.some((i, k) => k > 0 && i < order[k - 1])) {
          problems.push(`${name}: the four headings are missing or out of order (${heads.join(' / ')})`);
          continue;
        }
        const at = t.search(/^## The prompt\s*$/m);
        const next = t.slice(at + 3).search(/^## /m);
        const section = next === -1 ? t.slice(at) : t.slice(at, at + 3 + next);
        const fences = (section.match(/^```/gm) || []).length;
        if (fences !== 2) problems.push(`${name}: "## The prompt" must hold exactly one fenced box (found ${fences} fence lines)`);
      }
    }
    check(`task format: ${count} task files have the exact format`, count > 0 && problems.length === 0, problems.join('\n'));
  }

  check('nothing was written or changed inside the Master folder', snapshot(ROOT).join('\n') === SNAP_BEFORE);
} catch (err) {
  check(`the test itself ran to the end (${err && err.message})`, false, err && err.stack);
} finally {
  fs.rmSync(TMP, { recursive: true, force: true });
}

process.stdout.write('\n');
if (fail === 0) {
  process.stdout.write(`render and doctor: all ${pass} checks passed\n`);
  process.exit(0);
}
process.stdout.write(`render and doctor: ${fail} of ${pass + fail} checks FAILED\n`);
process.exit(1);
