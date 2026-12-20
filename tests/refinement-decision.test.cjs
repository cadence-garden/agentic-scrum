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

// A text about refinement that writes its own condition for when an item comes back. Only the policy has one.
const OWN = /(every|each|all) (waited |its |question )*cards? (has|have|is|are|was|were)|waited card|stub_if_unanswered|gate label: then|skip rule does not apply|saved checkpoint resumes|when its question cards are answered/i;
const BACK = /\b(resumes?|comes? back|brings? .{0,30}back|selects? it again|is selected again)\b/i;
const WHEN = /\b(when|once|until|after|unless|if|as soon as)\b/i;
// Sentences that use the same words for something else, each with its reason.
const FINE = [
  /comes? back (unexecuted|untouched|as a gap)/i, // a card that was filled wrongly, not an item
  /policy\]\([^)]*#re-refinement-after-questions\)\s*says (when|whether)|that policy says when|refinement policy says when|later round is due by the \[refinement policy\]/i, // names the place
  /this run resumes it/, // who keeps the claim
  /interrupted mid-batch resumes/, // a pass that was cut off, not an item
];
function conditions(dir, skip = []) {
  const found = [];
  const walk = d => fs.readdirSync(d, {withFileTypes: true}).forEach(e => {
    const p = path.join(d, e.name), name = path.relative(dir, p).replace(/\\/g, '/');
    if (e.isDirectory()) return walk(p);
    if (!/\.(md|json|ya?ml)$/.test(e.name) || skip.includes(name)) return;
    const whole = /refine-backlog|refinement-(hold|facilitate|resolve)|modules\/(refine|facilitate|refinement-resolve)\.md|refinement\.md$/.test(name);
    for (const block of fs.readFileSync(p, 'utf8').replace(/\r/g, '').split(/\n\s*\n|\n(?=\||- |\d+\. )/)) {
      if (!whole && !/Refine Backlog|refined item|refinement round|ready-for-refinement/.test(block)) continue;
      for (const s of block.replace(/\s+/g, ' ').split(/(?<=[.;|]) /)) {
        if (!whole && /Break Down Stories|Refine Spikes|breakdown/.test(s) && !/Refine Backlog/.test(s)) continue;
        if (OWN.test(s) || BACK.test(s) && WHEN.test(s) && !FINE.some(f => f.test(s))) found.push(`${name}: ${s.slice(0, 220)}`);
      }
    }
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
  assert.match(read('skills/flows/refine-backlog-scrum/SKILL.md'), /\| Already started \|.*unless a later round is due by the \[refinement policy\]/);
  assert.match(read('docs/scrum/additions/backlog-curator.md'), /Held after a defer, or after a revise without an open question card.*`process\/ready-for-refinement` stays.*later round is due/);
});

test('only the policy says when an item comes back', () => {
  // The search finds the conditions that stood in other texts before there was one place.
  const dir = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'one-way-back-'));
  fs.mkdirSync(path.join(dir, 'refine-backlog'));
  const old = ['The issue resumes once from it when every waited card has an answer at any level.', 'A held item resumes once when every card it waits on has an answer.', 'It is skipped, unless it was returned after Answer Questions removed its gate label: then its saved checkpoint resumes.', 'An item comes back after its answer.', 'Refine Backlog selects it again when the label is gone.'];
  for (const line of old) { fs.writeFileSync(path.join(dir, 'refine-backlog', 'a.md'), line + '\n'); assert.strictEqual(conditions(dir).length, 1, line); }
  assert.deepStrictEqual(conditions(payload), []);
});
