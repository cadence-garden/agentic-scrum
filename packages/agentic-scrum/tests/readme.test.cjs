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
