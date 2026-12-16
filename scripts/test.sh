#!/usr/bin/env bash
# Master: test.sh
#
# Runs every check Master has on itself. No network, no accounts, no cost.
# Nothing in the Master folder is changed: each test works in a temporary folder.
#
#   bash scripts/test.sh        (or: npm test)
#
# Prints PASS or FAIL for each test, then "ALL PASS" or how many failed.
# Exit code: 0 = all passed, 1 = at least one failed.
#
# The checks:
#   - every script can be read by Node and by bash (no typing mistakes);
#   - MASTER-MANIFEST.json lists Master's files and keeps my-business/ yours;
#   - VERSION matches the newest entry in CHANGELOG.md;
#   - the two spreadsheet templates have their columns and their example rows;
#   - every test file in tests/ (render.test.mjs, update.test.sh and any later ones).
#
# The next line keeps this file working when it was saved with Windows line
# endings. Keep the "#" at its end.
if [ -z "${MASTER_TESTSH_COPY:-}" ]; then __d="$(cd "$(dirname "$0")" && pwd)"; __t="$(mktemp 2>/dev/null || mktemp -t mastertests)"; tr -d '\r' < "$0" > "$__t" && MASTER_TESTSH_COPY="$__t" MASTER_SCRIPTS_DIR="$__d" exec bash "$__t" "$@"; fi #

set -u

SCRIPTS_DIR="${MASTER_SCRIPTS_DIR:-$(cd "$(dirname "$0")" && pwd)}"
ROOT="$(cd "$SCRIPTS_DIR/.." && pwd)"
SELF_COPY="${MASTER_TESTSH_COPY:-}"
LOGS="$(mktemp -d 2>/dev/null || mktemp -d -t mastertestlogs)"

cleanup() {
  rm -rf "$LOGS"
  if [ -n "$SELF_COPY" ] && [ "$SELF_COPY" = "$0" ] && [ -f "$SELF_COPY" ]; then rm -f "$SELF_COPY"; fi
}
trap cleanup EXIT

cd "$ROOT" || { echo "Cannot open the Master folder."; exit 1; }

# Offline and quiet: git must never ask for a sign-in during the tests.
export GIT_TERMINAL_PROMPT=0
unset MASTER_UPDATE_COPY MASTER_TEST_COPY MASTER_CONFIG 2>/dev/null

say() { printf '%s\n' "$*"; }

if ! command -v node >/dev/null 2>&1; then
  say "FAIL  Node.js is not installed. Install Node.js 18 or newer and run this again."
  say "1 FAILED"
  exit 1
fi
NODE_MAJOR="$(node -p 'process.versions.node.split(".")[0]' 2>/dev/null | tr -d '\r')"
case "$NODE_MAJOR" in ''|*[!0-9]*) NODE_MAJOR=0 ;; esac
if [ "$NODE_MAJOR" -lt 18 ]; then
  say "FAIL  Node.js $NODE_MAJOR is too old. Install Node.js 18 or newer and run this again."
  say "1 FAILED"
  exit 1
fi

TOTAL=0
FAILED=0
FAILED_NAMES=""

# run_test <name> <command...>: runs it, keeps its output, prints PASS or FAIL.
run_test() {
  local name="$1"; shift
  local log="$LOGS/$TOTAL.log"
  TOTAL=$((TOTAL + 1))
  if "$@" > "$log" 2>&1; then
    printf 'PASS  %s\n' "$name"
  else
    FAILED=$((FAILED + 1))
    FAILED_NAMES="$FAILED_NAMES
  - $name"
    printf 'FAIL  %s\n' "$name"
    sed 's/^/      /' "$log" | tail -n 60
  fi
}

# --- built-in checks ------------------------------------------------------------

