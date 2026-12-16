#!/usr/bin/env bash
# Master: tests/update.test.sh
#
# Checks scripts/update.sh with throwaway git copies in a temporary folder:
#   - "upstream": the seller's repository, at a newer VERSION, with a changed task,
#     a deleted file, a renamed file and a file planted under my-business/;
#   - "buyer": the CEO's copy, at the older VERSION, with its own my-business/ files;
#   - more buyer copies for the hard cases: a change of the CEO's to Master's files that
#     is saved in git, an update cut off half way, an update whose last step git could
#     not save, a form that misses a line and no form at all.
# No network. Nothing outside the temporary folder is changed.
#
#   bash tests/update.test.sh          exit 0 = every check passed
#
# The next line keeps this file working when it was saved with Windows line
# endings. Keep the "#" at its end.
if [ -z "${MASTER_TEST_COPY:-}" ]; then __t="$(mktemp 2>/dev/null || mktemp -t mastertest)"; tr -d '\r' < "$0" > "$__t" && MASTER_TEST_COPY="$__t" MASTER_TEST_DIR="$(cd "$(dirname "$0")" && pwd)" exec bash "$__t" "$@"; fi #

set -u

HERE="${MASTER_TEST_DIR:-$(cd "$(dirname "$0")" && pwd)}"
SRC="$(cd "$HERE/.." && pwd)"
TMP="$(mktemp -d 2>/dev/null || mktemp -d -t masterupdtest)"
SELF_COPY="${MASTER_TEST_COPY:-}"

cleanup() {
  rm -rf "$TMP"
  if [ -n "$SELF_COPY" ] && [ "$SELF_COPY" = "$0" ] && [ -f "$SELF_COPY" ]; then rm -f "$SELF_COPY"; fi
}
trap cleanup EXIT

PASS=0
FAIL=0
ok()   { PASS=$((PASS + 1)); printf '  ok    %s\n' "$1"; }
bad()  { FAIL=$((FAIL + 1)); printf '  FAIL  %s\n' "$1"; if [ -n "${2:-}" ]; then printf '%s\n' "$2" | sed 's/^/        /' | head -n 40; fi; }
check() { # check <description> <command...>: returns 1 when the check failed
  local d="$1"; shift
  if "$@"; then ok "$d"; return 0; fi
  bad "$d"
  return 1
}
has()    { printf '%s' "$1" | grep -F -q -- "$2"; }
hasnot() { ! printf '%s' "$1" | grep -F -q -- "$2"; }
same_file() { cmp -s "$1" "$2"; }

# A private git setup, so the computer's own git settings and hooks play no part.
export HOME="$TMP/home"
mkdir -p "$HOME"
export GIT_CONFIG_NOSYSTEM=1
export GIT_TERMINAL_PROMPT=0
AT="@"
export GIT_AUTHOR_NAME="Test Seller" GIT_AUTHOR_EMAIL="seller${AT}example.invalid"
export GIT_COMMITTER_NAME="Test Seller" GIT_COMMITTER_EMAIL="seller${AT}example.invalid"
git config --global init.defaultBranch main 2>/dev/null
git config --global core.autocrlf false
git config --global advice.detachedHead false

UP="$TMP/upstream"
BUYER="$TMP/buyer"
mkdir -p "$UP"

say() { printf '%s\n' "$*"; }
setfile() { # setfile <path> <text>
  mkdir -p "$(dirname "$1")"
  printf '%s\n' "$2" > "$1"
}

# --- the seller's repository at 1.0.0: Master's files as they are in this folder -----
# Exactly the paths MASTER-MANIFEST.json lists as Master's.
ENTRIES="$(node -e 'const m=JSON.parse(require("fs").readFileSync(process.argv[1],"utf8").replace(/^\uFEFF/,""));console.log(m.product_owned.map(p=>p.replace(/\/$/,"")).join("\n"))' "$SRC/MASTER-MANIFEST.json")" ||
  { say "Cannot run: MASTER-MANIFEST.json cannot be read."; exit 1; }
while IFS= read -r entry; do
  [ -n "$entry" ] || continue
  if [ -e "$SRC/$entry" ]; then cp -R "$SRC/$entry" "$UP/"; fi
