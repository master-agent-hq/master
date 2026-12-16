#!/usr/bin/env node
/*
 * Master: render-tasks.mjs
 *
 * Turns your form into ready-to-paste prompts.
 *
 *   node scripts/render-tasks.mjs
 *
 * What it does:
 *   1. Reads your form, my-business/master.config.yaml.
 *      If that file does not exist yet, it reads master.config.example.yaml
 *      instead and says so. Those copies are a preview, not for pasting.
 *   2. Fills every {{PLACEHOLDER}} in tasks/*.md and prompts/*.md
 *      (and in your own tasks in my-business/tasks/*.md, if you have any).
 *   3. Writes the filled-in files to my-business/ready/.
 *   4. Lists anything it could not fill and ends with exit code 1.
 *
 * It never changes your form. It writes only into my-business/ready/, and
 * into my-business/addons.txt when you name an add-on with --from (so the
 * add-on is included every time after that). It needs Node 18 or newer and
 * nothing else.
 *
 * Options:
 *   --config <file>   read this form instead of my-business/master.config.yaml
 *   --out <folder>    write the ready copies here instead of my-business/ready
 *   --from <folder>   also render the tasks/ and prompts/ folders found in
 *                     <folder> (an add-on, for example). Can be repeated.
 *                     The folder is remembered in my-business/addons.txt, so
 *                     every later run (and every update) includes it by itself.
 *   --check           fill everything in memory, write nothing
 *   --json            print the result as JSON (for other scripts)
 *   --quiet           print problems only
 *   --help            show this text
 *
 * Exit codes: 0 = everything filled. 1 = something is left unfilled.
 *             2 = the form could not be read.
 */

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));

export const DEFAULT_ROOT = path.resolve(HERE, '..');
export const CONFIG_REL = 'my-business/master.config.yaml';
export const EXAMPLE_REL = 'master.config.example.yaml';
export const READY_REL = 'my-business/ready';
export const OWN_TASKS_REL = 'my-business/tasks';
export const ADDONS_REL = 'my-business/addons.txt';

/** The placeholders this script builds itself, from the list of brands. */
export const COMPUTED = ['BRANDS_BLOCK', 'BRAND_COUNT', 'STORY_SLOTS_BLOCK', 'SYNC_DOCS_BLOCK'];

/**
 * Placeholders that belong to the publisher, not to your form. The publisher fills
 * them in before delivery. If one is still open, the wording below is used,
 * so a prompt never contains an empty blank.
 */
export const SELLER_FALLBACKS = {
  SELLER_SUPPORT_EMAIL: "hello@oyom.ai",
};

/**
 * Lines of the form that only an add-on needs. "none", an empty line or a
 * "PASTE..." word is fine as long as no add-on is used. A ready copy that comes
 * from an add-on folder (--from, or my-business/addons.txt) and uses one of
 * these blanks is marked "Not ready to paste yet" until the line is filled in.
 * Master's own files are never affected by these lines.
 */
export const ADDON_LINES = {
  MANAGER_CHAT_URL: { key: 'manager_chat_url', why: "Live Link needs the address of the Manager's chat" },
};
const ADDON_KEYS = new Set(Object.values(ADDON_LINES).map((l) => l.key));

/** True when an add-on line holds no real value yet (none, empty or PASTE...). */
export function addonLineOpen(name, ctx) {
  if (!(name in ADDON_LINES)) return false;
  const v = ctx.values.get(name);
  return isBlank(v) || isNone(v) || isMarker(v);
}

const PLACEHOLDER_RE = /\{\{([A-Z][A-Z0-9_]*)\}\}/g;
const READY_MARK = '<!-- master:ready-copy';

/* ------------------------------------------------------------------ */
/* 1. A small YAML reader                                              */
/* ------------------------------------------------------------------ */
/*
 * It reads what the form uses: "name: value" lines, nested blocks, lists
 * ("- item"), lists of blocks, quoted text (which may contain : and #),
 * notes after a #, true/false, whole numbers, [a, b] lists and | or >
 * text blocks. It does not try to be a full YAML library.
 */

export class FormError extends Error {
  constructor(message, line) {
    super(line ? `Line ${line}: ${message}` : message);
    this.name = 'FormError';
    this.line = line || null;
    this.plain = message;
  }
}

const isSpace = (c) => c === ' ' || c === '\t';
const isDash = (body) => body === '-' || body.startsWith('- ') || body.startsWith('-\t');

function readQuoted(s, pos, n) {
  const quote = s[pos];
  let out = '';
  for (let i = pos + 1; i < s.length; i++) {
    const c = s[i];
    if (quote === '"') {
      if (c === '\\') {
        const next = s[i + 1];
        if (next === undefined) break;
        if (next === 'n') out += '\n';
        else if (next === 't') out += '\t';
        else out += next;
        i++;
        continue;
      }
      if (c === '"') return { value: out, end: i + 1 };
    } else {
      if (c === "'") {
        if (s[i + 1] === "'") {
          out += "'";
          i++;
          continue;
        }
        return { value: out, end: i + 1 };
      }
    }
    out += c;
  }
  throw new FormError('a quotation mark is opened but not closed on this line.', n);
}

function cutComment(s) {
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '#' && (i === 0 || isSpace(s[i - 1]))) return s.slice(0, i).trim();
  }
  return s.trim();
}

function plainValue(text) {
  let s = text.trim();
  // Curly quotation marks from a word processor: treat them like straight ones.
  if (s.length >= 2 && /^[“‘]/.test(s) && /[”’]$/.test(s)) return s.slice(1, -1);
  if (s === '' || s === '~' || s === 'null') return '';
  if (s === 'true' || s === 'True' || s === 'TRUE') return true;
  if (s === 'false' || s === 'False' || s === 'FALSE') return false;
  if (/^-?\d{1,15}$/.test(s) && !/^-?0\d/.test(s)) return Number(s);
  return s;
}

function parseFlowList(s, n) {
  const items = [];
  let i = 1;
  const skip = () => {
    while (i < s.length && isSpace(s[i])) i++;
  };
  skip();
  if (s[i] === ']') return { value: items, end: i + 1 };
  for (;;) {
    skip();
    if (i >= s.length) break;
    if (s[i] === '"' || s[i] === "'") {
      const q = readQuoted(s, i, n);
      items.push(q.value);
      i = q.end;
    } else {
      let j = i;
      while (j < s.length && s[j] !== ',' && s[j] !== ']') j++;
      items.push(plainValue(s.slice(i, j)));
      i = j;
    }
    skip();
    if (s[i] === ',') {
      i++;
      continue;
    }
    if (s[i] === ']') return { value: items, end: i + 1 };
    break;
  }
  throw new FormError('a list in square brackets is opened but not closed with ].', n);
}

function parseToken(s, n) {
  const c = s[0];
  if (c === '"' || c === "'") {
    const q = readQuoted(s, 0, n);
    const tail = s.slice(q.end).trim();
    if (tail && !tail.startsWith('#')) {
      throw new FormError(
        'there is text after the closing quotation mark. Keep the whole value between one pair of quotation marks.',
        n,
      );
    }
    return { value: q.value };
  }
  if (c === '[') {
    const f = parseFlowList(s, n);
    const tail = s.slice(f.end).trim();
    if (tail && !tail.startsWith('#')) throw new FormError('there is text after the closing ].', n);
    return { value: f.value };
  }
  if (c === '{') {
    if (/^\{\s*\}$/.test(cutComment(s))) return { value: {} };
    throw new FormError('curly brackets are not used in this form. Write each "name: value" on its own line.', n);
  }
  const plain = cutComment(s);
  const block = /^([|>])[+-]?$/.exec(plain);
  if (block) return { block: block[1] };
  return { value: plainValue(plain) };
}

function splitKey(s, n) {
  if (s[0] === '"' || s[0] === "'") {
    const q = readQuoted(s, 0, n);
    const m = /^\s*:(\s+|$)/.exec(s.slice(q.end));
    if (!m) return null;
    return { key: q.value, rest: s.slice(q.end + m[0].length).trim() };
  }
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '#' && (i === 0 || isSpace(s[i - 1]))) return null;
    if (c === ':' && (i + 1 === s.length || isSpace(s[i + 1]))) {
      const key = s.slice(0, i).trim();
      if (!key) return null;
      return { key, rest: s.slice(i + 1).trim() };
    }
  }
  return null;
}

