#!/usr/bin/env node
'use strict';
// Every tracked file stands in a place that .github/listed-content.json names, and every
// @cadence-garden/<x> or cadence-garden/<x> in files and commit messages is a listed package. A new
// place or package is added on purpose, in the same change. Fails closed.
//   roots     a file, a folder with everything in it (dir/), or only the files directly in it (dir/*)
//   packages  the names that may follow cadence-garden/
// Usage: node scripts/listed-content.cjs
const {execFileSync} = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const LIST = '.github/listed-content.json';
const NAME = /(?:@|\b)cadence-garden\/([A-Za-z0-9_][\w.-]*)/g;
const unlisted = (text, packages) => [...new Set([...text.matchAll(NAME)].map(m => m[1].replace(/[.-]+$/, '').replace(/\.git$/, '')))].filter(n => !packages.includes(n));
const inPlace = (file, roots) => roots.some(r => r.endsWith('/*') ? path.posix.dirname(file) + '/*' === r : r.endsWith('/') ? file.startsWith(r) : file === r);

function check(root) {
  const git = (...args) => execFileSync('git', args, {cwd: root, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024});
  const {roots, packages} = JSON.parse(fs.readFileSync(path.join(root, LIST), 'utf8'));
  for (const [k, v] of Object.entries({roots, packages})) if (!Array.isArray(v) || !v.length) throw Error(`${LIST}: ${k} must be a list with entries`);
  const problems = [];
  for (const f of git('ls-files', '-z').split('\0').filter(Boolean)) {
    if (!inPlace(f, roots)) problems.push(`${f}: this place is not listed`);
    if (unlisted(f + '\n' + fs.readFileSync(path.join(root, f), 'utf8'), packages).length) problems.push(`${f}: names a package that is not listed`);
  }
  for (const c of git('rev-list', 'HEAD').split('\n').filter(Boolean)) {
    if (unlisted(git('log', '-1', '--format=%B', c), packages).length) problems.push(`commit ${c.slice(0, 12)}: names a package that is not listed`);
  }
  return problems;
}

module.exports = {check, unlisted, inPlace};
if (require.main === module) {
  const problems = check(execFileSync('git', ['rev-parse', '--show-toplevel'], {encoding: 'utf8'}).trim());
  if (problems.length) {
    for (const p of problems) console.error('FAIL ' + p);
    console.error('Add it to ' + LIST + ' if it belongs here.');
    process.exit(1);
  }
  console.log('listed content ok: places and package names');
}