done <<EOF2
$ENTRIES
EOF2
mkdir -p "$UP/my-business"
: > "$UP/my-business/.gitkeep"
if [ -f "$SRC/my-business/README.md" ]; then cp "$SRC/my-business/README.md" "$UP/my-business/README.md"; else setfile "$UP/my-business/README.md" "# my-business"; fi
rm -rf "$UP/my-business/ready" "$UP/node_modules"
setfile "$UP/VERSION" "1.0.0"
setfile "$UP/docs/zz-retired.md" "# A page that version 1.1.0 removes"
setfile "$UP/docs/zz-old-name.md" "# A page that version 1.1.0 renames"
for need in scripts/update.sh scripts/render-tasks.mjs tasks/03-mention-watcher.md MASTER-MANIFEST.json CHANGELOG.md; do
  if [ ! -f "$UP/$need" ]; then say "Cannot run: $need is missing in $SRC"; exit 1; fi
done

(
  cd "$UP" &&
  git init -q . &&
  git symbolic-ref HEAD refs/heads/main &&
  git add -A &&
  git commit -q -m "Master 1.0.0"
) || { say "Cannot run: could not make the test repository."; exit 1; }

# --- the buyer's copies: cloned at 1.0.0, each with its own files in my-business/ -----
make_buyer() { # make_buyer <dir> <form: filled | example | none>
  git clone -q "$UP" "$1" || return 1
  (
    cd "$1" &&
    git remote rename origin master-upstream &&
    case "$2" in
      filled) node tests/fill-form.mjs master.config.example.yaml my-business/master.config.yaml ;;
      example) cp master.config.example.yaml my-business/master.config.yaml ;;
      none) : ;;
    esac &&
    printf '%s\n' "# My own rules" "STANDING RULE (CEO, Mar 7: \"schedule feed posts for Brand A\")" > my-business/overrides.md &&
    mkdir -p my-business/tasks my-business/skills &&
    printf '%s\n' "# My own skill" > my-business/skills/my-skill.md &&
    printf '%s\n' "the buyer's own README text" > my-business/README.md &&
    git add -A && git commit -q -m "My business"
  )
}
make_buyer "$BUYER" filled || { say "Cannot run: could not prepare the buyer copy."; exit 1; }
for b in committed cutoff nosave; do make_buyer "$TMP/buyer-$b" filled || { say "Cannot run: could not prepare buyer-$b."; exit 1; }; done
make_buyer "$TMP/buyer-gap" filled || { say "Cannot run: could not prepare buyer-gap."; exit 1; }
make_buyer "$TMP/buyer-noform" none || { say "Cannot run: could not prepare buyer-noform."; exit 1; }
# buyer-gap: its form misses a line that a prompt needs.
(cd "$TMP/buyer-gap" && node -e 'const fs=require("fs");const f="my-business/master.config.yaml";fs.writeFileSync(f,fs.readFileSync(f,"utf8").replace(/^timezone_short:.*\n/m,""))' && git commit -q -am "my form") ||
  { say "Cannot run: could not prepare buyer-gap's form."; exit 1; }

# A second seller repository, for versions that change Master's scripts: a copy of
# 1.0.0 whose 1.1.0 changes scripts/doctor.mjs. Two more buyers follow it.
UP2="$TMP/upstream-scripts"
git clone -q "$UP" "$UP2" || { say "Cannot run: could not copy the test repository."; exit 1; }
for b in risky-yes risky-ask; do
  make_buyer "$TMP/buyer-$b" filled && (cd "$TMP/buyer-$b" && git remote set-url master-upstream "$UP2") ||
    { say "Cannot run: could not prepare buyer-$b."; exit 1; }