/** Where parseYaml keeps the lines whose value starts with # (read as a note, so empty). */
export const HASH_ONLY = Symbol('hashOnly');

class Parser {
  constructor(text) {
    this.lines = String(text).replace(/^﻿/, '').split(/\r?\n/);
    this.i = 0;
    this.pending = null;
    this.hashOnly = [];
  }

  /** A value that starts with # is a note in this form, so it reads as empty. Remember it. */
  noteHash(key, rest, n) {
    if (rest.startsWith('#')) this.hashOnly.push({ key, raw: rest, line: n });
  }

  peek() {
    if (this.pending) return this.pending;
    while (this.i < this.lines.length) {
      const raw = this.lines[this.i];
      const m = /^([ \t]*)(.*)$/.exec(raw);
      const body = m[2].replace(/\s+$/, '');
      if (body === '' || body.startsWith('#')) {
        this.i++;
        continue;
      }
      if (m[1].includes('\t')) {
        throw new FormError('this line starts with a Tab. Use spaces only, like the lines around it.', this.i + 1);
      }
      return { n: this.i + 1, indent: m[1].length, body };
    }
    return null;
  }

  take() {
    const line = this.peek();
    if (this.pending) this.pending = null;
    else this.i++;
    return line;
  }

  parseBlock(indent) {
    const line = this.peek();
    return isDash(line.body) ? this.parseSeq(indent) : this.parseMap(indent);
  }

  parseMap(indent) {
    const obj = {};
    for (;;) {
      const line = this.peek();
      if (!line || line.indent < indent) break;
      if (line.indent > indent) {
        throw new FormError(
          'this line starts with more spaces than the line above it expects. Line it up with the lines of the same kind.',
          line.n,
        );
      }
      if (isDash(line.body)) break;
      const kv = splitKey(line.body, line.n);
      if (!kv) {
        throw new FormError('I expected "name: value" here. Is the colon missing, or the space after it?', line.n);
      }
      this.take();
      if (Object.prototype.hasOwnProperty.call(obj, kv.key)) {
        throw new FormError(`the name "${kv.key}" appears twice in the same block. Keep one of them.`, line.n);
      }
      this.noteHash(kv.key, kv.rest, line.n);
      obj[kv.key] = this.parseValue(kv.rest, line, indent);
    }
    return obj;
  }

  parseValue(rest, line, indent) {
    if (rest === '') {
      const next = this.peek();
      if (next && next.indent > indent) return this.parseBlock(next.indent);
      if (next && next.indent === indent && isDash(next.body)) return this.parseSeq(indent);
      return '';
    }
    const tok = parseToken(rest, line.n);
    if (tok.block) return this.readTextBlock(indent, tok.block);
    return tok.value;
  }

  parseSeq(indent) {
    const arr = [];
    for (;;) {
      const line = this.peek();
      if (!line || line.indent < indent) break;
      if (line.indent > indent) {
        throw new FormError(
          'this line starts with more spaces than the list item above it expects. Line it up with the item above.',
          line.n,
        );
      }
      if (!isDash(line.body)) break;
      this.take();
      const after = line.body.slice(1);
      const rest = after.trim();
      const offset = 1 + (after.length - after.replace(/^[ \t]+/, '').length);
      if (rest === '') {
        const next = this.peek();
        if (next && next.indent > indent) arr.push(this.parseBlock(next.indent));
        else arr.push('');
        continue;
      }
      if (splitKey(rest, line.n)) {
        this.pending = { n: line.n, indent: indent + offset, body: rest };
        arr.push(this.parseMap(indent + offset));
        continue;
      }
      this.noteHash('(a list item)', rest, line.n);
      const tok = parseToken(rest, line.n);
      if (tok.block) throw new FormError('a text block (| or >) cannot start right after a dash. Put it under a name.', line.n);
      arr.push(tok.value);
    }
    return arr;
  }

  readTextBlock(parentIndent, style) {
    const out = [];
    let blockIndent = null;
    while (this.i < this.lines.length) {
      const raw = this.lines[this.i];
      if (raw.trim() === '') {
        out.push('');
        this.i++;
        continue;
      }
      const ind = raw.length - raw.replace(/^[ \t]+/, '').length;
      if (ind <= parentIndent) break;
      if (blockIndent === null) blockIndent = ind;
      out.push(raw.slice(Math.min(ind, blockIndent)).replace(/\s+$/, ''));
      this.i++;
    }
    while (out.length && out[out.length - 1] === '') out.pop();
    if (style === '|') return out.join('\n');
    return out
      .join('\n')
      .split(/\n{2,}/)
      .map((para) => para.replace(/\n/g, ' '))
      .join('\n');
  }
}

/** Reads the text of a form and returns it as plain objects, lists and values. */
export function parseYaml(text) {
  const p = new Parser(text);
  let first = p.peek();
  if (first && first.body === '---') {
    p.take();
    first = p.peek();
  }
  if (!first) return {};
  const value = p.parseBlock(first.indent);
  const rest = p.peek();
  if (rest) {
    throw new FormError(
      'I could not fit this line into the form. Check the spaces at its start: it should line up with the lines of the same kind above it.',
      rest.n,
    );
  }
  if (value && typeof value === 'object') {
    Object.defineProperty(value, HASH_ONLY, { value: p.hashOnly, enumerable: false });
  }
  return value;
}

/* ------------------------------------------------------------------ */
/* 2. Finding and reading the form                                     */
/* ------------------------------------------------------------------ */

const rel = (root, file) => path.relative(root, file).split(path.sep).join('/') || '.';

/**
 * Finds the form. Order: the path given, then my-business/master.config.yaml,
 * then the example. Returns { config, file, usedExample, example }.
 * "example" is the parsed example form (or null), used to spot values that
 * were never changed.
 */
export function loadConfig(root = DEFAULT_ROOT, explicit = null) {
  const exampleFile = path.join(root, EXAMPLE_REL);
  const ownFile = explicit ? path.resolve(explicit) : path.join(root, CONFIG_REL);
  let file = ownFile;
  let usedExample = false;
  if (!fs.existsSync(ownFile)) {
    if (explicit) throw new FormError(`I could not find the form you named: ${explicit}`);
    if (!fs.existsSync(exampleFile)) {
      throw new FormError(
        `I found neither ${CONFIG_REL} nor ${EXAMPLE_REL}. Run this from inside the Master folder.`,
      );
    }
    file = exampleFile;
    usedExample = true;
  }
  const config = readForm(file);
  let example = null;
  if (!usedExample && fs.existsSync(exampleFile) && path.resolve(exampleFile) !== path.resolve(file)) {
    try {
      example = readForm(exampleFile);
    } catch {
      example = null;
    }
  }
  return { config, file, usedExample, example, fileRel: rel(root, file) };
}

function readForm(file) {
  let text;
  try {
    text = fs.readFileSync(file, 'utf8');
  } catch (err) {
    throw new FormError(`I could not open ${file}: ${err.message}`);
  }
  const value = parseYaml(text);
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new FormError('the form should be a list of "name: value" lines. It looks like something else.');
  }
  return value;
}

/* ------------------------------------------------------------------ */
/* 3. Making sense of the values                                       */
/* ------------------------------------------------------------------ */

const isBlank = (v) => v === undefined || v === null || (typeof v === 'string' && v.trim() === '');
const isScalar = (v) => ['string', 'number', 'boolean'].includes(typeof v);
const str = (v) => (isBlank(v) ? '' : String(v).trim());

/** True for a value that still holds one of the example's "fill me in" words. */
export function isMarker(v) {
  return typeof v === 'string' && /^(PASTE|YOUR|EXAMPLE)([-_ ]|$)/.test(v.trim());
}

/** True for a value that only says "there is none". */
export function isNone(v) {
  return typeof v === 'string' && /^(none|no|n\/a|-)$/i.test(v.trim());
}

/**
 * Accepts a document id or the whole address from the browser's address bar
 * and returns the id. Returns '' when an address was given but holds no id.
 */
export function extractId(value) {
  const s = str(value);
  if (!s) return '';
  if (isMarker(s) || isNone(s) || s.toLowerCase() === 'shared') return s;
  if (!/[/?]/.test(s)) return s;
  const m =
    /\/d\/([A-Za-z0-9_-]{6,})/.exec(s) ||
    /\/folders\/([A-Za-z0-9_-]{6,})/.exec(s) ||
    /[?&]id=([A-Za-z0-9_-]{6,})/.exec(s);
  return m ? m[1] : '';
}

