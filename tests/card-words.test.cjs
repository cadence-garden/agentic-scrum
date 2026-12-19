'use strict';
// What a role reads when it starts or receives a card says nothing about how far our own
// development is. It made a role stop for no reason.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const payload = path.resolve(__dirname, '..', 'payload');
const walk = d => fs.readdirSync(d, {withFileTypes: true}).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
// These cards say themselves that their Skill is planned or disabled. For the other planned
// Skills the mark in the core says it.
const PLANNED = /discovery-arch-|discovery-po-meeting-refinement-resolve|discovery-meeting-prepare/;

test('the opening of a card names no state of our own development', () => {
  const cards = walk(path.join(payload, 'skills')).filter(f => path.basename(f) === 'ticket.md' && !PLANNED.test(f));
  assert.ok(cards.length > 0);
  const head = f => fs.readFileSync(f, 'utf8').split(/\r?\n\| /)[0].replace(/\s+/g, ' ');
  const words = /definition only|not a live binding|need verification|adoption remains pending/i;
  assert.deepStrictEqual(cards.filter(f => words.test(head(f))).map(f => path.basename(path.dirname(f))), []);
});

test('no core says that its assistant is only authored', () => {
  for (const f of walk(path.join(payload, 'agents')).filter(f => path.basename(f) === 'core.md')) assert.doesNotMatch(fs.readFileSync(f, 'utf8'), /Definition authoring alone/, f);
});
