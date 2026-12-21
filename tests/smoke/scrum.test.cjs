'use strict';
// Smoke tests for the Gardener in a composed Agentic Scrum garden and the top Scrum
// assistants (Product Owner, Scrum Master Assistant, Senior Developer, QA). The garden is built from
// the four packed tarballs; git, gh and npm are replaced by programs that refuse and note every call,
// and tracker writes reach a recording Publisher, so nothing outside the garden changes.
// Run by the CI composition job: SMOKE_TARBALLS=<dir> node --test tests/smoke/
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const {skip, buildGarden, guardedPrograms, snapshot, changed, gardener, copies} = require('./support.cjs');

let root;
test.before(() => { if (!skip) root = buildGarden({plant: true}); });
const run = (args, opts) => gardener(root, args, opts);
const scripts = () => path.join(root, 'node_modules/@cadence-garden/agentic-scrum/payload/scripts/scrum');
const installed = file => require(path.join(scripts(), file));

test('composed install: one copy of each package, doctor ok with the plant', {skip}, () => {
  const fx = guardedPrograms();
  const r = run(['doctor'], {env: fx.env}).json;
  assert.strictEqual(r.ok, true, JSON.stringify(r));
  assert.strictEqual(r.project.plant, '@cadence-garden/agentic-scrum');
  assert.strictEqual(r.activated, false);
  const all = copies(root);
  for (const name of ['gardener', 'assistant-base', 'scrum-core', 'agentic-scrum']) assert.strictEqual(all['@cadence-garden/' + name]?.length, 1, name);
  assert.deepStrictEqual(fx.calls(), []);
});

test('the refusing programs are found first and note the call', {skip}, () => {
  const fx = guardedPrograms();
  const r = spawnSync('git', ['status', '--short'], {env: fx.env, encoding: 'utf8', shell: true});
  assert.notStrictEqual(r.status, 0);
  assert.deepStrictEqual(fx.calls(), [['git', ['status', '--short']]]);
});

test('identity: the person talks to the Gardener', {skip}, () => {
  const role = run(['role', 'gardener', '--full']).json;
  assert.deepStrictEqual([role.ok, role.role, role.activated], [true, 'gardener', false]);
  const conduct = run(['conduct']).json;
  assert.strictEqual(conduct.ok, true);
  const who = run(['route', 'tell me who you are']).json;
  assert.deepStrictEqual([who.action, who.owner], ['answer', 'gardener']);
});

// The routing the person relies on. Each row: request → action, skill, owner (and the
// requested flow when items are named: their state decides, the words only request).
const ROUTES = [
  ['make the plan for the upcoming sprint', 'run', 'plan-sprint-scrum', 'product-owner'],
  ['turn on the scrum master', 'run', 'scrum-master-control', 'scrum-master-assistant'],
  ['implement the password reset story', 'run', 'delivery-dev-story-ship', 'senior-developer'],
  ['file a bug: the export button is dead', 'run', 'validation-backlog-bug-file', 'qa'],
  ['refine our backlog', 'run', 'refine-backlog-scrum', 'refinement-coordinator'],
  ['review pull request 318', 'run', 'peer-review-scrum', 'technical-reviewer'],
  ['peer review PR 318', 'run', 'peer-review-scrum', 'technical-reviewer'],
  ['refine issue #207', 'issue', null, 'gardener', 'refine-backlog-scrum'],
  ['implement story #219', 'issue', null, 'gardener', 'delivery-dev-story-ship'],
  ['break down story #233', 'issue', null, 'gardener'],
  ['what can you do', 'list', null, 'gardener'],
  ['tell me who you are', 'answer', null, 'gardener'],
  ['process meeting notes from Tuesday', 'ask', null, null],
];
test('routing table: the right owner for each request', {skip}, () => {
  for (const [request, action, skill, owner, requested] of ROUTES) {
    const r = run(['route', request]).json;
    assert.deepStrictEqual([r.action, r.skill, r.owner, r.requested], [action, skill, owner, requested], request);
  }
});

test('a review request never reaches a flow that ships', {skip}, () => {
  for (const request of ['review pull request 318', 'peer review PR 318', 'review the pull request for the export button', 'please review PR 318 before it is merged']) {
    const r = run(['route', request]).json;
    assert.ok(!/ship|implement/.test(r.skill || ''), `${request} → ${r.skill}`);
    assert.ok(!(r.candidates || []).some(c => /ship|implement/.test(c.skill)), request);
  }
});

test('named items go through intake by state, like break-down', {skip}, () => {
  for (const request of ['refine issue #207', 'break down story #233', 'implement story #219', 'refine issues 207 and 233']) {
    const r = run(['route', request]).json;
    assert.deepStrictEqual([r.action, r.confidence, r.skill], ['issue', 'from-item-state', null], request);
    assert.ok(r.refs.length > 0, request);
  }
  const intake = run(['context', 'refine-backlog-scrum']).json;
  assert.strictEqual(intake.ok, true);
});

