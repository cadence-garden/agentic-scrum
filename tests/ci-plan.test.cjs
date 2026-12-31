'use strict';
// Which jobs a change needs, and which commit of Cadence Assistants a run is tested with.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {JOBS, plan} = require('../scripts/ci-plan.cjs');
const {problems} = require('../scripts/ci-gate.cjs');
const {pick} = require('../scripts/pick-pair.cjs');
const workflow = name => fs.readFileSync(path.resolve(__dirname, '../.github/workflows', name), 'utf8').replaceAll('\r\n', '\n');
const jobsOf = name => { const text = workflow(name); return new Map(text.slice(text.indexOf('\njobs:\n')).split(/\n(?=  [a-z-]+:\n)/).slice(1).map(job => [/^ {2}([a-z-]+):/.exec(job)[1], job])); };

test('the plan and ci.yml name the same jobs, and composition stands for each of them', () => {
  const jobs = jobsOf('ci.yml');
  assert.deepEqual([...jobs.keys()].filter(name => !['plan', 'test', 'composition'].includes(name)).sort(), [...JOBS].sort());
  for (const name of JOBS) {
    assert(jobs.get(name).includes(`\n    if: \${{ !cancelled() && needs.plan.outputs.${name} != 'false' }}\n`), name);
    assert(jobs.get('plan').includes(`\n      ${name}: \${{ steps.plan.outputs.${name} }}\n`), name);
  }
  // The rule of main asks for these two. A skipped required job would count as passed, so they always run.
  for (const name of ['test', 'composition']) assert(jobs.get(name).includes('\n    if: ${{ always() }}\n'), name);
  assert.deepEqual(/\n {4}needs: \[plan, (.*)\]\n/.exec(jobs.get('composition'))[1].split(', ').sort(), [...JOBS].sort());
});
test('the parts of a job are counted from 1 without a gap', () => {
  const jobs = jobsOf('ci.yml');
  for (const [name, variable] of [['smoke-windows', 'CADENCE_SMOKE_PART'], ['complete-answers', 'CADENCE_COMPLETE_PART']]) {
    const job = jobs.get(name), parts = JSON.parse(/\n {8}part: (\[.*\])\n/.exec(job)[1]);
    assert.deepEqual(parts, parts.map((_, i) => i + 1), name);
    assert(job.includes(`\n          ${variable}: \${{ matrix.part }}/\${{ strategy.job-total }}\n`), name);
  }
});
test('every job has a time limit', () => {
  for (const file of ['ci.yml', 'publish.yml']) for (const [name, job] of jobsOf(file)) assert.match(job, /\n {4}timeout-minutes: \d+\n/, file + ' ' + name);
});
test('a change runs what it touches, and an unknown file runs everything', () => {
  const jobs = (...files) => plan(files).jobs;
  for (const file of ['packages/scrum-base/payload/agents/qa/core.md', 'packages/agentic-scrum/package.json', 'some/new/place.txt', '.github/workflows/ci.yml', 'scripts/ci-check.cjs']) assert.deepEqual(jobs('README.md', file), JOBS, file);
  assert.deepEqual(jobs('README.md', 'CONTRIBUTING.md', 'packages/scrum-base/CONTRIBUTING.md'), []);
  assert.deepEqual(jobs('packages/agentic-scrum/README.md'), ['release-rehearsal']);
  assert.deepEqual(jobs('.github/workflows/publish.yml'), ['release-rehearsal']);
});
test('a gate is green only for green jobs and for those that the plan left out', () => {
  const plan = (outputs, result = 'success') => ({result, outputs});
  assert.deepEqual(problems({plan: plan({a: 'true', b: 'false'}), a: {result: 'success'}, b: {result: 'skipped'}}), []);
  assert.deepEqual(problems({plan: plan({a: 'true'}), a: {result: 'skipped'}}), ['a: skipped']);
  assert.deepEqual(problems({plan: plan({a: 'false'}), a: {result: 'failure'}}), ['a: failure']);
  assert.deepEqual(problems({plan: plan({a: 'true'}), a: {result: 'cancelled'}}), ['a: cancelled']);
  assert.deepEqual(problems({plan: plan({}, 'failure'), a: {result: 'success'}}), ['plan: failure']);
  assert.deepEqual(problems({plan: plan({})}), ['no job to stand for']);
});

// Branches of both sides; `held` are the commits that main of the other side already has.
const commit = ({own = {}, other = {}, held = []}, head) => pick('a/other', {own: 'a/own', sha: 's1', head}, {
  heads: repository => new Map(Object.entries({main: repository === 'a/own' ? 's1' : 'm1', ...(repository === 'a/own' ? own : other)})),
  holds: (repository, main, there) => { assert.deepEqual([repository, main], ['a/other', 'm1']); return held.includes(there); }
}).commit;
test('a pull request is tested with the branch of the same name, else with main', () => {
  assert.equal(commit({other: {'c2/both': 'b1'}}, 'c2/both'), 'b1');
  assert.equal(commit({}, 'c2/both'), 'm1');
  assert.equal(commit({other: {'c2/both': 'b1'}, held: ['b1']}, 'c2/both'), 'm1');
  assert.equal(commit({other: {'c2/both': 'b1'}}, 'main'), 'm1');
});
test('main keeps the pair of its merged pull request until the other side is merged', () => {
  const own = {'c2/both': 's1'}, other = {'c2/both': 'b1'};
  assert.equal(commit({own, other}), 'b1');
  assert.equal(commit({own, other, held: ['b1']}), 'm1');
  assert.equal(commit({own}), 'm1');
  assert.equal(commit({own: {'c2/both': 's0'}, other}), 'm1');
});
test('of several branches that end at the commit, the one on the other side counts; two of them there give main', () => {
  const own = {'c2/one': 's1', 'c2/two': 's1'};
  assert.equal(commit({own, other: {'c2/two': 'b2'}}), 'b2');
  assert.equal(commit({own, other: {'c2/one': 'b1', 'c2/two': 'b2'}}), 'm1');
});
