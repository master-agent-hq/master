#!/usr/bin/env bash
# Master: update.sh
#
# Brings a new version of Master into your copy. It changes Master's own
# files only. It never touches your folder, my-business/.
#
#   bash scripts/update.sh            show what is new, then ask before updating
#   bash scripts/update.sh --check    only report: is a new version waiting?
#   bash scripts/update.sh --yes      update without asking (for the daily task)
#   bash scripts/update.sh --help     show this text
#
# --yes never brings in a version that changes Master's scripts or tests (anything
# under scripts/ or tests/, package.json or MASTER-MANIFEST.json). It holds that
# version back, changes nothing and ends with exit code 8. Those files run on this
# computer, so a person reads the changelog first and brings it in with the plain
# command, which asks before it changes anything.
#
# Needs: git and Node.js 18 or newer. Works in Git Bash on Windows, on macOS
# and on Linux. docs/06-updating.md explains the whole update path.
#
# Exit codes:
#   0  done: up to date, a new version was reported (--check), or updated
#   1  stopped: Master's own files have changes of yours (saved in git or not)
#   2  an option was not understood
#   3  no link to the Master repository yet (the remote "master-upstream")
#   4  no access to the Master repository (wrong address, or the repository moved)
#   5  the Master repository could not be reached (offline?)
#   6  this folder cannot be updated as it is (not a git copy, git or Node missing,
#      git could not save the update step, or something else the message names)
#   7  updated, but your ready-to-paste prompts are NOT ready to paste yet: your
#      form needs a line, or you have no form yet. Run node scripts/doctor.mjs.
#   8  held back (--yes only): the new version changes Master's scripts or tests.
#      Nothing was changed. Read its changelog entry, then run the plain command.
#
# The next line makes a clean copy of this script and runs that copy. It keeps the
# script working when Windows saved it with Windows line endings, and when the
# update replaces this very file while it runs. Keep the "#" at its end.
if [ -z "${MASTER_UPDATE_COPY:-}" ]; then __d="$(cd "$(dirname "$0")" && pwd)"; __t="$(mktemp 2>/dev/null || mktemp -t masterupd)"; tr -d '\r' < "$0" > "$__t" && MASTER_UPDATE_COPY="$__t" MASTER_SCRIPTS_DIR="$__d" exec bash "$__t" "$@"; fi #

set -u

REMOTE="master-upstream"
SCRIPTS_DIR="${MASTER_SCRIPTS_DIR:-}"
SELF_COPY="${MASTER_UPDATE_COPY:-}"
WORK=""
TAB="$(printf '\t')"

cleanup() {
  if [ -n "$WORK" ] && [ -d "$WORK" ]; then rm -rf "$WORK"; fi
  # Remove the clean copy this script runs from (and only that file).
  if [ -n "$SELF_COPY" ] && [ "$SELF_COPY" = "$0" ] && [ -f "$SELF_COPY" ]; then rm -f "$SELF_COPY"; fi
}
trap cleanup EXIT

say() { printf '%s\n' "$*"; }
line() { say "------------------------------------------------------------"; }

usage() {
  cat <<'HELP'
Master: bring in a new version of Master.

  bash scripts/update.sh            show what is new, then ask before updating
  bash scripts/update.sh --check    only report: is a new version waiting?
  bash scripts/update.sh --yes      update without asking (but see "Held back" below)
  bash scripts/update.sh --help     show this text

Short form: npm run update            (add options after --, e.g. npm run update -- --check)

What it does
  1. Looks at the Master repository you have access to (the remote "master-upstream").
  2. Compares its VERSION with yours and prints what changed in between (CHANGELOG.md).
  3. With your OK (or --yes): replaces, adds and removes Master's own files, as
     MASTER-MANIFEST.json lists them. Your folder my-business/ is never touched.
  4. Makes your ready-to-paste prompts again and lists the task prompts that changed.

It stops without changing anything when Master's own files have changes, saved in
git or not. Changes inside my-business/ never stop it.

Held back: with --yes, a version that changes Master's scripts or tests (scripts/,
tests/, package.json or MASTER-MANIFEST.json) is not brought in. Nothing is changed.
Read its changelog entry, then bring it in yourself: bash scripts/update.sh

Exit codes: 0 done, 1 changes of yours to Master's files, 2 unknown option,
3 no remote, 4 no access, 5 offline, 6 this folder cannot be updated as it is,
7 updated, but the ready copies are not ready to paste (run node scripts/doctor.mjs),
8 held back (--yes only): the new version changes Master's scripts or tests.
HELP
}