test('unattended mode: conduct reports it, and the router parks instead of asking', {skip}, () => {
  assert.deepStrictEqual(run(['conduct']).json.unattended, {active: false});
  const night = {CADENCE_UNATTENDED: '1', CADENCE_RUN_ID: 'run-after-hours'};
  const conduct = run(['conduct'], {extra: night}).json;
  assert.deepStrictEqual([conduct.unattended.active, conduct.unattended.runId], [true, 'run-after-hours']);
  assert.match(conduct.unattended.rule, /Never ask the person/);
  const r = run(['route', 'process meeting notes from Tuesday'], {extra: night}).json;
  assert.deepStrictEqual([r.action, r.asked], ['park', false]);
  const report = run(['parked'], {extra: night}).json;
  assert.strictEqual(report.count, 1);
  assert.strictEqual(report.parked[0].source, 'route');
});

for (const [roleId, skill] of [['product-owner', 'plan-sprint-scrum'], ['scrum-master-assistant', 'scrum-master-control'], ['senior-developer', 'delivery-dev-story-ship'], ['qa', 'validation-backlog-bug-file']]) {
  test(`${roleId} resolves with its skill, nothing activated or written`, {skip}, t => {
    // The garden has an entry file, as a person's garden does.
    const entry = path.join(root, 'AGENTS.md');
    fs.writeFileSync(entry, '# Garden\n', {flag: 'wx'});
    t.after(() => fs.rmSync(entry));
    const before = snapshot(root), fx = guardedPrograms();
    const r = run(['role', roleId, '--skill', skill, '--full'], {env: fx.env}).json;
    assert.strictEqual(r.ok, true, JSON.stringify(r).slice(0, 400));
    assert.deepStrictEqual([r.role.id, r.capability.id], [roleId, skill]);
    assert.strictEqual(r.activated, false);
    assert.ok(r.resources.length > 0);
    // Every text comes from an installed package; only the garden's laws come from its own entry file.
    for (const res of r.resources) {
      assert.ok(res.absolute.startsWith(path.join(root, 'node_modules')) || res.absolute === path.join(root, 'AGENTS.md'), `${res.path} is neither a text of a package nor the garden's entry file`);
      assert.ok(fs.existsSync(res.absolute), `missing resource ${res.path}`);
    }
    assert.strictEqual(run(['context', skill]).json.ok, true);
    assert.deepStrictEqual(fx.calls(), []);
    assert.deepStrictEqual(changed(before, snapshot(root)), []);
  });
}

// The plan is the Product Owner's, and nothing is written before the operator's yes via the Gardener.
const EXPECTED = {sprint: 'Iteration Harbor', inSprintStatus: 'Sprint Backlog', preSprintStatuses: ['Ready'], readyLabel: 'ready-for-planning', gateLabel: 'needs-attention', assignee: null};
const CANDIDATES = [
  {id: '#402', type: 'Story', points: 5, labels: ['ready-for-planning']},
  {id: '#417', type: 'Bug', labels: ['ready-for-planning']},
  {id: '#428', type: 'Story', points: 1, labels: ['ready-for-planning', 'needs-attention']},
  {id: '#436', type: 'Story', points: 13, labels: ['ready-for-planning']},
];
function recordingPublisher() {
  const requests = [];
  return {requests, publisher: {request: req => { requests.push(req); return {ok: true, receipt: 'smoke-' + requests.length}; }}};
}
const reader = {read: id => ({status: 'Ready', labels: ['ready-for-planning'], assignees: [], inSprint: false, id})};

test('plan confirmation gate: no write without the PO decision and the operator yes via the Gardener', {skip}, () => {
  const {buildPlan, applyPlan} = installed('sprint-planning-contract.cjs');
  const {confirmPlan, publisherProvider} = installed('sprint-planning-coordinator.cjs');
  const plan = buildPlan({velocity: 9, candidates: CANDIDATES, expected: EXPECTED});
  assert.deepStrictEqual(plan.planned.map(p => p.id), ['#402', '#417']);
  assert.strictEqual(plan.stoppedAt, '#436');
  const yes = {answer: 'yes', via: 'gardener', at: '2027-03-02T15:40:00Z'};
  const cases = [
    [{}, 'awaiting-product-decision'],
    [{productDecision: {decision: 'change', changes: ['drop #417']}, operator: yes}, 'reshow'],
    [{productDecision: {decision: 'accept'}}, 'awaiting-operator'],
    [{productDecision: {decision: 'accept'}, operator: {...yes, via: 'chat'}}, 'awaiting-operator'],
    [{productDecision: {decision: 'accept'}, operator: {...yes, answer: 'no'}}, 'declined'],
    [{productDecision: {decision: 'accept'}, operator: {...yes, answer: 'edits', changes: ['add #451']}}, 'reshow'],
  ];
  for (const [input, status] of cases) {
    const c = confirmPlan(plan, input), rec = recordingPublisher();
    assert.strictEqual(c.status, status, JSON.stringify(input));
    assert.strictEqual(c.confirmed, false);
    assert.strictEqual(applyPlan(c.plan || plan, publisherProvider(rec.publisher, c.confirmation, reader), EXPECTED).status, 'not-confirmed');
    assert.deepStrictEqual(rec.requests, [], `no Publisher request for ${status}`);
  }
  const ok = confirmPlan(plan, {productDecision: {decision: 'accept'}, operator: yes});
  assert.strictEqual(ok.status, 'confirmed');
  const rec = recordingPublisher();
  const report = applyPlan(ok.plan, publisherProvider(rec.publisher, ok.confirmation, reader), EXPECTED);
  assert.strictEqual(report.status, 'applied');
  assert.ok(rec.requests.length > 0);
  for (const req of rec.requests) {
    assert.strictEqual(req.to, 'publisher');
    assert.deepStrictEqual(req.authority, {kind: 'operator-yes', at: yes.at});
  }
  assert.deepStrictEqual([...new Set(rec.requests.map(r => r.item))], ['#402', '#417']);
});