const TYPE_WORDS = {
  website: 'a website or product business',
  shop: 'an affiliate or shop content account',
  local: 'a local-content app or account',
  personal: 'a personal account',
};

/** Returns website, shop, local or personal, or null when the word is not one of those. */
export function canonType(value) {
  const s = str(value).toLowerCase();
  if (!s) return null;
  if (s.includes('personal')) return 'personal';
  if (s.includes('local')) return 'local';
  if (s.includes('affiliate') || s.includes('shop')) return 'shop';
  if (s.includes('website') || s.includes('product') || s.includes('site')) return 'website';
  return null;
}

/** Returns schedule, prepare or never, or null when the word is not one of those. */
export function canonAutomation(value) {
  const s = str(value).toLowerCase().replace(/[_\s]+/g, '-');
  if (s === 'never') return 'never';
  if (s === 'prepare' || s === 'prepare-only') return 'prepare';
  if (s === 'schedule') return 'schedule';
  return null;
}

const LEVEL = { never: 0, prepare: 1, schedule: 2 };

/** Reads "8:45 AM", "8:45am", "8 AM" or "20:45". Returns { minutes, label } or null. */
export function parseTime(value) {
  const s = str(value);
  let m = /^(\d{1,2})(?::(\d{2}))?\s*([AaPp])\.?\s*[Mm]\.?$/.exec(s);
  if (m) {
    let h = Number(m[1]);
    const min = Number(m[2] || 0);
    if (h < 1 || h > 12 || min > 59) return null;
    const pm = m[3].toLowerCase() === 'p';
    const h24 = (h % 12) + (pm ? 12 : 0);
    return { minutes: h24 * 60 + min, label: `${h}:${String(min).padStart(2, '0')} ${pm ? 'PM' : 'AM'}`, h12: h, min, pm };
  }
  m = /^(\d{1,2}):(\d{2})$/.exec(s);
  if (m) {
    const h24 = Number(m[1]);
    const min = Number(m[2]);
    if (h24 > 23 || min > 59) return null;
    const pm = h24 >= 12;
    const h = h24 % 12 === 0 ? 12 : h24 % 12;
    return { minutes: h24 * 60 + min, label: `${h}:${String(min).padStart(2, '0')} ${pm ? 'PM' : 'AM'}`, h12: h, min, pm };
  }
  return null;
}

function slug(value) {
  return str(value)
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '')
    .slice(0, 16);
}

function asList(value) {
  if (Array.isArray(value)) return value;
  if (isBlank(value)) return [];
  if (typeof value === 'string') {
    return value
      .split(/[,;]/)
      .map((x) => x.trim())
      .filter(Boolean);
  }
  return [value];
}