# --- the helper for the parts that need Node: manifest, versions, changelog ---
write_helper() {
  cat > "$WORK/helper.mjs" <<'NODE'
import fs from 'node:fs';
import path from 'node:path';

const [, , cmd, ...args] = process.argv;
const readIn = () => { try { return fs.readFileSync(0, 'utf8').replace(/\r/g, ''); } catch { return ''; } };
const lines = (t) => t.split('\n').map((s) => s.trim()).filter(Boolean);
const out = (s) => process.stdout.write(s.endsWith('\n') || s === '' ? s : `${s}\n`);

function parseVersion(v) {
  const m = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(v || '').replace(/\r/g, '').trim());
  return m ? m.slice(1).map(Number) : null;
}
function cmp(a, b) {
  for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] < b[i] ? -1 : 1;
  return 0;
}
function cleanEntry(e) {
  if (typeof e !== 'string') return null;
  const s = e.replace(/\\/g, '/').replace(/^\.\//, '').trim();
  if (!s || s === '.' || s === '/' || s.startsWith('/') || /^[a-zA-Z]:/.test(s)) return null;
  if (s.split('/').some((part) => part === '..')) return null;
  return s;
}
function loadManifest(file) {
  if (!file || file === '-' || !fs.existsSync(file)) return null;
  try {
    const m = JSON.parse(fs.readFileSync(file, 'utf8').replace(/^﻿/, ''));
    if (!Array.isArray(m.product_owned)) return null;
    return {
      product: m.product_owned.map(cleanEntry).filter(Boolean),
      buyer: (Array.isArray(m.buyer_owned) ? m.buyer_owned : []).map(cleanEntry).filter(Boolean),
    };
  } catch {
    return null;
  }
}
const under = (p, entry) => (entry.endsWith('/') ? p.startsWith(entry) : p === entry || p.startsWith(`${entry}/`));

if (cmd === 'valid') {
  process.exit(loadManifest(args[0]) ? 0 : 1);
} else if (cmd === 'product') {
  // product <manifest> [<manifest>...] < file list: prints the product-owned files.
  const ms = args.map(loadManifest).filter(Boolean);
  const product = ms.flatMap((m) => m.product);
  const buyer = ['my-business/', ...ms.flatMap((m) => m.buyer)];
  const keep = lines(readIn()).filter((p) => !buyer.some((b) => under(p, b)) && product.some((e) => under(p, e)));
  out(keep.join('\n'));
} else if (cmd === 'minus') {
  // minus <fileA> <fileB>: lines of A that are not in B.
  const a = lines(fs.readFileSync(args[0], 'utf8').replace(/\r/g, ''));
  const b = new Set(lines(fs.readFileSync(args[1], 'utf8').replace(/\r/g, '')));
  out(a.filter((p) => !b.has(p)).join('\n'));
} else if (cmd === 'cmp') {
  const a = parseVersion(args[0]);
  const b = parseVersion(args[1]);
  if (!a || !b) process.exit(3);
  out(String(cmp(a, b)));
} else if (cmd === 'changelog') {
  // changelog <from> <to> < CHANGELOG.md: the entries newer than <from>, up to <to>.
  const from = parseVersion(args[0]) || [0, 0, 0];
  const to = parseVersion(args[1]);
  const text = readIn();
  const parts = text.split(/^(?=## )/m);
  const picked = [];
  for (const part of parts) {
    const m = /^## \[?v?(\d+\.\d+\.\d+)\]?/.exec(part);
    if (!m) continue;
    const v = parseVersion(m[1]);
    if (cmp(v, from) > 0 && (!to || cmp(v, to) <= 0)) picked.push(part.replace(/\n+$/, ''));
  }
  out(picked.length ? picked.join('\n\n') : '(The changelog has no entry for these versions.)');
} else if (cmd === 'changes') {
  // changes <beforeDir> < render --json: which ready copies changed against <beforeDir>.
  const beforeDir = args[0];
  let data;
  try { data = JSON.parse(readIn()); } catch { process.exit(3); }
  const prompt = (t) => {
    const s = String(t).replace(/\r\n/g, '\n');
    const at = s.search(/^## The prompt[ \t]*$/m);
    const m = /^```[^\n]*\n([\s\S]*?)\n```[ \t]*$/m.exec(at === -1 ? s : s.slice(at));
    return m ? m[1] : null;
  };
  const nameOf = (t) => {
    const m = /^name:\s*"?([^"\n]+)"?\s*$/m.exec(t || '');
    return m ? m[1].trim() : '';
  };
  const listBefore = (dir, base = '') => {
    if (!fs.existsSync(dir)) return [];
    return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
      const rel = base ? `${base}/${e.name}` : e.name;
      if (e.isDirectory()) return listBefore(path.join(dir, e.name), rel);
      return e.name.endsWith('.md') ? [rel] : [];
    });
  };
  const now = new Set();
  for (const f of data.files || []) {
    now.add(f.name);
    const beforeFile = path.join(beforeDir, ...f.name.split('/'));
    const kind = f.source && f.source.startsWith('prompts/') ? 'message' : 'task';
    if (!fs.existsSync(beforeFile)) {
      if (f.hasPrompt) out(`new\t${kind}\t${f.name}\t${f.source || ''}`);
      continue;
    }
    if (f.status === 'prompt' && f.hasPrompt) out(`changed\t${kind}\t${f.name}\t${f.source || ''}`);
  }
  for (const rel of listBefore(beforeDir)) {
    if (!now.has(rel)) {
      const t = fs.readFileSync(path.join(beforeDir, ...rel.split('/')), 'utf8');
      if (prompt(t) !== null) out(`gone\ttask\t${rel}\t${nameOf(t)}`);
    }
  }
} else if (cmd === 'status') {
  // status < render --json: "ready" when every copy is ready to paste, else the reason.
  let data;
  try { data = JSON.parse(readIn()); } catch { out('unreadable'); process.exit(0); }
  if (data.usedExample) out('noform');
  else if (!data.ok) out('unfilled');
  else if (Array.isArray(data.open) && data.open.length > 0) out('example');
  else out('ready');
} else if (cmd === 'taskname') {
  // taskname <file>: the name: line of a task file.
  try {
    const t = fs.readFileSync(args[0], 'utf8').replace(/\r/g, '');
    const m = /^name:\s*"?([^"\n]+)"?\s*$/m.exec(t);
    out(m ? m[1].trim() : '');
  } catch { out(''); }
} else {
  process.stderr.write(`unknown helper command ${cmd}\n`);
  process.exit(9);
}
NODE
}

helper() { node "$WORK/helper.mjs" "$@"; }

