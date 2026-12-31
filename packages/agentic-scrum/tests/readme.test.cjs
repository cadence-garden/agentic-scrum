'use strict';
// The README's first fenced block after "## Install" is the direct --plant quick-start;
// release readbacks run that block verbatim.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
test('in the README the direct --plant block is the first block after Install and names this version', () => {
  const {version} = require('../package.json');
  const text = fs.readFileSync(path.join(__dirname, '..', 'README.md'), 'utf8');
  const first = text.slice(text.indexOf('## Install')).split('```')[1];
  assert.ok(first.includes(`prepare --dest my-garden --create --plant ${version} --plant-package @cadence-garden/agentic-scrum --install`), first);
});
test('the update commands in the README name the packages and versions of package.json', () => {
  const {name, version, peerDependencies: peers} = require('../package.json');
  const text = fs.readFileSync(path.join(__dirname, '..', 'README.md'), 'utf8');
  const lines = text.slice(text.indexOf('### Update from an earlier version'), text.indexOf('### Go back')).split('\n');
  const clear = lines.find(l => l.startsWith('npm pkg delete')), install = lines.find(l => l.startsWith('npm install --save-exact'));
  for (const pack of [name, ...Object.keys(peers)]) assert.ok(clear.includes(`"overrides[${pack}]"`), pack);
  const named = Object.fromEntries(install.split(' ').slice(3).map(word => word.split(/(?<=.)@/)));
  const common = ['assistant-base', 'gardener', 'publisher'].map(p => '@cadence-garden/' + p);
  assert.deepEqual(named, {[name]: version, ...Object.fromEntries(common.map(p => [p, peers[p].slice(1)]))});
});
