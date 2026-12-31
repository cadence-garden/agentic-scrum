'use strict';
// What a release may name: its peers, its tag and its copy of Scrum Base.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const root = path.resolve(__dirname, '..');
const {peerProblems} = require('../scripts/library-peers.cjs');
const {embed, differences} = require('../scripts/embed-base.cjs');
const {target} = require('../scripts/ci-check.cjs');
const read = (...file) => JSON.parse(fs.readFileSync(path.join(root, ...file), 'utf8'));

// The files these checks read, in a folder where they may be changed.
function copy(change = () => {}) {
  const at = fs.mkdtempSync(path.join(os.tmpdir(), 'scrum-release-'));
  const put = (file, value) => { fs.mkdirSync(path.dirname(path.join(at, file)), {recursive: true}); fs.writeFileSync(path.join(at, file), JSON.stringify(value)); };
  put('profession-parents.json', read('profession-parents.json'));
  for (const name of ['scrum-base', 'agentic-scrum', 'sprintless-scrum']) for (const file of ['package.json', 'package-manifest.json']) put(`packages/${name}/${file}`, read('packages', name, file));
  change(at, put);
  return at;
}
for (const name of ['agentic-scrum', 'sprintless-scrum']) test(name + ' has exactly the peers its roles need', () => {
  assert.deepEqual(peerProblems(name), []);
  const file = `packages/${name}/package.json`, peers = edit => copy((at, put) => { const p = read(file); edit(p.peerDependencies); put(file, p); });
  assert.deepEqual(peerProblems(name, peers(p => { p['@cadence-garden/devops-engineer'] = '^0.1.0'; })), [name + ': the peer @cadence-garden/devops-engineer is one too many; no role extends its template']);
  assert.deepEqual(peerProblems(name, peers(p => { delete p['@cadence-garden/qa-engineer']; })), [name + ': the peer @cadence-garden/qa-engineer is missing, but roles extend its template']);
  assert.deepEqual(peerProblems(name, peers(p => { delete p['@cadence-garden/gardener']; })), [name + ': the peer @cadence-garden/gardener is missing']);
  assert.deepEqual(peerProblems(name, peers(p => { delete p['@cadence-garden/publisher']; })), [name + ': the peer @cadence-garden/publisher is missing']);
  assert.match(peerProblems(name, peers(p => { p['@cadence-garden/developer'] = '*'; })).join(), /needs a minimum version/);
});

test('each process has its own tag, and Sprintless Scrum is refused with the reason', () => {
  const agentic = read('packages/agentic-scrum/package.json'), noSprints = read('packages/sprintless-scrum/package.json');
  const tag = p => `refs/tags/${p.name.split('/')[1]}-v${p.version}`;
  const name = p => tag(p).slice('refs/tags/'.length);
  const ask = (ref, event = 'workflow_dispatch', released = '') => spawnSync(process.execPath, [path.join(root, 'scripts/ci-check.cjs'), 'tag'], {encoding: 'utf8', env: {...process.env, GITHUB_REF: ref, GITHUB_EVENT_NAME: event, RELEASE_TAG: released}});
  const yes = ask(tag(agentic)), no = ask(tag(noSprints));
  assert.deepEqual([yes.status, yes.stdout], [0, 'agentic-scrum\n'], yes.stderr);
  assert.deepEqual([no.status, no.stdout, no.stderr], [1, '', '@cadence-garden/sprintless-scrum is not released: it has no Flows of its own yet\n']);
  assert.equal(target(tag(noSprints), name(noSprints), [agentic, {...noSprints, private: undefined}]), 'sprintless-scrum');
  // A release run also compares the tag of the release with the tag it runs on.
  const right = ask(tag(agentic), 'release', name(agentic)), wrong = ask(tag(agentic), 'release', 'agentic-scrum-v0.1.0');
  assert.deepEqual([right.status, right.stdout], [0, 'agentic-scrum\n'], right.stderr);
  assert.deepEqual([wrong.status, wrong.stdout], [1, '']);
  assert.match(wrong.stderr, /refs\/tags\/agentic-scrum-v0\.1\.0/);
  for (const ref of ['refs/tags/scrum-base-v0.0.0', 'refs/tags/agentic-scrum-v0.1.0', 'refs/heads/main']) assert.throws(() => target(ref), /Expected the tag of a process package/);
});

test('a copy of Scrum Base that differs from the source is found', () => {
  const at = copy(at => { for (const f of ['index.cjs', 'payload']) fs.cpSync(path.join(root, 'packages/scrum-base', f), path.join(at, 'packages/scrum-base', f), {recursive: true}); });
  embed('agentic-scrum', at);
  const folder = path.join(at, 'packages/agentic-scrum/scrum-base'), role = path.join(folder, 'payload/agents/qa/core.md');
  assert.deepEqual(differences(folder, 'agentic-scrum', at), []);
  fs.appendFileSync(role, 'one line more\n');
  fs.writeFileSync(path.join(folder, 'payload/extra.md'), 'x');
  fs.rmSync(path.join(folder, 'index.cjs'));
  assert.deepEqual(differences(folder, 'agentic-scrum', at), ['missing: index.cjs', 'not in the source: payload/extra.md', 'differs: payload/agents/qa/core.md']);
});

test('a missing template stops with its name and the way out', () => {
  const at = copy(at => fs.copyFileSync(path.join(root, 'packages/scrum-base/index.cjs'), path.join(at, 'packages/scrum-base/index.cjs')));
  const r = spawnSync(process.execPath, ['-e', 'require(process.argv[1])', path.join(at, 'packages/scrum-base/index.cjs')], {encoding: 'utf8', env: {...process.env, NODE_PATH: ''}});
  assert.equal(r.status, 1);
  assert.match(r.stderr, /Error: The package @cadence-garden\/developer is missing\. .*Install it: npm install @cadence-garden\/developer/);
});

test('a missing Publisher stops with its name and the way out', () => {
  const at = copy((at, put) => {
    fs.copyFileSync(path.join(root, 'packages/scrum-base/index.cjs'), path.join(at, 'packages/scrum-base/index.cjs'));
    for (const name of Object.keys(read('profession-parents.json'))) {
      put(`node_modules/@cadence-garden/${name}/package.json`, {main: 'index.json'});
      put(`node_modules/@cadence-garden/${name}/index.json`, {});
    }
  });
  const r = spawnSync(process.execPath, ['-e', 'require(process.argv[1])', path.join(at, 'packages/scrum-base/index.cjs')], {encoding: 'utf8', env: {...process.env, NODE_PATH: ''}});
  assert.equal(r.status, 1);
  assert.match(r.stderr, /Error: The package @cadence-garden\/publisher is missing\. .*Install it: npm install @cadence-garden\/publisher/);
});
