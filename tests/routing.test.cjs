'use strict';
// Routing: planning the upcoming iteration resolves to the Product Owner's sprint-planning
// flow, never to the Scrum Master's coordination module, and the core budgets stay intact.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');
const manifest = JSON.parse(read('package-manifest.json'));
const modules = manifest.contextualConduct.modules;
const PLANNING = ['plan-sprint-scrum', 'sprint.next.plan', 'iteration.upcoming.plan'];
const FLOW = 'skills/flows/sprint-planning/SKILL.md';

test('the Product Owner sprint-planning context is in the catalog with the flow as its resource', () => {
  const m = modules.find(x => x.id === 'scrum.product-owner.sprint-planning');
  assert.ok(m, 'scrum.product-owner.sprint-planning module');
  assert.deepStrictEqual(m.triggers, PLANNING);
  assert.deepStrictEqual(m.resources, [FLOW]);
  assert.deepStrictEqual(m.requires, []);
  assert.ok(fs.existsSync(path.join(root, 'payload', FLOW)));
  assert.match(read('payload/' + FLOW), /^---\nname: plan-sprint-scrum\n/);
});

test('each planning trigger routes to exactly one module, the Product Owner sprint-planning one', () => {
  for (const t of PLANNING) {
    const hits = modules.filter(x => x.id === t || x.triggers.includes(t)).map(x => x.id);
    assert.deepStrictEqual(hits, ['scrum.product-owner.sprint-planning'], t);
  }
  const sm = modules.filter(x => x.id.startsWith('scrum.master.'));
  for (const m of sm) for (const t of PLANNING) assert.ok(!m.triggers.includes(t), `${m.id} must not take ${t}`);
});

test('catalog IDs stay unique and IDs and triggers well formed', () => {
  const ids = modules.map(m => m.id);
  assert.strictEqual(new Set(ids).size, ids.length);
  const all = modules.flatMap(m => [m.id, ...m.triggers]);
  for (const id of all) assert.match(id, /^[a-z][a-z0-9.-]*$/);
  for (const m of modules) for (const r of m.resources) assert.ok(fs.existsSync(path.join(root, 'payload', r)), r);
});

test('the Scrum Master coordination module hands upcoming-iteration planning to the Product Owner', () => {
  const t = read('payload/agents-library/operations/scrum-master/modules/coordinate.md');
  assert.match(t, /Planning the upcoming iteration belongs to the Product Owner \(`plan-sprint-scrum`\)/);
});

test('the flow reports its own Skill while the Product Owner hosts its steps', () => {
  const row = read('payload/' + FLOW).split('\n').find(l => l.startsWith('| `executor` |'));
  assert.ok(row);
  assert.match(row, /reports Skill `plan-sprint-scrum` while hosting its steps/);
});

test('core budgets hold', () => {
  assert.deepStrictEqual(manifest.contextualConduct.core, []);
  const map = JSON.parse(read('payload/agents-library/operations/scrum-master/context-map.json'));
  assert.ok(map.core.length <= map.budget.maxCoreResources);
  const bytes = map.core.reduce((n, r) => n + Buffer.byteLength(read('payload/' + r)), 0);
  assert.ok(bytes <= map.budget.maxCoreBytes, `${bytes} > ${map.budget.maxCoreBytes}`);
});

test('the planning context ID names its owning role, not the Scrum Master', () => {
  const m = modules.find(x => x.triggers.includes('plan-sprint-scrum'));
  assert.strictEqual(m.id, 'scrum.product-owner.sprint-planning');
  assert.ok(!m.id.startsWith('scrum.master.'));
  assert.strictEqual(modules.filter(x => x.id === 'scrum.sprint-planning').length, 0);
});

test('catalog modules use only the conduct profile keys', () => {
  const KEYS = ['id', 'triggers', 'resources', 'requires', 'projectMirrors', 'when'];
  for (const m of modules) for (const k of Object.keys(m)) assert.ok(KEYS.includes(k), `${m.id}: ${k}`);
});

test('the Gardener loads how to record who passes a gate, and the text starts no flow', () => {
  const file = 'agents/scrum-gardener/modules/gate-owner.md', trigger = 'gate.owner.record';
  const extension = JSON.parse(read('package.json')).cadence.gardenerExtension.modules.filter(m => m.triggers.includes(trigger));
  assert.deepStrictEqual(extension.map(m => m.resources), [['payload/' + file]]);
  assert.deepStrictEqual(modules.filter(m => m.triggers.includes(trigger)).map(m => m.resources), [[file]]);
  const map = JSON.parse(read('payload/agents/scrum-gardener/context-map.json'));
  assert.deepStrictEqual(map.modules.filter(m => m.triggers.includes(trigger)).map(m => m.resources), [[file]]);
  const text = read('payload/' + file);
  assert.ok(Buffer.byteLength(text) <= map.budget.maxModuleBytes);
  for (const r of [/docs\/scrum\/process\/gates\/gates-index\.md/, /Only a person of the team who is responsible for the project, in their own message/, /start no Flow and change no item/, /only to the role that the rule names for it\. For any other gate or role say that it stays with the person/, /the person, the date, each gate by number and name/, /mark the record as withdrawn/]) assert.match(text, r);
});
