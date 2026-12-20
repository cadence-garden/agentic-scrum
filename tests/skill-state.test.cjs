'use strict';
// The package list and the text of a Skill name the same state.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const {capabilities} = JSON.parse(fs.readFileSync(path.join(root, 'package-manifest.json'), 'utf8'));
// What a text says about its own state: front matter, description, status line or row, readiness row.
const PLANNED = [/^status:\s*planned\b/m, /^description:.*\bplanned(; | \/ )not active/mi, /^(> )?\*\*Status: planned/m, /^\| `?status`? \| planned \|/mi, /^\| Readiness \| (\*\*)?(Status `?|catalog status )?planned\b/mi];

test('a Skill whose text says planned is planned in the package list', () => {
  const skills = capabilities.filter(c => !c.aliasOf && /SKILL\.md$/.test(c.entry) && fs.existsSync(path.join(root, 'payload', c.entry)));
  assert.ok(skills.length >= 20, `found ${skills.length}`);
  const wrong = skills.filter(c => c.status !== 'planned' && PLANNED.some(r => r.test(fs.readFileSync(path.join(root, 'payload', c.entry), 'utf8')))).map(c => c.id).sort();
  assert.deepStrictEqual(wrong, []);
});