check_syntax() {
  local f rc=0
  for f in scripts/*.mjs tests/*.mjs; do
    [ -f "$f" ] || continue
    if ! node --check "$f"; then echo "Node cannot read $f"; rc=1; fi
  done
  for f in scripts/*.sh tests/*.sh; do
    [ -f "$f" ] || continue
    if ! tr -d '\r' < "$f" | bash -n; then echo "bash cannot read $f"; rc=1; fi
  done
  if [ -f package.json ] && ! node -e 'JSON.parse(require("fs").readFileSync("package.json","utf8"))'; then
    echo "package.json is not valid JSON"; rc=1
  fi
  return $rc
}

check_manifest() {
  # The files git keeps (or, outside a git copy, every entry of the folder), so the
  # check below can tell whether each one is listed. Updates only bring listed paths.
  local tracked=""
  if [ "$(git rev-parse --show-toplevel 2>/dev/null)" = "$(pwd -P)" ]; then
    tracked="$( { git ls-files; git ls-files --others --exclude-standard; } 2>/dev/null | tr -d '\r')"
  fi
  MASTER_TRACKED="$tracked" node - <<'NODE'
const fs = require('fs');
const problems = [];
let m;
try {
  m = JSON.parse(fs.readFileSync('MASTER-MANIFEST.json', 'utf8').replace(/^﻿/, ''));
} catch (e) {
  console.log(`MASTER-MANIFEST.json cannot be read: ${e.message}`);
  process.exit(1);
}
const product = Array.isArray(m.product_owned) ? m.product_owned : [];
const buyer = Array.isArray(m.buyer_owned) ? m.buyer_owned : [];
if (product.length === 0) problems.push('product_owned is empty');
if (!buyer.includes('my-business/')) problems.push('my-business/ is not listed as yours (buyer_owned)');
for (const p of product) {
  if (typeof p !== 'string' || !p || p.startsWith('/') || p.includes('..')) problems.push(`odd product path: ${JSON.stringify(p)}`);
  else if (p === 'my-business/' || p.startsWith('my-business')) problems.push(`my-business/ must never be listed as Master's: ${p}`);
}
const must = ['README.md', 'RULES.md', 'VERSION', 'CHANGELOG.md', 'MASTER-MANIFEST.json', 'master.config.example.yaml',
  'package.json', '.gitignore', '.gitattributes', 'docs/', 'tasks/', 'prompts/', 'skills/', 'templates/', 'scripts/', 'tests/', 'addons/'];
for (const p of must) if (!product.includes(p)) problems.push(`Master's ${p} is missing from product_owned`);
for (const p of product) {
  const path = p.replace(/\/$/, '');
  if (!fs.existsSync(path)) problems.push(`listed but not in this folder: ${p}`);
  else if (p.endsWith('/') !== fs.statSync(path).isDirectory()) problems.push(`listed as ${p.endsWith('/') ? 'a folder' : 'a file'} but it is not: ${p}`);
}
// The other way round: every path that is here must be listed, or no buyer would ever
// receive it (update.sh copies only listed paths).
const covered = (entry) => [...product, ...buyer].some((p) => (typeof p === 'string') && (entry === p || entry === p.replace(/\/$/, '') || (p.endsWith('/') && entry.startsWith(p))));
const junk = new Set(['.git', 'node_modules', '.DS_Store', 'Thumbs.db', 'desktop.ini', 'ehthumbs.db', 'npm-debug.log']);
const tracked = (process.env.MASTER_TRACKED || '').split('\n').map((s) => s.trim()).filter(Boolean);
const entries = tracked.length
  ? tracked
  : fs.readdirSync('.', { withFileTypes: true }).filter((e) => !junk.has(e.name) && !e.name.startsWith('._')).map((e) => (e.isDirectory() ? `${e.name}/` : e.name));
for (const e of entries) {
  if (!covered(e)) problems.push(`in this folder but not listed in MASTER-MANIFEST.json, so updates would never bring it: ${e}`);
}
if (problems.length) {
  for (const p of problems) console.log(p);
  process.exit(1);
}
console.log(`${product.length} product paths, ${buyer.length} buyer path(s)`);
NODE
}

check_version() {
  node - <<'NODE'
const fs = require('fs');
const v = fs.readFileSync('VERSION', 'utf8').replace(/\r/g, '').split('\n')[0].trim();
if (!/^\d+\.\d+\.\d+$/.test(v)) { console.log(`VERSION should hold one line such as 1.0.0, not "${v}"`); process.exit(1); }
const log = fs.readFileSync('CHANGELOG.md', 'utf8');
const m = /^## \[(\d+\.\d+\.\d+)\]/m.exec(log);
if (!m) { console.log('CHANGELOG.md has no version entry such as "## [1.0.0] - date"'); process.exit(1); }
if (m[1] !== v) { console.log(`VERSION says ${v}, the newest CHANGELOG.md entry is ${m[1]}`); process.exit(1); }
console.log(`version ${v}`);
NODE
}

check_templates() {
  node - <<'NODE'
const fs = require('fs');
// Splits CSV text into rows of cells (quoted cells may hold commas, quotes and line breaks).
function parse(text) {
  const rows = []; let row = []; let cell = ''; let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (c !== '\r') cell += c;
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  return rows;
}
const expect = {
  'templates/content-calendar.csv': 'Post date,Time,Brand,Accounts,Kind,Status,Hook or title,Caption and hashtags,Brief or footage,File name,Made with AI,Approved by CEO,Post link,Views,Notes',
  'templates/scoreboard.csv': "Date,Brand,Platform,Account,Followers,Posts so far,New posts today,Views today (posts of the last 24 hours),Likes today,Total views (last 10 posts),Idea for tomorrow (needs the CEO's OK),Notes",
};
let bad = 0;
for (const [file, header] of Object.entries(expect)) {
  if (!fs.existsSync(file)) { console.log(`${file} is missing`); bad++; continue; }
  const text = fs.readFileSync(file, 'utf8');
  const first = text.replace(/\r/g, '').split('\n')[0];
  if (first !== header) { console.log(`${file}: the column names changed. The tasks read these exact columns.`); bad++; }
  const rows = parse(text).filter((r) => r.some((c) => c.trim() !== ''));
  const width = header.split(',').length;
  if (rows.length < 3) { console.log(`${file}: expected the header and at least 2 example rows, found ${rows.length - 1} rows`); bad++; }
  rows.forEach((r, i) => { if (r.length !== width) { console.log(`${file}: row ${i + 1} has ${r.length} cells, not ${width}`); bad++; } });
}
process.exit(bad ? 1 : 0);
NODE
}

# --- run them -------------------------------------------------------------------

say "Master: running every test (offline, nothing is changed)"
say ""

run_test "scripts can be read (node --check, bash -n)" check_syntax
run_test "MASTER-MANIFEST.json: Master's files listed, my-business/ yours" check_manifest
run_test "VERSION matches the newest CHANGELOG.md entry" check_version
run_test "templates: columns unchanged, example rows complete" check_templates

for t in tests/*.test.mjs; do
  [ -f "$t" ] || continue
  run_test "$t" node "$t"
done
for t in tests/*.test.sh; do
  [ -f "$t" ] || continue
  run_test "$t" bash "$t"
done

say ""
if [ "$FAILED" -eq 0 ]; then
  say "ALL PASS ($TOTAL tests)"
  exit 0
fi
say "$FAILED FAILED (of $TOTAL tests):$FAILED_NAMES"
exit 1