function joinNames(names) {
  if (names.length <= 1) return names.join('');
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

/** Brand lines that the brands block prints in a fixed place. Anything else is printed after them. */
const KNOWN_BRAND_KEYS = new Set([
  'name', 'short_name', 'type', 'about', 'website', 'automation', 'chrome_profile', 'accounts',
  'style_notes', 'feed_post_times', 'stories_per_day', 'stories_on', 'facts_from', 'hashtags',
  'research_sheet_id', 'sync_doc_id', 'notes',
]);

/**
 * Turns the raw form into tidy data and a list of findings.
 * Each finding: { level, key, text } with level
 *   unfilled = a prompt cannot be completed without it (render ends with code 1)
 *   fix      = wrong or impossible value (the doctor asks you to fix it)
 *   todo     = still holds an example value
 *   note     = worth knowing, nothing to do
 */
export function normalize(config, opts = {}) {
  const findings = [];
  const add = (level, key, text) => findings.push({ level, key, text });
  const example = opts.example || null;

  /* ---- values that start with #, which the form reads as a note ---- */
  for (const h of config[HASH_ONLY] || []) {
    const shown = h.raw.length > 50 ? `${h.raw.slice(0, 47)}...` : h.raw;
    const fixed = h.key === '(a list item)' ? `- "${shown}"` : `${h.key}: "${shown}"`;
    add(
      'unfilled',
      'form',
      `Line ${h.line}: ${h.key === '(a list item)' ? 'a list item' : `"${h.key}"`} starts with #, and a # starts a note in this form, so the line was read as empty. Put the value in quotation marks: ${fixed}`,
    );
  }

  /* ---- story slots ---- */
  const slots = [];
  const rawSlots = asList(config.story_slots);
  rawSlots.forEach((raw, i) => {
    const value = raw && typeof raw === 'object' ? raw.time : raw;
    const t = parseTime(value);
    if (!t) {
      add('fix', 'story_slots', `Story slot ${i + 1} ("${str(value)}") is not a time I can read. Write it like "8:45 AM".`);
      return;
    }
    if (slots.some((x) => x.minutes === t.minutes)) {
      add('fix', 'story_slots', `The story slot ${t.label} is listed twice. Keep one.`);
      return;
    }
    slots.push(t);
  });
  slots.sort((a, b) => a.minutes - b.minutes);
  for (const s of slots) {
    const base = `${s.h12}-${String(s.min).padStart(2, '0')}`;
    const clash = slots.some((o) => o !== s && o.h12 === s.h12 && o.min === s.min);
    s.prefix = clash ? `${base}${s.pm ? 'pm' : 'am'}` : base;
  }

  /* ---- the shared Sync Doc, if there is one ---- */
  const sharedRaw = config.shared_sync_doc_id;
  const sharedId = isBlank(sharedRaw) || isNone(sharedRaw) ? '' : extractId(sharedRaw);
  if (!isBlank(sharedRaw) && !isNone(sharedRaw) && !sharedId) {
    add('fix', 'shared_sync_doc_id', 'The shared Sync Doc line holds an address without a document id. Paste the address from the browser again, or just the id.');
  }

  /* ---- brands ---- */
  const brands = [];
  const rawBrands = Array.isArray(config.brands) ? config.brands : [];
  if (!Array.isArray(config.brands) || rawBrands.length === 0) {
    add('unfilled', 'brands', 'The form has no brands. Add at least one block under "brands:".');
  }
  const seenShort = new Map();
  rawBrands.forEach((raw, i) => {
    const n = i + 1;
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      add('fix', `brands[${n}]`, `Brand ${n} is not a block of "name: value" lines. Compare it with the example.`);
      return;
    }
    const name = str(raw.name);
    const label = name || `brand ${n}`;
    const where = `brands[${n}]`;
    if (!name) add('unfilled', `${where}.name`, `Brand ${n} has no name. Fill in its "name:" line.`);

    let short = slug(raw.short_name) || slug(name) || `brand${n}`;
    if (!isBlank(raw.short_name) && slug(raw.short_name) !== str(raw.short_name)) {
      add('note', `${where}.short_name`, `${label}: the short name is used in file names, so I write it as "${short}" (small letters and numbers only).`);
    }
    if (seenShort.has(short)) {
      add('fix', `${where}.short_name`, `${label} and ${seenShort.get(short)} have the same short name ("${short}"). File names would mix them up. Give each its own.`);
      short = `${short}${n}`;
    }
    seenShort.set(short, label);

    const type = canonType(raw.type);
    if (isBlank(raw.type)) add('fix', `${where}.type`, `${label}: the "type:" line is empty. Write website, shop, local or personal.`);
    else if (!type) add('fix', `${where}.type`, `${label}: I do not know the type "${str(raw.type)}". Write website, shop, local or personal.`);

    let automation = canonAutomation(raw.automation);
    if (isBlank(raw.automation)) {
      add('fix', `${where}.automation`, `${label}: the "automation:" line is empty. Write schedule, prepare or never. Until then I treat it as prepare: nothing is scheduled for it.`);
      automation = 'prepare';
    } else if (!automation) {
      add('fix', `${where}.automation`, `${label}: I do not know the automation level "${str(raw.automation)}". Write schedule, prepare or never. Until then I treat it as prepare: nothing is scheduled for it.`);
      automation = 'prepare';
    }
    if (type === 'personal' && automation !== 'never') {
      add('fix', `${where}.automation`, `${label} is a personal account, and a personal account is never automated. Set "automation: never". I treat it as never in every prompt.`);
      automation = 'never';
    }

    const accounts = [];
    const rawAccounts = Array.isArray(raw.accounts) ? raw.accounts : [];
    if (!Array.isArray(raw.accounts) || rawAccounts.length === 0) {
      add('fix', `${where}.accounts`, `${label} has no accounts listed. Add at least one "- platform:" and "handle:" pair under "accounts:".`);
    }
    rawAccounts.forEach((acc, j) => {
      if (!acc || typeof acc !== 'object' || Array.isArray(acc)) {
        add('fix', `${where}.accounts[${j + 1}]`, `${label}: account ${j + 1} should be a "- platform:" line followed by a "handle:" line.`);
        return;
      }
      const platform = str(acc.platform);
      const handle = str(acc.handle);
      if (!platform || !handle) {
        add('fix', `${where}.accounts[${j + 1}]`, `${label}: account ${j + 1} needs both a platform and a handle.`);
      }
      let level = automation;
      if (!isBlank(acc.automation)) {
        const own = canonAutomation(acc.automation);
        if (!own) {
          add('fix', `${where}.accounts[${j + 1}].automation`, `${label}, ${platform || 'account ' + (j + 1)}: I do not know the automation level "${str(acc.automation)}". Write schedule, prepare or never.`);
          level = LEVEL[automation] > LEVEL.prepare ? 'prepare' : automation;
        } else if (LEVEL[own] > LEVEL[automation]) {
          add('fix', `${where}.accounts[${j + 1}].automation`, `${label}, ${platform}: an account can be more careful than its brand, never less. The brand is "${automation}", so this account stays "${automation}".`);
        } else {
          level = own;
        }
      }
      accounts.push({ platform: platform || 'platform not given', handle: handle || 'handle not given', automation: level, notes: str(acc.notes) });
      if (isMarker(handle) || /\.example$/i.test(handle)) {
        add('todo', `${where}.accounts[${j + 1}].handle`, `${label}: the ${platform || 'account'} handle still looks like the example ("${handle}").`);
      }
    });

    const profile = str(raw.chrome_profile);
    if (automation !== 'never' && (!profile || isNone(profile))) {
      add('fix', `${where}.chrome_profile`, `${label}: write the name of the Chrome profile where its accounts are signed in ("chrome_profile:"). The browser tasks need it.`);
    }
    if (automation === 'never' && profile && !isNone(profile)) {
      add('note', `${where}.chrome_profile`, `${label} is "automation: never", so it should be signed in to no Chrome profile that has an AI extension. I write "none" in the prompts.`);
    }

    let stories = 0;
    if (!isBlank(raw.stories_per_day)) {
      const num = Number(raw.stories_per_day);
      if (!Number.isInteger(num) || num < 0 || num > 48) {
        add('fix', `${where}.stories_per_day`, `${label}: "stories_per_day" should be a whole number, 0 or more.`);
      } else stories = num;
    }

    const syncRaw = raw.sync_doc_id;
    const usesShared = str(syncRaw).toLowerCase() === 'shared';
    let syncId = '';
    if (isBlank(syncRaw)) {
      add('unfilled', `${where}.sync_doc_id`, `The Sync Doc of ${label}: its "sync_doc_id:" line is empty. Paste the document's id there (step 4 of the quickstart), or write shared.`);
    } else if (usesShared) {
      if (!sharedId) {
        add('unfilled', 'shared_sync_doc_id', `${label} says "sync_doc_id: shared", but the line "shared_sync_doc_id:" near the top of the form holds no document id.`);
      }
      syncId = sharedId;
    } else {
      syncId = extractId(syncRaw);
      if (!syncId) {
        add('fix', `${where}.sync_doc_id`, `${label}: the Sync Doc line holds an address without a document id. Paste the address from the browser again, or just the id.`);
        syncId = str(syncRaw);
      }
    }
    if (isMarker(syncId)) {
      add('todo', `${where}.sync_doc_id`, `The Sync Doc of ${label} is not filled in yet (step 4 of the quickstart).`);
    }

    if (isBlank(raw.about)) add('fix', `${where}.about`, `${label}: the "about:" line is empty. One or two sentences on what it is and who it is for.`);
    if (isBlank(raw.style_notes)) add('fix', `${where}.style_notes`, `${label}: the "style_notes:" line is empty. A few words on how its content should look and sound.`);
    if (isBlank(raw.feed_post_times)) add('fix', `${where}.feed_post_times`, `${label}: the "feed_post_times:" line is empty. Write the usual times, or "none".`);

    if (example && Array.isArray(example.brands)) {
      const twin = example.brands.find((b) => b && str(b.name) === name);
      if (twin && name && canonType(twin.type) === 'personal') {
        // The example's personal account has a plain, generic name. Keeping it is fine.
        add('note', `${where}.name`, `"${name}" is the name the example uses for a personal account. That is fine to keep; change it if you call it something else.`);
      } else if (twin && name) {
        add('todo', `${where}.name`, `"${name}" is one of the example's made-up brands. Replace this block with one of your own, or delete it.`);
      }
    }
    for (const key of ['website', 'research_sheet_id']) {
      if (isMarker(raw[key]) || /\.example(\/|$)/i.test(str(raw[key]))) {
        add('todo', `${where}.${key}`, `${label}: "${key}" still holds the example's value.`);
      }
    }

    const extras = [];
    for (const [key, value] of Object.entries(raw)) {
      if (KNOWN_BRAND_KEYS.has(key) || !isScalar(value) || isBlank(value)) continue;
      extras.push({ label: key.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase()), value: str(value) });
    }

    brands.push({
      index: n,
      name: label,
      short,
      type,
      typeRaw: str(raw.type),
      typeWords: type ? TYPE_WORDS[type] : str(raw.type) || 'not given',
      about: str(raw.about),
      website: isNone(raw.website) ? '' : str(raw.website),
      automation,
      profile: automation === 'never' || isNone(profile) ? '' : profile,
      accounts,
      style: str(raw.style_notes),
      feedTimes: isNone(raw.feed_post_times) ? '' : str(raw.feed_post_times),
      stories,
      storiesOn: isNone(raw.stories_on) ? '' : str(raw.stories_on),
      factsFrom: str(raw.facts_from),
      hashtags: isNone(raw.hashtags) ? '' : str(raw.hashtags),
      researchSheet: isNone(raw.research_sheet_id) ? '' : extractId(raw.research_sheet_id),
      syncId,
      usesShared,
      notes: str(raw.notes),
      extras,
      raw,
    });
  });

  /* ---- who gets which story slot ---- */
  const plan = planSlots(brands, slots);
  const totalStories = brands.reduce((sum, b) => sum + b.stories, 0);
  if (slots.length === 0 && totalStories > 0) {
    add('fix', 'story_slots', 'Brands have stories planned, but "story_slots:" lists no times.');
  } else if (totalStories > slots.length) {
    add('note', 'story_slots', `${totalStories} stories a day are planned for ${slots.length} slots. The extra cards are marked "spare, post any time". Add slots or lower "stories_per_day" if you want every card to have a time.`);
  } else if (totalStories < slots.length && totalStories > 0) {
    add('note', 'story_slots', `${totalStories} stories a day are planned for ${slots.length} slots, so ${slots.length - totalStories} of your slots stay free. That is fine. Remove the slots you do not use from the list on your phone too.`);
  }

  return { brands, slots, plan, sharedId, findings };
}

/**
 * The usual order: which brand's story goes into which slot.
 * Each brand's stories are spread over the day as evenly as the slots allow.
 */
