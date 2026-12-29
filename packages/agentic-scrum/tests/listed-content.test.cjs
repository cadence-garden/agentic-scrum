'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const {check, unlisted, inPlace} = require('../scripts/listed-content.cjs');
const ORG = ['cadence', 'garden'].join('-'); // joined, so this file does not break the rule it tests
const LIST = {roots: ['README.md', '.github/', 'lib/', 'tests/*'], packages: ['known']};

function repo(files, message = 'first') {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'listed-'));
  for (const [f, text] of Object.entries({'.github/listed-content.json': JSON.stringify(LIST), ...files})) {
    fs.mkdirSync(path.dirname(path.join(d, f)), {recursive: true});
    fs.writeFileSync(path.join(d, f), text);
  }
  const git = (...args) => execFileSync('git', ['-C', d, '-c', 'user.name=N', '-c', 'user.email=n@example.invalid', ...args], {stdio: 'pipe'});
  git('init', '-q'); git('add', '-A'); git('commit', '-q', '-m', message);
  return d;
}

test('this repository passes', () => assert.deepStrictEqual(check(path.resolve(__dirname, '..')), []));

test('a place is a file, a folder or the files directly in one', () => {
  for (const f of ['README.md', 'lib/a/b.cjs', 'tests/a.test.cjs']) assert.ok(inPlace(f, LIST.roots), f);
  for (const f of ['README.md.bak', 'library/a.cjs', 'tests/other/a.cjs', 'docs/README.md']) assert.ok(!inPlace(f, LIST.roots), f);
});

test('only listed packages and repositories may be named', () => {
  assert.deepStrictEqual(unlisted(`@${ORG}/known, github.com/${ORG}/known.git. and https://github.com/${ORG}.`, LIST.packages), []);
  for (const text of [`@${ORG}/other`, `https://github.com/${ORG}/other/tree/main`]) assert.deepStrictEqual(unlisted(text, LIST.packages), ['other']);
});

test('files and commit messages are checked', () => {
  assert.deepStrictEqual(check(repo({'README.md': 'hello', 'lib/a.cjs': '1'})), []);
  assert.deepStrictEqual(check(repo({'tests/other/a.cjs': '1'})), ['tests/other/a.cjs: this place is not listed']);
  assert.deepStrictEqual(check(repo({'README.md': `See @${ORG}/other`})), ['README.md: names a package that is not listed']);
  assert.match(check(repo({'README.md': 'hello'}, `from ${ORG}/other`)).join(), /^commit [0-9a-f]{12}: names a package that is not listed$/);
});

test('an empty list stops the check', () => {
  const d = repo({'README.md': 'hello'});
  fs.writeFileSync(path.join(d, '.github/listed-content.json'), JSON.stringify({...LIST, packages: []}));
  assert.throws(() => check(d), /packages must be a list/);
});