// The Scrum Master coordinates; the Product Owner owns priority and the sprint plan.
const SM_CONFIG = {projectId: 'smoke', tracker: 'smoke-tracker', po: 'product-owner', recoveryMinutes: 60, refinementBatch: 2, maxActionsPerWake: 3,
  specialists: {build: 'senior-developer', verify: 'qa'}};
const smSnapshot = (priority, extra = {}) => ({complete: true, projectId: 'smoke', tracker: 'smoke-tracker', active: ['cedar'], upcoming: ['maple'], iterationRevision: 'it-1',
  planPending: true, planRevision: 'plan-1', priority, refinement: [{id: '#511', revision: 'r1', eligible: true}, {id: '#524', revision: 'r1', eligible: true}, {id: '#537', revision: 'r1', eligible: true}],
  refinementActive: [], refinementFinished: [], work: [{id: '#560', revision: 'w1', eligible: true, stage: 'build', iterationId: 'cedar'}], ...extra});

test('sprint gate: no plan before the PO confirms priority; planning and refinement go to the PO', {skip}, () => {
  const {nextRequests} = installed('scrum-master-runner.cjs');
  const config = {...SM_CONFIG, stateDirectory: os.tmpdir()};
  const unconfirmed = nextRequests(config, smSnapshot({confirmed: false, revision: 'p2'}), {});
  assert.ok(unconfirmed.some(a => a.kind === 'request-priority-confirmation' && a.role === 'product-owner'));
  assert.ok(!unconfirmed.some(a => a.kind === 'propose-sprint-plan'), 'no plan proposal before priority is confirmed');
  const stale = nextRequests(config, smSnapshot({confirmed: true, revision: 'p3', confirmedRevision: 'p2'}), {});
  assert.ok(!stale.some(a => a.kind === 'propose-sprint-plan'), 'a confirmation of an older priority does not count');
  const confirmed = nextRequests(config, smSnapshot({confirmed: true, revision: 'p2', confirmedRevision: 'p2'}), {});
  const plan = confirmed.find(a => a.kind === 'propose-sprint-plan');
  assert.deepStrictEqual([plan.role, plan.iterationId], ['product-owner', 'maple']);
  const refine = confirmed.find(a => a.kind === 'refine');
  assert.deepStrictEqual([refine.role, refine.items], ['product-owner', ['#511', '#524']], 'one batch, within the refinement limit');
  for (const a of confirmed) assert.ok(a.role === 'product-owner' || a.kind.startsWith('delegate-'), `${a.kind} goes to ${a.role}`);
  assert.strictEqual(confirmed.find(a => a.kind === 'delegate-build').role, 'senior-developer');
  assert.throws(() => nextRequests(config, {...smSnapshot({confirmed: true, revision: 'p2', confirmedRevision: 'p2'}), complete: false}, {}), /Incomplete/);
});

test('a wake dispatches through the adapter only, within the per-wake limit', {skip}, () => {
  const {run: runner} = installed('scrum-master-runner.cjs');
  const stateDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'smoke-sm-'));
  const config = {...SM_CONFIG, stateDirectory, maxActionsPerWake: 2};
  const dispatched = [], receipts = {};
  const adapter = {
    snapshot: () => smSnapshot({confirmed: true, revision: 'p2', confirmedRevision: 'p2'}),
    lookup: key => receipts[key] ?? null,
    dispatch: action => { dispatched.push(action); receipts[action.key] = {key: action.key, reference: 'receipt-' + dispatched.length}; return {accepted: true}; },
  };
  assert.strictEqual(runner(config, 'enable', adapter, {now: 1000}).status, 'enabled');
  const r = runner(config, 'wake', adapter, {now: 1000});
  assert.strictEqual(r.status, 'reconciled', JSON.stringify(r));
  assert.strictEqual(dispatched.length, 2);
  assert.deepStrictEqual(r.receipts, ['receipt-1', 'receipt-2']);
  assert.deepStrictEqual(fs.readdirSync(stateDirectory), ['scrum-master.json'], 'state stays in its directory');
});