export function planSlots(brands, slots) {
  const S = slots.length;
  const withStories = brands.filter((b) => b.stories > 0);
  const total = withStories.reduce((sum, b) => sum + b.stories, 0);
  const counts = new Map();
  if (S === 0 || total === 0) {
    return { rows: slots.map((slot) => ({ slot, brand: null, number: 0 })), spare: new Map(withStories.map((b) => [b, b.stories])) };
  }
  if (total <= S) {
    withStories.forEach((b) => counts.set(b, b.stories));
  } else {
    // More stories than slots: share the slots in proportion, at least one each where possible.
    const shares = withStories.map((b) => ({ b, exact: (b.stories * S) / total }));
    shares.forEach((x) => (x.n = Math.floor(x.exact)));
    let left = S - shares.reduce((sum, x) => sum + x.n, 0);
    const byNeed = [...shares].sort((x, y) => {
      const emptyFirst = (x.n === 0 ? 0 : 1) - (y.n === 0 ? 0 : 1);
      if (emptyFirst !== 0) return emptyFirst;
      return y.exact - y.n - (x.exact - x.n);
    });
    for (const x of byNeed) {
      if (left <= 0) break;
      x.n += 1;
      left -= 1;
    }
    shares.forEach((x) => counts.set(x.b, Math.min(x.n, x.b.stories)));
  }
  const cards = [];
  withStories.forEach((b, order) => {
    const c = counts.get(b) || 0;
    for (let k = 0; k < c; k++) cards.push({ b, k, pos: ((k + 0.5) * S) / c, order });
  });
  cards.sort((x, y) => x.pos - y.pos || x.order - y.order);
  const T = cards.length;
  const rows = slots.map((slot) => ({ slot, brand: null, number: 0 }));
  cards.forEach((card, j) => {
    const index = Math.min(S - 1, Math.floor(((j + 0.5) * S) / T));
    rows[index] = { slot: slots[index], brand: card.b, number: card.k + 1 };
  });
  const spare = new Map();
  withStories.forEach((b) => {
    const extra = b.stories - (counts.get(b) || 0);
    if (extra > 0) spare.set(b, extra);
  });
  return { rows, spare };
}

/* ------------------------------------------------------------------ */
/* 4. The blocks built from the list of brands                         */
/* ------------------------------------------------------------------ */

const AUTOMATION_WORDS = {
  schedule:
    "schedule. The Builder may schedule this brand's feed posts, and only inside a standing OK from the CEO. The CEO posts its stories.",
  prepare:
    "prepare. The AIs make this brand's files and captions. The CEO posts and schedules everything. The Builder may read its numbers for the scoreboard and does nothing else in its accounts.",
  never:
    "never. PREPARE ONLY. The AIs make this brand's files and captions and save them where the CEO can reach them. No AI posts, schedules, comments, replies, follows, reads numbers, changes a setting or opens this brand's accounts, and no standing OK changes that. The CEO posts.",
};

function accountText(acc, brand) {
  let text = `${acc.platform} ${acc.handle}`;
  if (brand.automation === 'never') return text;
  if (acc.automation !== brand.automation) {
    text += acc.automation === 'never'
      ? ' (never touched by an AI: the CEO does everything on this account)'
      : ' (prepare only on this account: the CEO posts there)';
  }
  if (acc.notes) text += ` (${acc.notes})`;
  return text;
}

export function brandsBlock(data) {
  if (data.brands.length === 0) return 'No brands are listed in the form yet.';
  const out = [];
  for (const b of data.brands) {
    out.push(`${b.index}. ${b.name}`);
    out.push(`   - Kind: ${b.typeWords}`);
    if (b.about) out.push(`   - What it is: ${b.about}`);
    if (b.website) out.push(`   - Website: ${b.website}`);
    out.push(`   - Automation: ${AUTOMATION_WORDS[b.automation]}`);
    out.push(
      b.automation === 'never'
        ? "   - Browser profile: none. Its accounts are signed in on the CEO's phone only."
        : `   - Browser profile: ${b.profile || 'not given yet'}`,
    );
    const accountsLabel = b.automation === 'never' ? 'Accounts (for the captions only, never opened by an AI)' : 'Accounts';
    out.push(`   - ${accountsLabel}: ${b.accounts.length ? b.accounts.map((a) => accountText(a, b)).join('; ') : 'none listed yet'}`);
    out.push(`   - Feed post times: ${b.feedTimes || 'none fixed. Suggest a time with each piece.'}`);
    if (b.stories > 0) {
      out.push(`   - Stories: ${b.stories} a day${b.storiesOn ? `, for ${b.storiesOn}` : ''}. The CEO posts every story.`);
    } else {
      out.push('   - Stories: none planned. Make a card only when the plan or the CEO asks for one.');
    }
    if (b.style) out.push(`   - Style notes: ${b.style}`);
    if (b.factsFrom) out.push(`   - Facts come from: ${b.factsFrom}`);
    if (b.researchSheet) {
      out.push(
        isMarker(b.researchSheet)
          ? '   - Research sheet: NOT FILLED IN YET. Ask the CEO for it before you use any product fact.'
          : `   - Research sheet: document id ${b.researchSheet}`,
      );
    }
    if (b.hashtags) out.push(`   - Usual hashtags: ${b.hashtags}`);
    if (b.notes) out.push(`   - Notes: ${b.notes}`);
    for (const extra of b.extras) out.push(`   - ${extra.label}: ${extra.value}`);
    out.push(`   - Short name in file names: ${b.short}`);
  }
  return out.join('\n');
}

export function storySlotsBlock(data) {
  const { slots, plan, brands } = data;
  if (slots.length === 0) return 'No story slots are set in the form. No story times are planned.';
  const out = [];
  for (const row of plan.rows) {
    if (row.brand) {
      out.push(`- ${row.slot.label}: ${row.brand.name}, story ${row.number}. File name starts "${row.slot.prefix} ${row.brand.short} ${row.number}".`);
    } else {
      out.push(`- ${row.slot.label}: free. No story is planned for this slot.`);
    }
  }
  const perBrand = brands.filter((b) => b.stories > 0).map((b) => `${b.name} ${b.stories}`);
  out.push(
    `That is ${slots.length} fixed ${slots.length === 1 ? 'slot' : 'slots'} a day. Stories a day by brand: ${perBrand.length ? perBrand.join(', ') : 'none'}.`,
  );
  if (plan.spare.size > 0) {
    const spare = [...plan.spare.entries()].map(([b, n]) => `${b.name} ${n}`);
    out.push(`More stories are planned than there are slots. These extra cards are "spare, post any time": ${spare.join(', ')}.`);
  }
  out.push(
    'This is the usual order. If a brand has no card on a day, its slot stays free that day. Extra cards are "spare, post any time". The times never move and no new time is ever added.',
  );
  return out.join('\n');
}

export function syncDocsBlock(data) {
  if (data.brands.length === 0) return 'No Sync Docs yet: the form has no brands.';
  const groups = [];
  for (const b of data.brands) {
    // Brands that name the same real document share it, whether or not the form says "shared".
    const real = b.syncId && !isMarker(b.syncId);
    const key = real ? `id:${b.syncId}` : b.usesShared ? 'shared:open' : `own:${b.index}`;
    let g = groups.find((x) => x.key === key);
    if (!g) {
      g = { key, id: b.syncId, shared: b.usesShared, brands: [] };
      groups.push(g);
    }
    g.brands.push(b.name);
    if (g.brands.length > 1) g.shared = true;
  }
  const out = [];
  let open = false;
  groups.forEach((g, i) => {
    let idText;
    if (!g.id) {
      idText = 'NOT FILLED IN YET';
      open = true;
    } else if (isMarker(g.id)) {
      idText = `NOT FILLED IN YET (the form still says ${g.id})`;
      open = true;
    } else {
      idText = g.id;
    }
    if (g.shared) {
      const many = g.brands.length > 1;
      out.push(
        `${i + 1}. Sync Doc shared by ${joinNames(g.brands)}: document id ${idText}.${many ? " In this doc every message starts with the brand's name." : ''}`,
      );
    } else {
      out.push(`${i + 1}. Sync Doc of ${g.brands[0]}: document id ${idText}`);
    }
  });
  const n = groups.length;
  out.push(
    n === 1
      ? 'That is 1 Sync Doc.'
      : `That is ${n} Sync Docs. A note about all brands together goes in the first one.`,
  );
  if (open) {
    out.push(
      'Where an id is not filled in yet: do not guess one and do not create a document. Tell the CEO which Sync Doc line of the form is empty, and stop the work that needs that doc.',
    );
  }
  return out.join('\n');
}

/* ------------------------------------------------------------------ */
/* 5. Every placeholder and its value                                  */
/* ------------------------------------------------------------------ */

const ID_KEYS = new Set(['content_folder_id', 'calendar_sheet_id', 'scoreboard_sheet_id', 'shared_sync_doc_id']);

function flatten(prefix, value, values, blanks) {
  if (isScalar(value)) {
    if (isBlank(value)) blanks.add(prefix);
    else values.set(prefix, typeof value === 'string' ? value.trim() : String(value));
    return;
  }
  if (Array.isArray(value)) {
    if (value.every(isScalar)) {
      const text = value.map((v) => String(v).trim()).filter(Boolean).join(', ');
      if (text) values.set(prefix, text);
      else blanks.add(prefix);
    }
    return;
  }
  if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) flatten(`${prefix}_${toUpper(k)}`, v, values, blanks);
    return;
  }
  blanks.add(prefix);
}