# --- friendly stops ---------------------------------------------------------
stop_no_remote() {
  say "Master update: this copy has no link to the Master repository yet."
  say ""
  say "Updates come from Master's free, public repository. Your copy"
  say "reaches it through a link called \"$REMOTE\", and that link is not set up here."
  say ""
  say "To set it up once, open a terminal in the Master folder and run (one line):"
  say "  git remote add $REMOTE https://github.com/master-agent-hq/master"
  say "Then run this again. docs/06-updating.md walks you through it."
  say ""
  say "Nothing was changed."
  exit 3
}

stop_no_access() {
  say "Master update: GitHub did not let this computer read the Master repository."
  say ""
  say "That usually means one of two things:"
  say "  1. The address of the link \"$REMOTE\" is wrong. It should be:"
  say "     https://github.com/master-agent-hq/master"
  say "     Fix it with: git remote set-url $REMOTE https://github.com/master-agent-hq/master"
  say "  2. The repository moved or was closed. Master is free, so there is no licence"
  say "     to renew: look at oyom.ai/master for the current address."
  say ""
  say "Your copy keeps working exactly as it is. Nothing was changed."
  exit 4
}

stop_offline() {
  say "Master update: the Master repository could not be reached."
  say ""
  say "This computer seems to be offline, or GitHub is not answering right now."
  say "Check the internet connection and run this again later."
  say ""
  say "Your copy keeps working exactly as it is. Nothing was changed."
  exit 5
}

stop_setup() {
  say "Master update: $1"
  say ""
  shift
  for l in "$@"; do say "$l"; done
  say ""
  say "Nothing was changed."
  exit 6
}

classify_git_error() {
  # $1 = the text git printed. Ends the script with the right message.
  local text="$1"
  case "$text" in
    *"Could not resolve host"*|*"Could not resolve hostname"*|*"Failed to connect"*|*"Network is unreachable"*|*"Connection timed out"*|*"Operation timed out"*|*"timed out"*|*"Connection refused"*|*"No route to host"*|*"Temporary failure in name resolution"*|*"unable to access"*"Couldn't connect"*|*"Connection reset"*|*"SSL_ERROR_SYSCALL"*|*"Empty reply from server"*)
      stop_offline ;;
    *"Repository not found"*|*"repository not found"*|*"Host key verification failed"*|*"Cannot prompt"*|*"interactivity"*|*"Authentication failed"*|*"could not read Username"*|*"could not read Password"*|*"terminal prompts disabled"*|*"Permission denied"*|*"403"*|*"401"*|*"does not appear to be a git repository"*|*"Could not read from remote repository"*|*"access denied"*|*"Access denied"*|*"not found"*)
      stop_no_access ;;
    *)
      say "Master update: the Master repository could not be read."
      say ""
      say "Git said:"
      printf '%s\n' "$text" | sed 's/^/  /'
      say ""
      say "Your copy keeps working exactly as it is. Nothing was changed."
      say "If this keeps happening, send the lines above to hello@oyom.ai."
      exit 4 ;;
  esac
}

# --- options ------------------------------------------------------------------
MODE="ask"
for arg in "$@"; do
  case "$arg" in
    --check) MODE="check" ;;
    --yes|-y) [ "$MODE" = "check" ] || MODE="yes" ;;
    --help|-h) usage; exit 0 ;;
    *) say "Master update: I do not know the option \"$arg\". Try --help."; exit 2 ;;
  esac
done

# --- where am I ---------------------------------------------------------------
if [ -z "$SCRIPTS_DIR" ]; then SCRIPTS_DIR="$(cd "$(dirname "$0")" && pwd)"; fi
ROOT="$(cd "$SCRIPTS_DIR/.." && pwd)"
cd "$ROOT" || stop_setup "I could not open the Master folder." "Run this from inside the Master folder: bash scripts/update.sh"

