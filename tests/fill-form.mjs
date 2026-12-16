#!/usr/bin/env node
/*
 * Master: tests/fill-form.mjs
 *
 * A helper for the tests, not a test itself. It turns the example form into a
 * finished-looking form: every "PASTE-..." and "YOUR-..." value, every
 * ".example" address and handle, and the made-up brand names are replaced
 * with other made-up test values. The result renders with every copy marked
 * "Ready copy".
 *
 *   node tests/fill-form.mjs <example form> <new form>
 *   import { fillForm } from './fill-form.mjs'
 */

import fs from 'node:fs';
import process from 'node:process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const AT = String.fromCharCode(64);

export function fillForm(text) {
  let n = 0;
  return String(text)
    .replace(/"YOUR-EMAIL-ADDRESS"/g, `"ceo${AT}test.invalid"`)
    .replace(/"(PASTE|YOUR|EXAMPLE)[-_ ][^"]*"/g, () => `"TestDocument${++n}"`)
    .replace(/\.example(?=[/"])/g, '.test')
    .replace(/"Sunny Side Bakery"/g, '"Test Bakery"')
    .replace(/"Brand B"/g, '"Test Shop"')
    .replace(/"Brand C"/g, '"Test Local"');
}

const isMain = process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url));
if (isMain) {
  const [from, to] = process.argv.slice(2);
  if (!from || !to) {
    process.stderr.write('Use: node tests/fill-form.mjs <example form> <new form>\n');
    process.exit(2);
  }
  fs.mkdirSync(path.dirname(path.resolve(to)), { recursive: true });
  fs.writeFileSync(to, fillForm(fs.readFileSync(from, 'utf8')));
}