const toUpper = (key) => String(key).trim().replace(/[^A-Za-z0-9]+/g, '_').toUpperCase();
const toLower = (name) => name.toLowerCase();

/**
 * Builds everything the prompts can ask for.
 * Returns { values: Map, blanks: Set, data, findings, usedExample }.
 */
export function buildContext(config, opts = {}) {
  const data = normalize(config, opts);
  const findings = [...data.findings];
  const values = new Map();
  const blanks = new Set();

  for (const [key, value] of Object.entries(config)) {
    if (key === 'brands') continue;
    const name = toUpper(key);
    if (ID_KEYS.has(key) && isScalar(value) && !isBlank(value)) {
      const id = extractId(value);
      if (!id) {
        findings.push({ level: 'fix', key, text: `"${key}" holds an address without a document id. Paste the address from the browser again, or just the id.` });
        values.set(name, String(value).trim());
      } else values.set(name, id);
      continue;
    }
    flatten(name, value, values, blanks);
  }

  if (!opts.usedExample) {
    for (const [key, value] of Object.entries(config)) {
      if (key !== 'brands' && !ADDON_KEYS.has(key) && isMarker(value)) {
        findings.push({ level: 'todo', key, text: `"${key}" still holds the example's words (${String(value).trim()}).` });
      }
    }
  }

  // Older prompts may ask for one brand by its number, for example BRAND_1_NAME.
  for (const b of data.brands) {
    const p = `BRAND_${b.index}_`;
    values.set(`${p}NAME`, b.name);
    values.set(`${p}SHORT_NAME`, b.short);
    values.set(`${p}TYPE`, b.typeWords);
    values.set(`${p}AUTOMATION`, b.automation);
    if (b.accounts[0]) values.set(`${p}ACCOUNT`, b.accounts[0].handle);
    if (b.accounts.length) values.set(`${p}ACCOUNTS`, b.accounts.map((a) => `${a.platform} ${a.handle}`).join(', '));
    if (b.syncId) values.set(`${p}SYNC_DOC_ID`, b.syncId);
    for (const [key, value] of Object.entries(b.raw)) {
      const name = `${p}${toUpper(key)}`;
      if (!values.has(name) && isScalar(value) && !isBlank(value)) values.set(name, String(value).trim());
    }
  }

  values.set('BRANDS_BLOCK', brandsBlock(data));
  values.set('BRAND_COUNT', String(data.brands.length));
  values.set('STORY_SLOTS_BLOCK', storySlotsBlock(data));
  values.set('SYNC_DOCS_BLOCK', syncDocsBlock(data));

  for (const [name, fallback] of Object.entries(SELLER_FALLBACKS)) {
    if (!values.has(name)) values.set(name, fallback);
  }

  return { values, blanks, data, findings, usedExample: !!opts.usedExample };
}

/** Every placeholder name found in a text. */
export function findPlaceholders(text) {
  const found = new Set();
  for (const m of String(text).matchAll(PLACEHOLDER_RE)) found.add(m[1]);
  return found;
}

/**
 * Fills the placeholders of one text. A block that stands alone on its line
 * keeps that line's indent on every line.
 * Returns { text, missing: Set, used: Set }.
 */
export function renderText(text, ctx) {
  const missing = new Set();
  const used = new Set();
  const lines = String(text).split('\n');
  const out = lines.map((line) => {
    const alone = /^([ \t]*)\{\{([A-Z][A-Z0-9_]*)\}\}[ \t]*(\r?)$/.exec(line);
    if (alone && ctx.values.has(alone[2])) {
      used.add(alone[2]);
      return ctx.values
        .get(alone[2])
        .split('\n')
        .map((l) => alone[1] + l)
        .join('\n') + alone[3];
    }
    return line.replace(PLACEHOLDER_RE, (whole, name) => {
      if (ctx.values.has(name)) {
        used.add(name);
        return ctx.values.get(name);
      }
      missing.add(name);
      return whole;
    });
  });
  return { text: out.join('\n'), missing, used };
}

/** Says in plain words why a placeholder could not be filled. */
export function explainMissing(name, ctx) {
  const key = toLower(name);
  if (ctx.blanks.has(name)) return `the line "${key}:" in your form is empty`;
  if (/^BRAND_\d+_/.test(name)) {
    const n = Number(/^BRAND_(\d+)_/.exec(name)[1]);
    if (n > ctx.data.brands.length) return `your form has ${ctx.data.brands.length} brand(s), and this asks for brand ${n}`;
    return `brand ${n} in your form has no line for it`;
  }
  return `your form has no line "${key}:". Copy it from ${EXAMPLE_REL}`;
}

/* ------------------------------------------------------------------ */
/* 6. Reading the source files and writing the ready copies            */
/* ------------------------------------------------------------------ */

function listMarkdown(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isFile() && e.name.toLowerCase().endsWith('.md') && e.name.toLowerCase() !== 'readme.md')
    .map((e) => e.name)
    .sort();
}

/**
 * The files to render. Master's own tasks and prompts, then your own tasks
 * from my-business/tasks/. A task of your own with the same file name as one
 * of Master's takes its place.
 */
export function collectSources(root, extraDirs = []) {
  const sources = new Map();
  const notes = [];
  const put = (file, group, outSub = '') => {
    const name = path.basename(file);
    const outRel = outSub ? `${outSub}/${name}` : name;
    if (sources.has(outRel)) {
      const before = sources.get(outRel);
      if (group === 'own') {
        notes.push(`Using your own version of ${name} from ${OWN_TASKS_REL}/. Updates to Master's version of this task will not reach it.`);
      } else {
        notes.push(`Two files are both called ${name} (${before.srcRel} and ${rel(root, file)}). I kept the second one.`);
      }
    }
    sources.set(outRel, { file, srcRel: rel(root, file), group, outRel });
  };
  for (const name of listMarkdown(path.join(root, 'tasks'))) put(path.join(root, 'tasks', name), 'tasks');
  for (const name of listMarkdown(path.join(root, 'prompts'))) put(path.join(root, 'prompts', name), 'prompts');
  for (const name of listMarkdown(path.join(root, OWN_TASKS_REL))) put(path.join(root, OWN_TASKS_REL, name), 'own');
  for (const dir of extraDirs) {
    const abs = path.resolve(dir);
    const sub = path.basename(abs);
    let found = 0;
    for (const folder of ['tasks', 'prompts']) {
      for (const name of listMarkdown(path.join(abs, folder))) {
        put(path.join(abs, folder, name), 'extra', sub);
        found++;
      }
    }
    if (found === 0) notes.push(`I found no tasks/ or prompts/ folder with .md files in ${dir}.`);
  }
  return { sources: [...sources.values()], notes };
}

/* ---- add-ons: folders such as ../master-live-link ---- */

const hasSources = (dir) => ['tasks', 'prompts'].some((f) => listMarkdown(path.join(dir, f)).length > 0);

/** The add-on folders named in my-business/addons.txt, as absolute paths. */
function rememberedAddons(root) {
  const file = path.join(root, ADDONS_REL);
  if (!fs.existsSync(file)) return [];
  return fs
    .readFileSync(file, 'utf8')
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'))
    .map((l) => path.resolve(root, l));
}

/** The source named in a ready copy's first lines, or null. */
function readySource(file) {
  try {
    const head = fs.readFileSync(file, 'utf8').slice(0, 4000);
    if (!head.includes(READY_MARK)) return null;
    const m = /<!-- master:ready-copy source="([^"]+)"/.exec(head);
    return m ? m[1] : '';
  } catch {
    return null;
  }
}

