#!/usr/bin/env node
/*
 * Master: sh.mjs
 *
 * Starts one of Master's bash scripts the same way on every computer. The
 * short commands "npm test" and "npm run update" use it.
 *
 *   node scripts/sh.mjs update.sh [options]
 *
 * Why it exists: on Windows, npm runs its commands through the old Windows
 * command line. There, "bash" is either missing or starts Linux inside
 * Windows (WSL), which has its own git, Node and GitHub sign-in, so the
 * script would give misleading answers. This file finds the bash that came
 * with Git for Windows (Git Bash) and runs the script there. On a Mac and on
 * Linux it simply runs bash.
 *
 * Exit code: the script's own exit code, or 6 when no suitable bash was found.
 */

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const [name, ...args] = process.argv.slice(2);

if (!name || !/^[A-Za-z0-9._-]+\.sh$/.test(name) || !fs.existsSync(path.join(HERE, name))) {
  process.stderr.write(`Master: I do not know the script "${name || ''}". Use, for example: node scripts/sh.mjs update.sh\n`);
  process.exit(2);
}

/** The bash of Git for Windows, or null. Never the WSL bash in System32. */
function gitBash() {
  const candidates = [];
  const r = spawnSync('git', ['--exec-path'], { encoding: 'utf8', windowsHide: true });
  if (r.status === 0 && r.stdout.trim()) {
    // For example C:/Program Files/Git/mingw64/libexec/git-core -> C:/Program Files/Git/bin/bash.exe
    const exec = r.stdout.trim();
    candidates.push(path.resolve(exec, '..', '..', '..', 'bin', 'bash.exe'));
    candidates.push(path.resolve(exec, '..', '..', '..', 'usr', 'bin', 'bash.exe'));
  }
  for (const base of [process.env.ProgramFiles, process.env['ProgramFiles(x86)'], process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'Programs')]) {
    if (base) candidates.push(path.join(base, 'Git', 'bin', 'bash.exe'));
  }
  return candidates.find((c) => !/[\\/]system32[\\/]/i.test(c) && fs.existsSync(c)) || null;
}

let bash = 'bash';
if (process.platform === 'win32') {
  bash = gitBash();
  if (!bash) {
    process.stderr.write(
      [
        'Master: I could not find Git Bash, the bash that comes with Git for Windows.',
        'Install Git for Windows (it is free; docs/01-quickstart.md says where to get it),',
        `or open Git Bash yourself, go to the Master folder and run: bash scripts/${name} ${args.join(' ')}`.trimEnd(),
        'Nothing was changed.',
        '',
      ].join('\n'),
    );
    process.exit(6);
  }
}

const script = path.join(HERE, name).split(path.sep).join('/');
const r = spawnSync(bash, [script, ...args], { stdio: 'inherit', cwd: path.resolve(HERE, '..') });
if (r.error) {
  process.stderr.write(`Master: bash could not be started (${r.error.message}). Nothing was changed.\n`);
  process.exit(6);
}
process.exit(r.status === null ? 1 : r.status);