done
(
  cd "$UP2" &&
  setfile VERSION "1.1.0" &&
  printf '%s\n' "// TEST LINE ADDED IN 1.1.0 (scripts)." >> scripts/doctor.mjs &&
  node -e '
    const fs = require("fs");
    const c = fs.readFileSync("CHANGELOG.md", "utf8");
    const entry = "## [1.1.0] - 2026-12-01\n\n### Changed\n\n- TEST ENTRY: the form check reads one more line.\n\n";
    const at = c.search(/^## \[\d/m);
    fs.writeFileSync("CHANGELOG.md", at === -1 ? c + "\n" + entry : c.slice(0, at) + entry + c.slice(at));
  ' &&
  git add -A && git commit -q -m "Master 1.1.0 (scripts)"
) || { say "Cannot run: could not make version 1.1.0 with a scripts change."; exit 1; }

# --- the seller publishes 1.1.0 -------------------------------------------------------
(
  cd "$UP" &&
  setfile VERSION "1.1.0" &&
  node -e '
    const fs = require("fs");
    const f = "tasks/03-mention-watcher.md";
    const t = fs.readFileSync(f, "utf8");
    if (!t.includes("TASK: Mention watcher")) process.exit(1);
    fs.writeFileSync(f, t.replace("TASK: Mention watcher", "TASK: Mention watcher\nTEST LINE ADDED IN 1.1.0."));
    const c = fs.readFileSync("CHANGELOG.md", "utf8");
    const entry = "## [1.1.0] - 2026-12-01\n\n### Changed\n\n- TEST ENTRY: the mention watcher reads one more line.\n\n";
    const at = c.search(/^## \[\d/m);
    fs.writeFileSync("CHANGELOG.md", at === -1 ? c + "\n" + entry : c.slice(0, at) + entry + c.slice(at));
  ' &&
  git rm -q docs/zz-retired.md &&
  git mv docs/zz-old-name.md docs/zz-new-name.md &&
  setfile my-business/planted.md "planted by upstream: must never reach the buyer" &&
  setfile my-business/README.md "upstream's new README: must never replace the buyer's" &&
  git add -A && git commit -q -m "Master 1.1.0"
) || { say "Cannot run: could not make version 1.1.0."; exit 1; }

# Snapshot of the buyer's own files, to compare byte by byte later.
SNAP="$TMP/snapshot"
mkdir -p "$SNAP"
cp -R "$BUYER/my-business/." "$SNAP/"

run() { # run <dir> <args...>: sets OUT and RC
  local dir="$1"; shift
  OUT="$(cd "$dir" && bash scripts/update.sh "$@" 2>&1)"
  RC=$?
}

say "update.sh"

# 1. help and a wrong option
run "$BUYER" --help
check "--help exits 0" [ "$RC" -eq 0 ]
check "--help explains --check" has "$OUT" "--check"
run "$BUYER" --nonsense
check "an unknown option exits 2" [ "$RC" -eq 2 ]

# 2. no remote
NOREMOTE="$TMP/noremote"
git clone -q "$UP" "$NOREMOTE" && (cd "$NOREMOTE" && git remote remove origin)
run "$NOREMOTE" --check
check "no remote: exit code 3" [ "$RC" -eq 3 ]
check "no remote: says there is no link yet" has "$OUT" "no link to the Master repository"
check "no remote: names the remote to add" has "$OUT" "git remote add master-upstream"

# 3. no access (the address leads nowhere)
NOACCESS="$TMP/noaccess"
git clone -q "$UP" "$NOACCESS" && (cd "$NOACCESS" && git remote rename origin master-upstream && git remote set-url master-upstream "$TMP/does-not-exist")
run "$NOACCESS" --check
check "no access: exit code 4" [ "$RC" -eq 4 ]
check "no access: plain message about GitHub access" has "$OUT" "did not let this computer read"
check "no access: says the copy keeps working" has "$OUT" "keeps working"

# 4. --check reports and changes nothing
run "$BUYER" --check
check "--check: exit code 0" [ "$RC" -eq 0 ] || say "$OUT"
check "--check: shows both versions" has "$OUT" "1.0.0 -> 1.1.0"
check "--check: prints the changelog entry" has "$OUT" "TEST ENTRY: the mention watcher reads one more line."
check "--check: does not print older entries" hasnot "$OUT" "The first version of Master."
check "--check: a version without script changes is not called one" hasnot "$OUT" "This version changes Master's scripts or tests"
check "--check: VERSION unchanged" [ "$(tr -d '\r' < "$BUYER/VERSION")" = "1.0.0" ]
check "--check: the task file unchanged" hasnot "$(cat "$BUYER/tasks/03-mention-watcher.md")" "TEST LINE ADDED IN 1.1.0."

# 5. a dirty product file blocks the update
printf '%s\n' "a change by hand" >> "$BUYER/tasks/03-mention-watcher.md"
run "$BUYER" --yes
check "dirty product file: exit code 1" [ "$RC" -eq 1 ]
check "dirty product file: names the file" has "$OUT" "tasks/03-mention-watcher.md"
check "dirty product file: nothing changed" [ "$(tr -d '\r' < "$BUYER/VERSION")" = "1.0.0" ]
check "dirty product file: the change is still there" has "$(cat "$BUYER/tasks/03-mention-watcher.md")" "a change by hand"
(cd "$BUYER" && git checkout -q -- tasks/03-mention-watcher.md)

# 6. a new file outside my-business/ inside a product folder also blocks
setfile "$BUYER/skills/zz-mine.md" "my own skill in the wrong place"
run "$BUYER" --yes
check "untracked file in a product folder: exit code 1" [ "$RC" -eq 1 ]
rm -f "$BUYER/skills/zz-mine.md"

# 6b. changes of the CEO's to Master's files that ARE saved in git also block (nothing lost)
C="$TMP/buyer-committed"
setfile "$C/skills/my-own.md" "# my skill, saved in the wrong folder"
printf '%s\n' "MY EDIT" >> "$C/RULES.md"
(cd "$C" && git add -A && git commit -q -m "mine")
run "$C" --yes
check "committed product change: exit code 1" [ "$RC" -eq 1 ] || say "$OUT"
check "committed product change: names the edited file" has "$OUT" "RULES.md"
check "committed product change: names the added file" has "$OUT" "skills/my-own.md"
check "committed product change: says it is saved in git" has "$OUT" "Saved in git since your last update"
check "committed product change: nothing changed" [ "$(tr -d '\r' < "$C/VERSION")" = "1.0.0" ]
check "committed product change: the added file is still there" [ -f "$C/skills/my-own.md" ]
check "committed product change: the edit is still there" has "$(cat "$C/RULES.md")" "MY EDIT"
run "$C" --check
check "committed product change, --check: mentions changes of yours" has "$OUT" "changes of yours"

# 6c. an update cut off after Master's files were put in place but before they were saved
X="$TMP/buyer-cutoff"
(cd "$X" && git fetch -q master-upstream && git checkout -q master-upstream/main -- VERSION CHANGELOG.md tasks/03-mention-watcher.md)
run "$X" --check
check "cut-off update, --check: exit code 0" [ "$RC" -eq 0 ] || say "$OUT"
check "cut-off update, --check: says an update was cut off" has "$OUT" "cut off before it was saved"
check "cut-off update, --check: does not call it changes of yours" [ -z "$(printf '%s' "$OUT" | grep -F 'changes of yours')" ]
check "cut-off update, --check: changed nothing" [ -n "$(cd "$X" && git diff --cached --name-only HEAD -- VERSION)" ]
run "$X" --yes
check "cut-off update: exit code 0" [ "$RC" -eq 0 ] || say "$OUT"
check "cut-off update: says it was cut off and starts again" has "$OUT" "cut off before it was saved"
check "cut-off update: VERSION moved to 1.1.0 and is saved" [ "$(cd "$X" && git show HEAD:VERSION | tr -d '\r')" = "1.1.0" ]
check "cut-off update: the changed task prompt is still named" has "$OUT" "03-mention-watcher.md"
check "cut-off update: the renamed file arrived too" [ -f "$X/docs/zz-new-name.md" ]
check "cut-off update: nothing left unsaved in Master's files" [ -z "$(cd "$X" && git status --porcelain -- tasks docs VERSION CHANGELOG.md)" ]

# 6d. git cannot save the update step: exit 6 with the line to finish it, then the end is shown
N="$TMP/buyer-nosave"
(cd "$N" && git config commit.gpgsign true && git config gpg.program false)
run "$N" --yes
check "commit fails: exit code 6" [ "$RC" -eq 6 ] || say "$OUT"
check "commit fails: gives the line to finish" has "$OUT" "git commit -m \"Master update 1.0.0 -> 1.1.0\""
check "commit fails: no false success" hasnot "$OUT" "Updated Master"
run "$N" --check
check "commit fails, then --check: still waiting (not up to date)" hasnot "$OUT" "Master is up to date"
(cd "$N" && git -c commit.gpgsign=false commit -q -m "Master update 1.0.0 -> 1.1.0") || bad "commit fails: the given line did not work"
run "$N" --yes
check "after finishing by hand: exit code 0" [ "$RC" -eq 0 ] || say "$OUT"
check "after finishing by hand: shows the end it missed" has "$OUT" "its end was never shown"
check "after finishing by hand: names the changed task prompt" has "$OUT" "03-mention-watcher.md"
run "$N" --yes
check "after finishing by hand: next run is plainly up to date" has "$OUT" "Master is up to date (version 1.1.0)"
check "after finishing by hand: shown only once" hasnot "$OUT" "its end was never shown"

# 6e. a form that misses a line, and no form at all: updated, but no paste instructions
run "$TMP/buyer-gap" --yes
check "form misses a line: exit code 7" [ "$RC" -eq 7 ] || say "$OUT"
check "form misses a line: says not to replace prompts" has "$OUT" "Do not replace any task prompt yet"
check "form misses a line: no paste instructions" hasnot "$OUT" "copy the prompt in the box"
run "$TMP/buyer-noform" --yes
check "no form: exit code 7" [ "$RC" -eq 7 ] || say "$OUT"
check "no form: says it is only a preview" has "$OUT" "only a preview"
check "no form: no paste instructions" hasnot "$OUT" "copy the prompt in the box"

# 6f. an add-on next to the Master folder, rendered once with --from: updates keep it
mkdir -p "$TMP/master-live-link/tasks"
printf '%s\n' '---' 'name: "Add-on test"' 'schedule: "Every day"' 'runs_in: cloud' 'needs: "documents"' 'cost: "$0"' '---' '' \
  '## What it does' '' 'A test.' '' '## Before you turn it on' '' 'Nothing.' '' '## The prompt' '' '```' 'ADD-ON TASK for {{CEO_NAME}}' '```' '' \
  '## How to check it worked' '' 'It ran.' > "$TMP/master-live-link/tasks/zz-addon.md"
(cd "$BUYER" && node scripts/render-tasks.mjs --from ../master-live-link --quiet >/dev/null 2>&1)
check "add-on: its ready copy was made" [ -f "$BUYER/my-business/ready/master-live-link/zz-addon.md" ]

# 6g. --yes holds back a version that changes Master's scripts: exit 8, nothing changed
R="$TMP/buyer-risky-yes"
R_HEAD="$(cd "$R" && git rev-parse HEAD)"
R_STATUS="$(cd "$R" && git status --porcelain)"
run "$R" --yes
check "scripts change, --yes: exit code 8" [ "$RC" -eq 8 ] || say "$OUT"
check "scripts change, --yes: says it was held back" has "$OUT" "Held back: version 1.1.0 changes Master's scripts or tests (scripts/, tests/, package.json or MASTER-MANIFEST.json). Nothing was changed. Read its changelog entry, then bring it in yourself: bash scripts/update.sh"
check "scripts change, --yes: no false success" hasnot "$OUT" "Updated Master"
check "scripts change, --yes: HEAD unchanged" [ "$(cd "$R" && git rev-parse HEAD)" = "$R_HEAD" ]
check "scripts change, --yes: working copy unchanged" [ "$(cd "$R" && git status --porcelain)" = "$R_STATUS" ]
check "scripts change, --yes: VERSION unchanged" [ "$(tr -d '\r' < "$R/VERSION")" = "1.0.0" ]
check "scripts change, --yes: the script was not replaced" hasnot "$(cat "$R/scripts/doctor.mjs")" "TEST LINE ADDED IN 1.1.0 (scripts)."
run "$R" --check
check "scripts change, --check: exit code 0 as before" [ "$RC" -eq 0 ] || say "$OUT"
check "scripts change, --check: reports the new version" has "$OUT" "1.0.0 -> 1.1.0"
check "scripts change, --check: says the version changes scripts" has "$OUT" "This version changes Master's scripts or tests"

# 6h. the plain run (asks first) brings a scripts change in after a yes
A="$TMP/buyer-risky-ask"
OUT="$(cd "$A" && printf 'y\n' | MASTER_UPDATE_ANSWER_FROM_STDIN=1 bash scripts/update.sh 2>&1)"; RC=$?
check "scripts change, plain run + y: exit code 0" [ "$RC" -eq 0 ] || say "$OUT"
check "scripts change, plain run: says so before it asks" has "$OUT" "changes Master's scripts or tests"
check "scripts change, plain run: the warning comes before the question" \
  [ "$(printf '%s' "$OUT" | grep -n "changes Master's scripts or tests" | head -n 1 | cut -d: -f1)" -lt "$(printf '%s' "$OUT" | grep -n "Type yes and press Enter" | head -n 1 | cut -d: -f1)" ]
check "scripts change, plain run + y: VERSION moved to 1.1.0" [ "$(tr -d '\r' < "$A/VERSION")" = "1.1.0" ]
check "scripts change, plain run + y: the new script arrived" same_file "$A/scripts/doctor.mjs" "$UP2/scripts/doctor.mjs"
OUT="$(cd "$TMP/buyer-risky-yes" && printf 'no\n' | MASTER_UPDATE_ANSWER_FROM_STDIN=1 bash scripts/update.sh 2>&1)"; RC=$?
check "scripts change, plain run + no: nothing changed" [ "$(tr -d '\r' < "$TMP/buyer-risky-yes/VERSION")" = "1.0.0" ]

# 7. the real update (it changes only docs and tasks, so --yes brings it in), with unsaved changes inside my-business/ that must not block it
printf '%s\n' "an unsaved line" >> "$BUYER/my-business/overrides.md"
setfile "$BUYER/my-business/notes-unsaved.md" "not saved in git yet"
setfile "$BUYER/my-business/staged.md" "staged but not saved"
(cd "$BUYER" && git add my-business/staged.md)
rm -rf "$SNAP" && mkdir -p "$SNAP" && cp -R "$BUYER/my-business/." "$SNAP/"

run "$BUYER" --yes
check "--yes: exit code 0" [ "$RC" -eq 0 ] || say "$OUT"
check "--yes, docs and tasks only: not held back" hasnot "$OUT" "Held back"
check "--yes: VERSION moved to 1.1.0" [ "$(tr -d '\r' < "$BUYER/VERSION")" = "1.1.0" ]
check "--yes: the changed task file arrived" same_file "$BUYER/tasks/03-mention-watcher.md" "$UP/tasks/03-mention-watcher.md"
check "--yes: CHANGELOG arrived" same_file "$BUYER/CHANGELOG.md" "$UP/CHANGELOG.md"
check "--yes: the deleted file is gone" [ ! -e "$BUYER/docs/zz-retired.md" ]
check "--yes: the renamed file has its new name" [ -f "$BUYER/docs/zz-new-name.md" ]
check "--yes: the old name is gone" [ ! -e "$BUYER/docs/zz-old-name.md" ]
check "--yes: the planted upstream file was not copied in" [ ! -e "$BUYER/my-business/planted.md" ]
check "--yes: my-business/README.md is still the buyer's" same_file "$BUYER/my-business/README.md" "$SNAP/README.md"

IDENTICAL="yes"
for f in master.config.yaml overrides.md skills/my-skill.md notes-unsaved.md staged.md README.md .gitkeep; do
  if ! cmp -s "$BUYER/my-business/$f" "$SNAP/$f"; then IDENTICAL="no: $f"; fi
done
check "--yes: every buyer file in my-business/ is byte-identical" [ "$IDENTICAL" = "yes" ]
LIST_BEFORE="$(cd "$SNAP" && find . -type f ! -path './ready/*' | LC_ALL=C sort)"
LIST_AFTER="$(cd "$BUYER/my-business" && find . -type f ! -path './ready/*' | LC_ALL=C sort)"
check "--yes: no file was added to or removed from my-business/ (besides ready/)" [ "$LIST_BEFORE" = "$LIST_AFTER" ]
check "--yes: the staged file is still staged" has "$(cd "$BUYER" && git diff --cached --name-only)" "my-business/staged.md"
check "--yes: the unsaved change is still unsaved" has "$(cd "$BUYER" && git status --porcelain)" "my-business/overrides.md"
check "--yes: the update was saved as one git step" has "$(cd "$BUYER" && git log -1 --format=%s)" "Master update 1.0.0 -> 1.1.0"
check "--yes: the update step holds no buyer file" hasnot "$(cd "$BUYER" && git show --name-only --format= HEAD)" "my-business/"
check "--yes: Master's files are clean afterwards" [ -z "$(cd "$BUYER" && git status --porcelain -- tasks docs scripts VERSION CHANGELOG.md)" ]
check "--yes: counts the files (a rename = one removed, one added)" has "$OUT" "3 file(s) changed, 1 added, 2 removed."
check "--yes: names the changed task prompt" has "$OUT" "03-mention-watcher.md"
check "--yes: gives the v2 reminder" has "$OUT" "create a v2 task with the new prompt and pause the old one"
check "--yes: says my-business/ was not touched" has "$OUT" "my-business/ was not touched"
check "--yes: the add-on's ready copy is still there" [ -f "$BUYER/my-business/ready/master-live-link/zz-addon.md" ]
check "--yes: the add-on's ready copy was not removed" hasnot "$OUT" "zz-addon"
check "--yes: the ready copies were made again" has "$(cat "$BUYER/my-business/ready/03-mention-watcher.md" 2>/dev/null)" "TEST LINE ADDED IN 1.1.0."

# 8. already up to date
run "$BUYER" --check
check "up to date: exit code 0" [ "$RC" -eq 0 ]
check "up to date: says so" has "$OUT" "Master is up to date (version 1.1.0)"
run "$BUYER" --yes
check "up to date with --yes: exit code 0, nothing to do" [ "$RC" -eq 0 ]
check "up to date with --yes: says so" has "$OUT" "Nothing to do."

# 9. a copy saved with Windows line endings still runs
CRLF="$TMP/update-crlf.sh"
node -e 'const fs=require("fs");fs.writeFileSync(process.argv[2],fs.readFileSync(process.argv[1],"utf8").replace(/\r?\n/g,"\r\n"))' "$BUYER/scripts/update.sh" "$CRLF"
cp "$CRLF" "$BUYER/scripts/update-crlf.sh"
OUT="$(cd "$BUYER" && bash scripts/update-crlf.sh --check 2>&1)"; RC=$?
rm -f "$BUYER/scripts/update-crlf.sh"
check "Windows line endings: still runs (exit 0)" [ "$RC" -eq 0 ]
check "Windows line endings: same answer" has "$OUT" "Master is up to date (version 1.1.0)"

# 10. the seller changes only files under my-business/, with no new version: nothing happens
(cd "$UP" && setfile my-business/README.md "upstream changes the README again" && git add -A && git commit -q -m "README only") ||
  bad "could not change upstream's my-business/"
BEFORE_HEAD="$(cd "$BUYER" && git rev-parse HEAD)"
run "$BUYER" --yes
check "upstream-only my-business/ change: exit code 0" [ "$RC" -eq 0 ]
check "upstream-only my-business/ change: up to date" has "$OUT" "Master is up to date (version 1.1.0)"
check "upstream-only my-business/ change: the buyer's README is untouched" same_file "$BUYER/my-business/README.md" "$SNAP/README.md"
check "upstream-only my-business/ change: no new git step" [ "$(cd "$BUYER" && git rev-parse HEAD)" = "$BEFORE_HEAD" ]

# 11. after an update, a change of the CEO's to a Master file that is saved in git still blocks
(cd "$BUYER" && git add -A my-business >/dev/null 2>&1; git commit -q -m "my business" >/dev/null 2>&1; printf '%s\n' "MY LATER EDIT" >> RULES.md && git commit -q -am "my edit")
(cd "$UP" && setfile VERSION "1.2.0" && node -e '
    const fs = require("fs");
    const c = fs.readFileSync("CHANGELOG.md", "utf8");
    const entry = "## [1.2.0] - 2026-12-08\n\n### Fixed\n\n- TEST ENTRY 1.2.0.\n\n";
    const at = c.search(/^## \[\d/m);
    fs.writeFileSync("CHANGELOG.md", c.slice(0, at) + entry + c.slice(at));
  ' && git add -A && git commit -q -m "Master 1.2.0") || bad "could not make version 1.2.0"
run "$BUYER" --yes
check "saved edit after an update: exit code 1" [ "$RC" -eq 1 ] || say "$OUT"
check "saved edit after an update: names RULES.md" has "$OUT" "RULES.md"
check "saved edit after an update: the edit is kept" has "$(cat "$BUYER/RULES.md")" "MY LATER EDIT"

say ""
if [ "$FAIL" -eq 0 ]; then
  say "update.sh: all $PASS checks passed"
  exit 0
fi
say "update.sh: $FAIL of $((PASS + FAIL)) checks FAILED"
exit 1