/** Add-on folders that earlier ready copies came from (older copies made before addons.txt existed). */
function addonsFromReady(root) {
  const readyDir = path.join(root, READY_REL);
  const found = [];
  if (!fs.existsSync(readyDir)) return found;
  for (const entry of fs.readdirSync(readyDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const sub = path.join(readyDir, entry.name);
    for (const name of fs.readdirSync(sub)) {
      if (!name.endsWith('.md')) continue;
      const src = readySource(path.join(sub, name));
      if (!src) continue;
      const abs = path.resolve(root, src);
      const folder = path.basename(path.dirname(abs));
      if (folder === 'tasks' || folder === 'prompts') found.push(path.dirname(path.dirname(abs)));
    }
  }
  return found;
}

/**
 * Every add-on folder to render: the ones given with --from, the ones in
 * my-business/addons.txt, and the ones earlier ready copies came from.
 * Returns { dirs (absolute, existing, with tasks), missing (absolute), toRemember (relative) }.
 */
export function addonDirs(root, given = []) {
  const seen = new Set();
  const dirs = [];
  const missing = [];
  const toRemember = [];
  const remembered = new Set(rememberedAddons(root));
  const consider = (abs, explicit) => {
    if (seen.has(abs)) return;
    seen.add(abs);
    if (!fs.existsSync(abs)) {
      missing.push(abs);
      return;
    }
    dirs.push(abs);
    if (explicit && !remembered.has(abs) && hasSources(abs)) toRemember.push(rel(root, abs));
  };
  for (const g of given) consider(path.resolve(g), true);
  for (const r of remembered) consider(r, false);
  for (const d of addonsFromReady(root)) consider(d, false);
  return { dirs, missing, toRemember };
}

/** Adds folders to my-business/addons.txt, so later runs include them by themselves. */
function rememberAddons(root, rels) {
  if (rels.length === 0) return;
  const file = path.join(root, ADDONS_REL);
  let text = '';
  if (fs.existsSync(file)) text = fs.readFileSync(file, 'utf8');
  else {
    text = [
      '# Add-on folders the render script includes every time, one per line,',
      '# written from the Master folder. The render script adds a line when you',
      '# run it once with --from <folder>. To stop including a folder, delete its',
      '# line here and its folder in my-business/ready/.',
      '',
    ].join('\n');
  }
  if (text && !text.endsWith('\n')) text += '\n';
  text += `${rels.join('\n')}\n`;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
}

/**
 * The prompt of a task file: the text inside the fenced box under
 * "## The prompt" (or, in a file without that heading, the first box).
 */
export function extractPrompt(text) {
  const t = String(text).replace(/\r\n/g, '\n');
  const at = t.search(/^## The prompt[ \t]*$/m);
  const from = at === -1 ? t : t.slice(at);
  const m = /^```[^\n]*\n([\s\S]*?)\n```[ \t]*$/m.exec(from);
  return m ? m[1] : null;
}

/** Links between files still work after a copy has moved to the ready folder. */
function fixLinks(text, srcFile, outFile) {
  const srcDir = path.dirname(srcFile);
  const outDir = path.dirname(outFile);
  let inFence = false;
  return text
    .split('\n')
    .map((line) => {
      if (/^\s*```/.test(line)) {
        inFence = !inFence;
        return line;
      }
      if (inFence) return line;
      return line.replace(/\]\(([^)\s]+)\)/g, (whole, target) => {
        if (/^([a-z][a-z0-9+.-]*:|#|\/)/i.test(target)) return whole;
        const hashAt = target.indexOf('#');
        const filePart = hashAt === -1 ? target : target.slice(0, hashAt);
        const hash = hashAt === -1 ? '' : target.slice(hashAt);
        if (!filePart) return whole;
        const abs = path.resolve(srcDir, filePart);
        let next = path.relative(outDir, abs).split(path.sep).join('/');
        if (!next) next = '.';
        return `](${next}${hash})`;
      });
    })
    .join('\n');
}

function banner(source, state) {
  const lines = [`${READY_MARK} source="${source.srcRel}" -->`];
  if (state.usedExample) {
    lines.push(
      `> **Preview only.** This copy was made from the example form, with made-up businesses. Do not paste it. Make your own form first: copy \`${EXAMPLE_REL}\` to \`${CONFIG_REL}\`, fill it in, and run the render script again.`,
    );
  } else if (state.missing.length > 0 || state.open.length > 0 || (state.addon || []).length > 0) {
    const why = [];
    if (state.missing.length > 0) why.push('some blanks could not be filled');
    if (state.open.length > 0) why.push('your form still holds example values');
    for (const a of state.addon || []) why.push(`the line "${a.key}:" in your form is not filled in yet (${a.why})`);
    lines.push(
      `> **Not ready to paste yet:** ${why.join(', and ')}. Run \`node scripts/doctor.mjs\` to see which lines of your form to fill in, then run the render script again.`,
    );
  } else {
    lines.push(
      `> **Ready copy.** Your business details are filled in. Do not edit this file: change \`${CONFIG_REL}\` and run the render script again. The original is \`${source.srcRel}\`.`,
    );
  }
  return lines.join('\n');
}

function withBanner(text, bannerText) {
  const eol = '\n';
  const fm = /^---\n[\s\S]*?\n---[ \t]*\n/.exec(text);
  if (fm) return `${fm[0]}${eol}${bannerText}${eol}${text.slice(fm[0].length).replace(/^\n+/, eol)}`;
  return `${bannerText}${eol}${eol}${text}`;
}

/**
 * Renders everything. Writes the ready copies unless opts.check is set.
 * Returns a result object; see the end of this function.
 */
export function render(opts = {}) {
  const root = path.resolve(opts.root || DEFAULT_ROOT);
  const outDir = path.resolve(opts.out || path.join(root, READY_REL));
  const loaded = opts.loaded || loadConfig(root, opts.config || process.env.MASTER_CONFIG || null);
  const ctx = buildContext(loaded.config, { usedExample: loaded.usedExample, example: loaded.example });
  const addons = addonDirs(root, opts.from || []);
  const { sources, notes } = collectSources(root, addons.dirs);
  for (const m of addons.missing) {
    notes.push(`The add-on folder ${rel(root, m)} is not there now, so it was left out. Its ready copies were kept as they are. If you moved it, change its line in ${ADDONS_REL}.`);
  }

  const unfilled = ctx.findings.filter((f) => f.level === 'unfilled');
  const open = loaded.usedExample ? [] : ctx.findings.filter((f) => f.level === 'todo');
  const sellerOpen = new Set();
  const missing = [];
  const files = [];
  const addonOpen = new Map(); // form key -> { key, why, files }

  for (const source of sources) {
    const original = fs.readFileSync(source.file, 'utf8').replace(/^﻿/, '').replace(/\r\n/g, '\n');
    const outFile = path.join(outDir, ...source.outRel.split('/'));
    const done = renderText(original, ctx);
    for (const name of done.used) {
      if (name in SELLER_FALLBACKS && ctx.values.get(name) === SELLER_FALLBACKS[name]) sellerOpen.add(name);
    }
    for (const name of done.missing) missing.push({ name, file: source.srcRel, why: explainMissing(name, ctx) });
    // Add-on lines: only files from an add-on folder, only when the line is not filled in.
    const addon = [];
    if (source.group === 'extra') {
      for (const name of Object.keys(ADDON_LINES)) {
        if (!done.used.has(name) || !addonLineOpen(name, ctx)) continue;
        const line = ADDON_LINES[name];
        addon.push(line);
        if (!addonOpen.has(line.key)) addonOpen.set(line.key, { ...line, files: [] });
        addonOpen.get(line.key).files.push(source.srcRel);
      }
    }
    const body = fixLinks(done.text, source.file, outFile);
    const text = withBanner(body, banner(source, { usedExample: loaded.usedExample, missing: [...done.missing], open, addon }));

    let status = 'new';
    if (fs.existsSync(outFile)) {
      const before = fs.readFileSync(outFile, 'utf8').replace(/\r\n/g, '\n');
      if (before === text) status = 'same';
      else status = extractPrompt(before) === extractPrompt(text) ? 'text' : 'prompt';
    }
    files.push({ name: source.outRel, source: source.srcRel, status, hasPrompt: extractPrompt(text) !== null, outFile, text });
  }

  const removed = [];
  const kept = [];
  if (!opts.check) {
    fs.mkdirSync(outDir, { recursive: true });
    for (const f of files) {
      fs.mkdirSync(path.dirname(f.outFile), { recursive: true });
      if (f.status !== 'same') fs.writeFileSync(f.outFile, f.text);
    }
    // Remove a ready copy only when its original no longer exists (a task that an
    // update renamed, for example). A copy whose original still exists, or whose
    // add-on folder is not there right now, is kept.
    const keep = new Set(files.map((f) => path.resolve(f.outFile)));
    const sweep = (dir) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) sweep(full);
        else if (entry.isFile() && entry.name.endsWith('.md') && !keep.has(path.resolve(full))) {
          const src = readySource(full);
          if (src === null) continue;
          const abs = src ? path.resolve(root, src) : '';
          const folder = abs ? path.dirname(path.dirname(abs)) : '';
          const outside = abs && path.relative(root, abs).startsWith('..');
          if (abs && fs.existsSync(abs)) kept.push({ name: rel(outDir, full), source: src });
          else if (outside && !fs.existsSync(folder)) kept.push({ name: rel(outDir, full), source: src, folderMissing: true });
          else {
            fs.unlinkSync(full);
            removed.push(rel(outDir, full));
          }
        }
      }
    };
    sweep(outDir);
    if (path.resolve(outDir) === path.resolve(root, READY_REL)) rememberAddons(root, addons.toRemember);
  }

  if (!loaded.usedExample) {
    for (const a of addonOpen.values()) {
      const now = ctx.values.get(toUpper(a.key));
      const shown = isBlank(now) ? 'empty' : `"${String(now).trim()}"`;
      open.push({
        level: 'todo',
        key: a.key,
        addon: true,
        text: `"${a.key}" is ${shown}, but ${a.why}. Fill in that line of your form. Used in ${a.files.join(', ')}.`,
      });
    }
  }

  return {
    ok: missing.length === 0 && unfilled.length === 0,
    root,
    outDir,
    outRel: rel(root, outDir),
    config: loaded.fileRel,
    usedExample: loaded.usedExample,
    brands: ctx.data.brands.map((b) => b.name),
    files: files.map(({ text, outFile, ...rest }) => rest),
    removed,
    kept,
    addons: addons.dirs.map((d) => rel(root, d)),
    remembered: opts.check ? [] : addons.toRemember,
    missing,
    unfilled,
    open,
    sellerOpen: [...sellerOpen],
    notes,
    findings: ctx.findings,
    ctx,
  };
}

