'use strict';
// A text in a package cannot know what a project has set up. The interface of a role
// says where to look and what ends the step; it claims nothing about the project.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const agents = path.resolve(__dirname, '..', 'payload', 'agents');
const interfaces = fs.readdirSync(agents).map(r => path.join(agents, r, 'interface.md')).filter(f => fs.existsSync(f));
const name = f => path.basename(path.dirname(f));
const line = (text, key) => text.split(/\r?\n/).find(l => l.startsWith(`- ${key}:`)) || '';

test('no interface claims that a project has set up nothing', () => {
  assert.ok(interfaces.length > 0);
  const claim = /Unresolved runtime bindings|not bound|unverified|not verified|unconfigured|is not set|(budget|attempts) unresolved/i;
  assert.deepStrictEqual(interfaces.filter(f => claim.test(fs.readFileSync(f, 'utf8'))).map(name), []);
});

test('every interface says where to look, that a route is tried, and what ends the step', () => {
  for (const f of interfaces) {
    const t = line(fs.readFileSync(f, 'utf8'), 'Project bindings');
    for (const part of [/look in the request, then in the project's `AGENTS\.md`/, /A limit of any kind in the request/, /never report a route as missing untried/,
      /Without a start way or without any limit nothing is started/, /a refusal ends the step: no other route is used/, /names what was tried, what came back and what is missing/]) assert.match(t, part, name(f));
  }
});

test('every interface lists the gaps of its own definition, or none', () => {
  for (const f of interfaces) assert.match(line(fs.readFileSync(f, 'utf8'), 'Known gaps of this definition'), /: \S/, name(f));
});
