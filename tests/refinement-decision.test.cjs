'use strict';
// What follows Product Owner's decision on a refined item stands in Scrum Core. The texts here name that place.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const payload = path.resolve(__dirname, '..', 'payload');
const read = p => fs.readFileSync(path.join(payload, p), 'utf8');
const SCHEMA = 'docs/scrum/process/schemas/backlog-flow.schema.yaml';

// A sentence or table cell that names a decision on a refined item and also a result for the item.
const DECISION = /\b(accept(ed|s)?|revise[sd]?|defer(s|red)?|(its|recorded|own) decision|decision is recorded)\b/i;
const RESULT = /Refinement \/ Done|stays? in `?refinement|keeps? (the item )?in `?refinement|no status (is|write)|writes no status|ready for dev|ready_for_dev|cancelled|on[ _]hold|icebox|freeze/i;
// Other decisions with the same words.
const OTHER = /spike|sprint|\bPR\b|notes|outcome|checkpoint|research|classif|partial|`(accepted|blocked|failed)`/i;
function results(dir, skip = []) {
  const found = [];
  const walk = d => fs.readdirSync(d, {withFileTypes: true}).forEach(e => {
    const p = path.join(d, e.name), name = path.relative(dir, p).replace(/\\/g, '/');
    if (e.isDirectory()) return walk(p);
    if (!/\.(md|json|ya?ml)$/.test(e.name) || skip.includes(name)) return;
    // Lines of one paragraph belong together; a list item, a table cell and a diagram line stand alone.
    const text = fs.readFileSync(p, 'utf8').replace(/\n(?=[ ]*[a-z`(])(?![ ]*(- |\w+(\[|\{| -->| -\.)|\w+:))/g, ' ');
    for (const part of text.split(/(?<=\.) |\n/)) if (DECISION.test(part) && RESULT.test(part) && !OTHER.test(part)) found.push(`${name}: ${part.trim().slice(0, 200)}`);
  });
  walk(dir);
  return found;
}

test('no text here gives its own result for a decision on a refined item', () => {
  assert.deepStrictEqual(results(payload), []);
  for (const p of ['docs/scrum/process/flow-schema.md', 'docs/scrum/additions/backlog-curator.md', 'skills/flows/refine-backlog-scrum/SKILL.md', 'skills/refinement-coordinator/discovery-meeting-refinement-hold-scrum/SKILL.md']) assert.match(read(p), /scrum-core:docs\/scrum\/tasks\/refinement\.md#what-follows-product-owners-decision/, p);
});

test('the flow schema leads each decision to the state that Scrum Core names', () => {
  const yaml = read(SCHEMA).replace(/\r/g, '');
  const items = (key, next) => yaml.split(`\n${key}:\n`)[1].split(next)[0].split(/\n(?=  - )/).map(b => Object.fromEntries([...b.matchAll(/^(?:  - |    )(\w+): (.+)$/gm)].map(m => [m[1], m[2]]))).filter(x => x.id || x.from);
  const nodes = new Map(items('nodes', '\n# ---').map(n => [n.id, n])), edges = items('edges', '\n# ---');
  const out = edges.filter(e => e.from === 'D_REFINEMENT_RESOLVE');
  assert.deepStrictEqual(Object.fromEntries(out.map(e => [e.branch, nodes.get(e.to).status])), {accept: 'refined', revise: 'ready_for_refinement', defer: 'ready_for_refinement'});
  // The decision block names the same three branches and no gate: G4 is the later step.
  const block = yaml.split('  - id: D_REFINEMENT_RESOLVE\n')[1].split('\n\n')[0];
  assert.deepStrictEqual([...block.matchAll(/- id: (\w+)\n.*\n +to_node: (\w+)/g)].map(m => [m[1], m[2]]), out.map(e => [e.branch, e.to]));
  assert.doesNotMatch(block, /human_gate/);
  assert.deepStrictEqual(edges.filter(e => e.from === 'N_STORY_REFINED').map(e => [e.to, e.human_gate]), [['N_STORY_READY_FOR_DEV', 'G4']]);
  // A Story that nobody wants any more can still be cancelled, by its own way and not by a defer.
  assert.deepStrictEqual(edges.filter(e => e.to === 'N_STORY_CANCELLED').map(e => [e.from, e.condition]), [['N_STORY_READY_FOR_REFINEMENT', 'story_withdrawn']]);
  // Every edge leads from and to something that exists.
  const known = new Set([...nodes.keys(), ...items('decisions', '\n# ---').map(d => d.id), 'START', 'ANY']);
  assert.deepStrictEqual(edges.flatMap(e => [e.from, e.to]).filter(id => id && !known.has(id)), []);
});

test('a revised or deferred item can be selected again', () => {
  assert.match(read('skills/flows/refine-backlog-scrum/SKILL.md'), /\| Already started \|.*unless a later round of the \[refinement policy\]/);
  assert.match(read('docs/scrum/additions/backlog-curator.md'), /Held after a defer, or after a revise without an open question card.*`process\/ready-for-refinement` stays.*later round is due/);
});

test('answered question cards bring only a revised item back, as its later round', () => {
  for (const p of ['skills/flows/refine-backlog-scrum/SKILL.md', 'docs/scrum/additions/backlog-curator.md']) assert.match(read(p).replace(/\s+/g, ' '), /resumes once from its checkpoint when every waited card has an answer, as the later round of the \[refinement policy\]/, p);
  assert.doesNotMatch(read('skills/flows/refine-backlog-scrum/SKILL.md').replace(/\s+/g, ' '), /held run resumes/i);
});