/* ------------------------------------------------------------------ */
/* 7. The command line                                                  */
/* ------------------------------------------------------------------ */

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
    else if (a === '--out') opts.out = need();
    else if (a.startsWith('--out=')) opts.out = a.slice(6);
    else if (a === '--root') opts.root = need();
    else if (a.startsWith('--root=')) opts.root = a.slice(7);
    else if (a === '--from') opts.from.push(need());
    else if (a.startsWith('--from=')) opts.from.push(a.slice(7));
    else if (a === '--check') opts.check = true;
    else if (a === '--json') opts.json = true;
    else if (a === '--quiet' || a === '-q') opts.quiet = true;
    else if (a === '--help' || a === '-h') opts.help = true;
    else throw new FormError(`I do not know the option ${a}. Try --help.`);
  }
  return opts;
}

const HELP = `Master: turn your form into ready-to-paste prompts.

  node scripts/render-tasks.mjs

Reads   my-business/master.config.yaml  (or the example, with a warning)
Fills   tasks/*.md, prompts/*.md and your own my-business/tasks/*.md
Writes  my-business/ready/

Options
  --config <file>   read this form instead
  --out <folder>    write the ready copies here instead
  --from <folder>   also render the tasks/ and prompts/ folders in <folder>
                    (remembered in my-business/addons.txt from then on)
  --check           write nothing, only report
  --json            print the result as JSON
  --quiet           print problems only
  --help            show this text

Exit codes: 0 everything filled, 1 something left unfilled, 2 form unreadable.`;

const STATUS_WORDS = {
  new: 'new      ',
  same: 'unchanged',
  text: 'updated  ',
  prompt: 'CHANGED  ',
};

function report(result, opts) {
  const say = (line = '') => process.stdout.write(`${line}\n`);
  const warn = (line = '') => process.stderr.write(`${line}\n`);

  if (result.usedExample) {
    warn(`WARNING: I did not find ${CONFIG_REL}, so I used the example form (${EXAMPLE_REL}).`);
    warn('         The copies below are a preview with made-up businesses. Do not paste them.');
    warn(`         To make your own: copy ${EXAMPLE_REL} to ${CONFIG_REL} and fill it in.`);
    warn('');
  }

  if (!opts.quiet) {
    say('Master: turning your form into ready-to-paste prompts');
    say('');
    say(`Form:   ${result.config}`);
    say(`Brands: ${result.brands.length}${result.brands.length ? ` (${result.brands.join(', ')})` : ''}`);
    say('');
    say(opts.check ? `Checked ${result.files.length} files. Nothing was written (--check).` : `Wrote ${result.files.length} ready copies to ${result.outRel}/`);
    for (const f of result.files) {
      let extra = '';
      if (f.status === 'prompt' && f.hasPrompt) extra = '  <- the prompt changed';
      say(`  ${STATUS_WORDS[f.status]}  ${f.name}${extra}`);
    }
    for (const name of result.removed) say(`  removed    ${name}  (its original no longer exists)`);
    for (const k of result.kept) {
      if (k.folderMissing) say(`  kept       ${k.name}  (its add-on folder is not there now)`);
      else say(`  kept       ${k.name}  (not made this time: run with --from ${path.dirname(path.dirname(k.source)).split(path.sep).join('/')} to include it)`);
    }
    if (result.addons.length) say(`Add-ons included: ${result.addons.join(', ')}`);
    for (const r of result.remembered) say(`Note: ${r} is now remembered in ${ADDONS_REL}. Later runs and updates include it by themselves.`);
    for (const note of result.notes) say(`Note: ${note}`);
    const changed = result.files.filter((f) => f.status === 'prompt' && f.hasPrompt);
    if (changed.length > 0 && !opts.check) {
      say('');
      say(`${changed.length} prompt${changed.length === 1 ? '' : 's'} changed since the last time. A scheduled task keeps its old prompt until it is replaced:`);
      say('ask the Builder in your main chat to replace the prompt of each task marked CHANGED (tasks/README.md shows how).');
    }
    for (const name of result.sellerOpen) {
      say('');
      say(`Note: {{${name}}} is filled in by the publisher. It was still open, so I wrote "${SELLER_FALLBACKS[name]}".`);
    }
  }

  if (result.missing.length > 0 || result.unfilled.length > 0) {
    const total = new Set(result.missing.map((m) => m.name)).size + result.unfilled.length;
    warn('');
    warn(`NOT FINISHED: ${total} ${total === 1 ? 'line of your form needs' : 'lines of your form need'} filling in.`);
    for (const f of result.unfilled) warn(`  - ${f.text}`);
    const seen = new Map();
    for (const m of result.missing) {
      if (!seen.has(m.name)) seen.set(m.name, { why: m.why, files: [] });
      seen.get(m.name).files.push(m.file);
    }
    for (const [name, info] of seen) warn(`  - {{${name}}}: ${info.why}. Used in ${info.files.join(', ')}.`);
    warn('');
    warn(result.usedExample
      ? `Fill these in your own form (${CONFIG_REL}), then run this again.`
      : `Fill these lines in ${result.config}, save, and run this again.`);
    if (!opts.check) warn('The ready copies were written anyway, each marked "Not ready to paste yet".');
  } else if (result.open.length > 0 && !opts.quiet) {
    say('');
    const onlyExample = result.open.every((f) => !f.addon);
    say(onlyExample
      ? `Every blank is filled, but ${result.open.length} ${result.open.length === 1 ? 'line of your form still holds an example value' : 'lines of your form still hold example values'}:`
      : `Every blank is filled, but ${result.open.length} ${result.open.length === 1 ? 'line of your form is' : 'lines of your form are'} not finished yet:`);
    for (const f of result.open) say(`  - ${f.text}`);
    say(onlyExample
      ? 'The ready copies are marked "Not ready to paste yet" until these are yours.'
      : 'The ready copies that need these lines are marked "Not ready to paste yet" until they are filled in.');
  } else if (!opts.quiet && !result.usedExample) {
    say('');
    say('Nothing left unfilled. The ready copies are yours to paste.');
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
    result = render(opts);
  } catch (err) {
    if (err instanceof FormError) {
      process.stderr.write('I could not read the form.\n');
      process.stderr.write(`  ${err.message}\n`);
      process.stderr.write('Compare that line with the same line in the example form: same spaces in front, no Tab, quotation marks closed.\n');
      return 2;
    }
    throw err;
  }
  if (opts.json) {
    const { ctx, findings, ...plain } = result;
    process.stdout.write(`${JSON.stringify({ ...plain, findings }, null, 2)}\n`);
  } else {
    report(result, opts);
  }
  return result.ok ? 0 : 1;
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