# On Windows, typing "bash" in PowerShell can start Linux inside Windows (WSL) instead
# of Git Bash. There, git, Node and the GitHub sign-in are usually not the ones the
# Master folder uses, and the messages would mislead. Stop with a clear message.
case "$(uname -r 2>/dev/null)" in
  *[Mm]icrosoft*|*WSL*)
    case "$ROOT" in
      /mnt/[a-zA-Z]/*)
        if [ -z "${MASTER_ALLOW_WSL:-}" ]; then
          stop_setup "this runs in Linux inside Windows (WSL), not in Git Bash." \
            "Open Git Bash (it came with Git for Windows), go to the Master folder and run" \
            "the same command again there. Or, from the Master folder in any terminal:" \
            "  npm run update   (it finds Git Bash by itself)"
        fi ;;
    esac ;;
esac

command -v git >/dev/null 2>&1 || stop_setup "git is not installed on this computer." \
  "Install Git (it is free), then run this again. docs/01-quickstart.md says where to get it."
command -v node >/dev/null 2>&1 || stop_setup "Node.js is not installed on this computer." \
  "Install Node.js 18 or newer (it is free), then run this again."
NODE_MAJOR="$(node -p 'process.versions.node.split(".")[0]' 2>/dev/null | tr -d '\r')"
case "$NODE_MAJOR" in
  ''|*[!0-9]*) stop_setup "I could not run Node.js." "Install Node.js 18 or newer, then run this again." ;;
esac
if [ "$NODE_MAJOR" -lt 18 ]; then
  stop_setup "Node.js $NODE_MAJOR is too old." "Install Node.js 18 or newer, then run this again."
fi

# Never wait for a person: no sign-in window, no password or passphrase question,
# no host-key question. An update that cannot read the repository on its own stops
# with a message instead (house rule 3: the AI never signs in).
export GIT_TERMINAL_PROMPT=0
export GCM_INTERACTIVE=never
export GIT_ASKPASS=true
export SSH_ASKPASS=true
if [ -z "${GIT_SSH_COMMAND:-}" ]; then
  __ssh="$(git config --get core.sshCommand 2>/dev/null)"
  export GIT_SSH_COMMAND="${__ssh:-ssh} -o BatchMode=yes -o ConnectTimeout=20"
else
  export GIT_SSH_COMMAND="$GIT_SSH_COMMAND -o BatchMode=yes -o ConnectTimeout=20"
fi
export LC_ALL=C
G() { git -c core.quotepath=off "$@"; }

if ! G rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  stop_setup "this Master folder is not a git copy, so it cannot be updated in place." \
    "This happens when Master was downloaded as a ZIP file instead of copied with git." \
    "docs/06-updating.md shows how to make a git copy once and move your my-business/ folder into it."
fi
PREFIX="$(G rev-parse --show-prefix 2>/dev/null | tr -d '\r')"
if [ -n "$PREFIX" ]; then
  stop_setup "the Master folder sits inside another git folder ($PREFIX)." \
    "The updater only works when the Master folder is the top of its own git copy." \
    "docs/06-updating.md shows how to set it up."
fi
if ! G rev-parse --verify -q HEAD >/dev/null 2>&1; then
  stop_setup "this git copy has no saved version yet." \
    "Save your copy once (docs/06-updating.md shows how), then run this again."
fi

WORK="$(mktemp -d 2>/dev/null || mktemp -d -t masterupd)"
[ -n "$WORK" ] && [ -d "$WORK" ] || stop_setup "I could not make a temporary folder." "Check that the disk is not full."
write_helper

# The version saved in git (not the file on disk): a cut-off update can leave the new
# VERSION file on disk before it was saved.
LOCAL_VERSION="$(G show HEAD:VERSION 2>/dev/null | head -n 1 | tr -d '\r' | tr -d ' \t')"
if [ -z "$LOCAL_VERSION" ] && [ -f VERSION ]; then
  LOCAL_VERSION="$(head -n 1 VERSION | tr -d '\r' | tr -d ' \t')"
fi
[ -n "$LOCAL_VERSION" ] || LOCAL_VERSION="0.0.0"

# The record of an update in progress: "<from> <to> <commit>" on the first line, then
# the list of changed prompts. It stays until the end of the update has been shown.
PENDING="$(G rev-parse --git-path master-update-pending.txt 2>/dev/null | tr -d '\r')"
SYNCED_REF="refs/master/synced"

say "Master update"
line
say "Your version:      $LOCAL_VERSION"

# --- shows what an update changed, makes the ready copies again, sets the exit code ---
name_of() {
  # $1 = source path such as tasks/03-mention-watcher.md
  if [ -f "$1" ]; then helper taskname "$1"; fi
}

finish_update() { # finish_update <changes file>: prints the result and exits 0 or 7
  local changes="$1" rc status what kind name src nm tasks_changed=0
  if [ ! -f scripts/render-tasks.mjs ]; then
    say "This version has no render script, so no prompts were made again."
    rm -f "$PENDING"
    exit 0
  fi
  node scripts/render-tasks.mjs --json > "$WORK/render-after.json" 2> "$WORK/render.log"
  rc=$?
  status="unreadable"
  if [ $rc -ne 2 ]; then status="$(helper status < "$WORK/render-after.json")"; fi

  case "$status" in
    ready) say "Your ready-to-paste prompts were made again in my-business/ready/." ;;
    noform) say "You have no form of your own yet (my-business/master.config.yaml), so the ready"
            say "copies are only a preview with made-up businesses." ;;
    unreadable) say "Your form could not be read, so the ready copies were not made again." ;;
    *) say "The ready copies were made again in my-business/ready/, but they are marked"
       say "\"Not ready to paste yet\": your form needs a line (this version may have added one)." ;;
  esac
  say ""

  if grep -q "^changed${TAB}task${TAB}" "$changes" 2>/dev/null; then
    say "These task prompts changed:"
    while IFS="$TAB" read -r what kind name src; do
      [ "$what" = "changed" ] && [ "$kind" = "task" ] || continue
      nm="$(name_of "$src")"
      if [ -n "$nm" ]; then say "  - $name  (task \"$nm\")"; else say "  - $name"; fi
      tasks_changed=$((tasks_changed + 1))
    done < "$changes"
    say ""
  fi
  if grep -q "^new${TAB}task${TAB}" "$changes" 2>/dev/null; then
    say "New tasks you can turn on (tasks/README.md says when):"
    while IFS="$TAB" read -r what kind name src; do
      [ "$what" = "new" ] && [ "$kind" = "task" ] || continue
      nm="$(name_of "$src")"
      if [ -n "$nm" ]; then say "  - $name  (task \"$nm\")"; else say "  - $name"; fi
    done < "$changes"
    say ""
  fi
  if grep -q "^gone${TAB}task${TAB}" "$changes" 2>/dev/null; then
    say "These tasks are no longer part of Master. Pause them (do not delete them):"
    while IFS="$TAB" read -r what kind name nm; do
      [ "$what" = "gone" ] || continue
      if [ -n "$nm" ]; then say "  - $name  (task \"$nm\")"; else say "  - $name"; fi
    done < "$changes"
    say ""
  fi
  if grep -q "${TAB}message${TAB}" "$changes" 2>/dev/null; then
    say "These first messages changed. CHANGELOG.md says whether to give them to the AI again:"
    while IFS="$TAB" read -r what kind name src; do
      [ "$kind" = "message" ] || continue
      say "  - $name"
    done < "$changes"
    say ""
  fi

  if [ "$status" != "ready" ]; then
    say "Do not replace any task prompt yet."
    say "  1. Run: node scripts/doctor.mjs"
    say "  2. Add or fix the lines it names in my-business/master.config.yaml"
    say "     (a new line is copied from master.config.example.yaml)."
    say "  3. Run: node scripts/render-tasks.mjs"
    say "  4. When it says \"Nothing left unfilled\", say refresh tasks in your main chat."
    rm -f "$PENDING"
    exit 7
  fi

  if [ "$tasks_changed" -gt 0 ]; then
    say "A scheduled task keeps its old prompt until you replace it. For each task above:"
    say "  1. Open its ready copy in my-business/ready/ and copy the prompt in the box."
    say "  2. In your main chat (the chat that owns your tasks), say: Replace the prompt of the"
    say "     scheduled task \"<name>\" with the prompt below. Then paste it."
    say "  A task's prompt can only be changed from the chat that owns it. If that does not"
    say "  work: create a v2 task with the new prompt and pause the old one (do not delete it)."
    say "  tasks/README.md, \"When something changes\", has the steps."
  elif ! grep -q . "$changes" 2>/dev/null; then
    say "No task prompt changed. Your scheduled tasks need nothing."
  fi
  rm -f "$PENDING"
  exit 0
}

# --- 0. an update that was cut off after it was saved: show its result now ----------
if [ -n "$PENDING" ] && [ -f "$PENDING" ]; then
  read -r P_FROM P_TO P_SHA < "$PENDING" || true
  if [ -n "${P_TO:-}" ] && [ "${P_TO}" = "$LOCAL_VERSION" ]; then
    say ""
    say "The last update ($P_FROM -> $P_TO) was saved, but its end was never shown."
    tail -n +2 "$PENDING" > "$WORK/changes.txt"
    if [ "$MODE" = "check" ]; then
      say "Run bash scripts/update.sh (without --check) to make your ready copies again and"
      say "see which task prompts changed. These files of that update hold prompts:"
      cut -f3 "$WORK/changes.txt" | sed 's/^/  - /'
      line
    else
      say "Here it is."
      line
      if [ -n "${P_SHA:-}" ] && G cat-file -e "${P_SHA}^{commit}" 2>/dev/null; then
        G update-ref "$SYNCED_REF" "$P_SHA" >/dev/null 2>&1
      fi
      finish_update "$WORK/changes.txt"
    fi
  fi
fi

# --- 1. the link to the Master repository -----------------------------------------
if ! G remote get-url "$REMOTE" >/dev/null 2>&1; then
  stop_no_remote
fi

FETCH_OUT="$(G -c credential.interactive=never -c http.lowSpeedLimit=1000 -c http.lowSpeedTime=60 \
  fetch --quiet --prune --no-tags "$REMOTE" 2>&1)"
FETCH_RC=$?
if [ $FETCH_RC -ne 0 ]; then
  classify_git_error "$FETCH_OUT"
fi

BRANCH="${MASTER_UPSTREAM_BRANCH:-}"
if [ -z "$BRANCH" ]; then
  HEADREF="$(G symbolic-ref -q "refs/remotes/$REMOTE/HEAD" 2>/dev/null | tr -d '\r')"
  if [ -n "$HEADREF" ]; then BRANCH="${HEADREF#refs/remotes/$REMOTE/}"; fi
fi
if [ -z "$BRANCH" ]; then
  for b in main master; do
    if G rev-parse --verify -q "refs/remotes/$REMOTE/$b" >/dev/null 2>&1; then BRANCH="$b"; break; fi
  done
fi
REF="refs/remotes/$REMOTE/$BRANCH"
if [ -z "$BRANCH" ] || ! G rev-parse --verify -q "$REF" >/dev/null 2>&1; then
  stop_setup "I reached the Master repository, but found no main version in it." \
    "Write to hello@oyom.ai and include this message."
fi
REF_SHA="$(G rev-parse "$REF^{commit}" 2>/dev/null | tr -d '\r')"

UPSTREAM_VERSION="$(G show "$REF:VERSION" 2>/dev/null | head -n 1 | tr -d '\r' | tr -d ' \t')"
if [ -z "$UPSTREAM_VERSION" ]; then
  stop_setup "the Master repository has no VERSION file." "Write to hello@oyom.ai."
fi

# --- 2. which files are Master's ---------------------------------------------------
LOCAL_MANIFEST="$WORK/manifest-local.json"
UP_MANIFEST="$WORK/manifest-upstream.json"
G show "HEAD:MASTER-MANIFEST.json" 2>/dev/null | tr -d '\r' > "$LOCAL_MANIFEST"
if ! helper valid "$LOCAL_MANIFEST" && [ -f MASTER-MANIFEST.json ]; then tr -d '\r' < MASTER-MANIFEST.json > "$LOCAL_MANIFEST"; fi
G show "$REF:MASTER-MANIFEST.json" 2>/dev/null | tr -d '\r' > "$UP_MANIFEST"
MANIFESTS=()
if helper valid "$LOCAL_MANIFEST"; then MANIFESTS+=("$LOCAL_MANIFEST"); fi
if helper valid "$UP_MANIFEST"; then MANIFESTS+=("$UP_MANIFEST"); fi
if [ ${#MANIFESTS[@]} -eq 0 ]; then
  stop_setup "I could not read MASTER-MANIFEST.json, the list of Master's own files." \
    "Without it I cannot tell Master's files from yours, so I stop here." \
    "Write to hello@oyom.ai."
fi
product() { helper product "${MANIFESTS[@]}"; } # product < list: keeps Master's files

# --- 3. an update that was cut off before it was saved: put Master's files back ----
# Its files are staged in git and match a version of the Master repository exactly
# (the one now, or the one the cut-off update was bringing in). Nothing of yours is
# among them, so they are put back as they were and the update runs again in full.
CUTOFF=0
G diff --cached --name-only --no-renames HEAD 2>/dev/null | tr -d '\r' | product > "$WORK/staged-product.txt"
if [ -s "$WORK/staged-product.txt" ]; then
  LEFT=()
  while IFS= read -r f; do [ -n "$f" ] && LEFT+=("$f"); done < "$WORK/staged-product.txt"
  MATCH=""
  CANDIDATES=("$REF_SHA")
  if [ -n "$PENDING" ] && [ -f "$PENDING" ]; then
    read -r _pf _pt P_SHA < "$PENDING" || true
    [ -n "${P_SHA:-}" ] && CANDIDATES+=("$P_SHA")
  fi
  for c in "${CANDIDATES[@]}"; do
    G cat-file -e "$c^{commit}" 2>/dev/null || continue
    if G diff --cached --quiet "$c" -- "${LEFT[@]}" 2>/dev/null && G diff --quiet -- "${LEFT[@]}" 2>/dev/null; then MATCH="$c"; break; fi
  done
  if [ -n "$MATCH" ] && [ "$MODE" = "check" ]; then
    say "Found an update that was cut off before it was saved. Run bash scripts/update.sh"
    say "(without --check) to put Master's files back and run the update again."
    CUTOFF=1
    MATCH=""
  fi
  if [ -n "$MATCH" ]; then
    for f in "${LEFT[@]}"; do
      if G cat-file -e "HEAD:$f" 2>/dev/null; then
        G checkout -q HEAD -- "$f" >/dev/null 2>&1
      else
        G rm -q --cached -f -- "$f" >/dev/null 2>&1
        rm -f -- "$f"
      fi
    done
    rm -f "$PENDING"
    say "Found an update that was cut off before it was saved. Master's files were put"
    say "back as they were, and the update starts again from your version."
  fi
fi

say "Newest version:    $UPSTREAM_VERSION"
line

ORDER="$(helper cmp "$LOCAL_VERSION" "$UPSTREAM_VERSION")"
if [ $? -ne 0 ] || [ -z "$ORDER" ]; then
  stop_setup "I could not compare the versions ($LOCAL_VERSION and $UPSTREAM_VERSION)." \
    "Check that your VERSION file holds one line such as 1.0.0."
fi
if [ "$ORDER" = "0" ]; then
  say "Master is up to date (version $LOCAL_VERSION). Nothing to do."
  exit 0
fi
if [ "$ORDER" = "1" ]; then
  say "Your copy (version $LOCAL_VERSION) is newer than the Master repository ($UPSTREAM_VERSION)."
  say "Nothing to do."
  exit 0
fi

say "A new version of Master is waiting: $LOCAL_VERSION -> $UPSTREAM_VERSION"
say ""
say "What changed (from CHANGELOG.md):"
say ""
G show "$REF:CHANGELOG.md" 2>/dev/null | helper changelog "$LOCAL_VERSION" "$UPSTREAM_VERSION"
say ""
line

# --- 4. changes of yours to Master's files -----------------------------------------
# The last version of Master this copy was updated to: recorded after every update.
# Before the first update: the newest commit this copy shares with the Master repository.
SYNCED=""
if G rev-parse --verify -q "$SYNCED_REF^{commit}" >/dev/null 2>&1; then
  SYNCED="$(G rev-parse "$SYNCED_REF^{commit}" | tr -d '\r')"
else
  SYNCED="$(G merge-base HEAD "$REF" 2>/dev/null | tr -d '\r')"
  if [ -z "$SYNCED" ]; then SYNCED="$(G rev-list --max-parents=0 HEAD 2>/dev/null | tr -d '\r' | tail -n 1)"; fi
fi

# Not saved in git (changed, deleted or new files) ...
{ G diff --name-only --no-renames HEAD 2>/dev/null; G ls-files --others --exclude-standard 2>/dev/null; } | tr -d '\r' | product > "$WORK/dirty.txt"
# With --check nothing is put back, so the files of a cut-off update are still waiting
# in git. They are Master's own files from that update, not changes of yours.
if [ "$CUTOFF" -eq 1 ]; then
  grep -vxF -f "$WORK/staged-product.txt" "$WORK/dirty.txt" > "$WORK/dirty-yours.txt" 2>/dev/null
  mv "$WORK/dirty-yours.txt" "$WORK/dirty.txt"
fi
# ... and saved in git since the last update (a commit of yours that changed, added or
# deleted a file of Master's). An update would overwrite or remove both kinds.
: > "$WORK/committed.txt"
if [ -n "$SYNCED" ]; then
  G diff --name-only --no-renames "$SYNCED" HEAD 2>/dev/null | tr -d '\r' | product > "$WORK/committed.txt"
fi

if [ "$MODE" = "check" ]; then
  if [ -s "$WORK/dirty.txt" ] || [ -s "$WORK/committed.txt" ]; then
    say "Note: some of Master's own files have changes of yours. The update will stop until"
    say "they are moved into my-business/. Run it without --check to see which files."
  fi
  if G diff --name-only --no-renames HEAD "$REF" -- scripts tests package.json MASTER-MANIFEST.json 2>/dev/null | tr -d '\r' | grep -q .; then
    say "This version changes Master's scripts or tests (scripts/, tests/, package.json or"
    say "MASTER-MANIFEST.json). It never comes in by itself or through a chat: read its"
    say "changelog entry, then type the command below yourself, in a terminal."
  fi
  say "To bring it in: bash scripts/update.sh   (or: npm run update)"
  say "Your folder my-business/ is never touched by an update."
  say "Nothing was changed (--check)."
  exit 0
fi

if [ -s "$WORK/dirty.txt" ] || [ -s "$WORK/committed.txt" ]; then
  say "Stopped: these files are Master's, or sit in Master's folders, and have changes of yours."
  say "An update replaces Master's own files, so these changes would be lost."
  if [ -s "$WORK/dirty.txt" ]; then
    say ""
    say "Not saved in git:"
    sed 's/^/  - /' "$WORK/dirty.txt"
  fi
  if [ -s "$WORK/committed.txt" ]; then
    say ""
    say "Saved in git since your last update:"
    sed 's/^/  - /' "$WORK/committed.txt"
  fi
  say ""
  say "What to do (or ask the Builder in your main chat to do it with you):"
  say "  - If you meant to change how Master works for you: put that in my-business/"
  say "    (your own rules in my-business/overrides.md, your own tasks in my-business/tasks/,"
  say "    your own skills in my-business/skills/). Updates never touch that folder."
  say "  - A file you added outside my-business/: move it into my-business/, for example"
  say "      mkdir -p my-business/skills && git mv skills/my-skill.md my-business/skills/"
  say "  - A file of Master's you changed or deleted: put Master's version back with"
  say "      git checkout $SYNCED -- <file>"
  say "  - Then save that step:  git commit -m \"Keep my changes in my-business\""
  say "Then run this again. Changes inside my-business/ never stop an update."
  say ""
  say "Nothing was changed."
  exit 1
fi

# --- 4b. a version that changes Master's scripts or tests ---------------------------
# Those files run on this computer. --yes (the daily task) never brings them in: a
# person reads the changelog entry first and runs the plain command, which asks.
RISKY_PATHS="scripts/, tests/, package.json or MASTER-MANIFEST.json"
G diff --name-only --no-renames HEAD "$REF" -- scripts tests package.json MASTER-MANIFEST.json 2>/dev/null | tr -d '\r' | grep . > "$WORK/risky.txt"
if [ -s "$WORK/risky.txt" ]; then
  if [ "$MODE" = "yes" ]; then
    say "Held back: version $UPSTREAM_VERSION changes Master's scripts or tests ($RISKY_PATHS). Nothing was changed. Read its changelog entry, then bring it in yourself: bash scripts/update.sh"
    exit 8
  fi
  say "Please read this first: version $UPSTREAM_VERSION changes Master's scripts or tests"
  say "($RISKY_PATHS). These files run on this computer. Read the changelog entry above"
  say "before you say yes. The files that change:"
  sed 's/^/  - /' "$WORK/risky.txt"
  say ""
fi

if [ "$MODE" = "ask" ]; then
  # MASTER_UPDATE_ANSWER_FROM_STDIN=1 is for Master's own tests only: they type the
  # answer through a pipe instead of a terminal.
  if [ -t 0 ] || [ "${MASTER_UPDATE_ANSWER_FROM_STDIN:-}" = "1" ]; then
    printf 'Bring in version %s now? Type yes and press Enter: ' "$UPSTREAM_VERSION"
    ANSWER=""
    read -r ANSWER || ANSWER=""
    ANSWER="$(printf '%s' "$ANSWER" | tr -d '\r' | tr 'A-Z' 'a-z')"
    case "$ANSWER" in
      yes|y) ;;
      *) say "Not updated. Nothing was changed."; exit 0 ;;
    esac
  else
    if [ -s "$WORK/risky.txt" ]; then
      say "To bring it in, run bash scripts/update.sh in a terminal and type yes."
    else
      say "To bring it in, run: bash scripts/update.sh --yes"
    fi
    say "Nothing was changed."
    exit 0
  fi
fi

# --- 5. the ready copies before the update (to see which prompts change) ----------
BEFORE="$WORK/ready-before"
mkdir -p "$BEFORE"
if [ -f scripts/render-tasks.mjs ]; then
  node scripts/render-tasks.mjs --out "$BEFORE" --quiet >/dev/null 2>&1
fi

# --- 6. update Master's own files --------------------------------------------------
# Changes of yours that are staged in git (they can only be outside Master's files,
# because those stopped the update above) are set aside for the moment, so they do not
# end up in the update's own step, and are staged again afterwards. Their content is
# never touched.
G diff --cached --name-only 2>/dev/null | tr -d '\r' > "$WORK/staged.txt"
if [ -s "$WORK/staged.txt" ]; then
  G reset -q >/dev/null 2>&1
fi
restage() {
  if [ -s "$WORK/staged.txt" ]; then
    while IFS= read -r f; do [ -n "$f" ] && G add -A -- "$f" >/dev/null 2>&1; done < "$WORK/staged.txt"
  fi
}

G ls-tree -r --name-only "$REF" | tr -d '\r' | product > "$WORK/up-product.txt"
# Removed = Master's files of the last version this copy was updated to that the new
# version no longer has. A file Master never shipped is never removed.
: > "$WORK/synced-product.txt"
if [ -n "$SYNCED" ]; then G ls-tree -r --name-only "$SYNCED" | tr -d '\r' | product > "$WORK/synced-product.txt"; fi
helper minus "$WORK/synced-product.txt" "$WORK/up-product.txt" > "$WORK/remove.txt"

if [ ! -s "$WORK/up-product.txt" ]; then
  restage
  stop_setup "the Master repository lists no files of Master's to update." \
    "Write to hello@oyom.ai."
fi

# Written before anything changes, so that a cut-off update is recognised next time.
printf '%s %s %s\n' "$LOCAL_VERSION" "$UPSTREAM_VERSION" "$REF_SHA" > "$PENDING"

FAILED=""
UPDATE_LIST=()
while IFS= read -r f; do
  [ -n "$f" ] && UPDATE_LIST+=("$f")
done < "$WORK/up-product.txt"
if ! G checkout "$REF" -- "${UPDATE_LIST[@]}" > "$WORK/checkout.log" 2>&1; then
  FAILED="yes"
fi

if [ -z "$FAILED" ] && [ -s "$WORK/remove.txt" ]; then
  REMOVE_LIST=()
  while IFS= read -r f; do
    [ -n "$f" ] && G cat-file -e "HEAD:$f" 2>/dev/null && REMOVE_LIST+=("$f")
  done < "$WORK/remove.txt"
  if [ ${#REMOVE_LIST[@]} -gt 0 ] && ! G rm -q -f -- "${REMOVE_LIST[@]}" >> "$WORK/checkout.log" 2>&1; then
    FAILED="yes"
  fi
fi

if [ -n "$FAILED" ]; then
  # Put Master's files back the way they were. my-business/ was never touched.
  G reset -q HEAD -- . >/dev/null 2>&1
  G ls-files | tr -d '\r' | product > "$WORK/local-product.txt"
  while IFS= read -r f; do [ -n "$f" ] && G checkout HEAD -- "$f" >/dev/null 2>&1; done < "$WORK/local-product.txt"
  while IFS= read -r f; do
    [ -n "$f" ] || continue
    if ! G cat-file -e "HEAD:$f" 2>/dev/null && [ -f "$f" ]; then rm -f "$f"; fi
  done < "$WORK/up-product.txt"
  restage
  rm -f "$PENDING"
  say "Stopped: Master's files could not be updated. Git said:"
  sed 's/^/  /' "$WORK/checkout.log"
  say ""
  say "Master's files were put back as they were. my-business/ was not touched."
  exit 6
fi

G diff --cached --no-renames --name-status HEAD 2>/dev/null | tr -d '\r' > "$WORK/summary.txt"
N_CHANGED="$(grep -c '^M' "$WORK/summary.txt" 2>/dev/null)"
N_ADDED="$(grep -c '^A' "$WORK/summary.txt" 2>/dev/null)"
N_REMOVED="$(grep -c '^D' "$WORK/summary.txt" 2>/dev/null)"

# Which prompts change, kept in the record before the step is saved, so it can be
# shown again if the update is cut off from here on.
: > "$WORK/changes.txt"
if [ -f scripts/render-tasks.mjs ]; then
  node scripts/render-tasks.mjs --out "$BEFORE" --check --json 2>/dev/null > "$WORK/render.json"
  helper changes "$BEFORE" < "$WORK/render.json" > "$WORK/changes.txt" 2>/dev/null
fi
{ printf '%s %s %s\n' "$LOCAL_VERSION" "$UPSTREAM_VERSION" "$REF_SHA"; cat "$WORK/changes.txt"; } > "$PENDING"

# Save the update as one step in your git copy, so the next update starts clean.
if ! G diff --cached --quiet 2>/dev/null; then
  IDENT=()
  if [ -z "$(git config user.name 2>/dev/null)" ] && [ -z "${GIT_COMMITTER_NAME:-}" ]; then
    IDENT+=(-c "user.name=Master updater")
  fi
  if [ -z "$(git config user.email 2>/dev/null)" ] && [ -z "${GIT_COMMITTER_EMAIL:-}" ]; then
    AT="@"
    IDENT+=(-c "user.email=master-updater${AT}localhost")
  fi
  if ! git ${IDENT[@]+"${IDENT[@]}"} commit -q --no-verify -m "Master update $LOCAL_VERSION -> $UPSTREAM_VERSION" > "$WORK/commit.log" 2>&1; then
    say "Stopped: the new files of version $UPSTREAM_VERSION are in place, but git could not"
    say "save the step. Git said:"
    sed 's/^/  /' "$WORK/commit.log"
    say ""
    say "To finish the update, run this one line in the Master folder:"
    say "  git commit -m \"Master update $LOCAL_VERSION -> $UPSTREAM_VERSION\""
    say "If git says it needs a signing key, use this line instead:"
    say "  git -c commit.gpgsign=false commit -m \"Master update $LOCAL_VERSION -> $UPSTREAM_VERSION\""
    say "Then run bash scripts/update.sh again: it shows which task prompts changed."
    say "my-business/ was not touched."
    exit 6
  fi
fi
G update-ref "$SYNCED_REF" "$REF_SHA" >/dev/null 2>&1
restage

say "Updated Master: $LOCAL_VERSION -> $UPSTREAM_VERSION"
say "  ${N_CHANGED:-0} file(s) changed, ${N_ADDED:-0} added, ${N_REMOVED:-0} removed."
if [ -s "$WORK/remove.txt" ]; then
  say "  Removed (no longer part of Master):"
  sed 's/^/    - /' "$WORK/remove.txt"
fi
say "  Your folder my-business/ was not touched."
line

# --- 7. make the ready copies again, list the prompts that changed --------------------
finish_update "$WORK/changes.txt"
