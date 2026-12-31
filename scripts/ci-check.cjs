'use strict';
// A release selects one public package. Verify the whole dependency chain before testing it.
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const repo = 'agentic-scrum';
const names = ['agentic-scrum', 'sprintless-scrum'];
const {peerProblems} = require('./library-peers.cjs');
const {embed, packed} = require('./embed-base.cjs');
const scope = '@cadence-garden/';
const folder = name => path.join(root, 'packages', name);
const pkg = name => require(path.join(folder(name), 'package.json'));

function validate() {
  for (const name of names) {
    const p = pkg(name);
    assert.equal(p.name, scope + name);
    assert.match(p.version, /^\d+\.\d+\.\d+$/);
    assert.equal(p.repository.url, 'git+https://github.com/cadence-garden/' + repo + '.git');
    assert.equal(p.repository.directory, 'packages/' + name);
    assert.deepEqual(peerProblems(name), []);
    assert(!Object.keys(p.dependencies || {}).length, 'Use shared peers for the Scrum packages');
    assert(p.files.includes('scrum-base/'), name + ' has to publish its copy of Scrum Base');
    // A process is released when it has Flows of its own, and not before.
    const flows = require(path.join(folder(name), 'package-manifest.json')).capabilities.length;
    assert.equal(Boolean(p.private), !flows, name + ' is private exactly as long as it has no Flows of its own');
  }
  assert.equal(pkg('scrum-base').private, true, 'Scrum Base is part of the process packages and has no release of its own');
}

function target(ref, tag, packages = names.map(pkg)) {
  const p = packages.find(x => ref === 'refs/tags/' + x.name.slice(scope.length) + '-v' + x.version);
  if (!p) throw Error('Expected the tag of a process package with its exact version, such as ' + packages.map(x => x.name.slice(scope.length) + '-v' + x.version).join(' or '));
  if (process.env.GITHUB_EVENT_NAME === 'release') assert.equal(ref, 'refs/tags/' + tag);
  if (p.private) throw Error(p.name + ' is not released: it has no Flows of its own yet');
  return p.name.slice(scope.length);
}

// The rehearsal of a release has a registry of its own, and there nothing arrives late.
const rehearsal = process.env.CADENCE_REHEARSAL_REGISTRY, registry = rehearsal || 'https://registry.npmjs.org/', attempts = rehearsal ? 1 : 60;
async function waitForDependencies(name) {
  for (const [dep, range] of Object.entries(pkg(name).peerDependencies)) {
    if (!dep.startsWith(scope)) continue;
    assert.match(range, /^\^\d+\.\d+\.\d+$/);
    const version = range.slice(1);
    const url = registry + dep + '/-/' + dep.slice(scope.length) + '-' + version + '.tgz';
    for (let attempt = 1; ; attempt++) {
      try {
        const response = await fetch(url, {signal: AbortSignal.timeout(15000)});
        if (response.ok && (await response.arrayBuffer()).byteLength) break;
      } catch { /* The registry may still be propagating the tarball. */ }
      assert(attempt < attempts, dep + '@' + version + ' is not downloadable');
      await new Promise(resolve => setTimeout(resolve, 10000));
    }
    console.log(dep + '@' + version + ' is downloadable');
  }
}

function check() {
  const run = (cwd, ...args) => execFileSync(process.execPath, args, {cwd, stdio: 'inherit'});
  const {scan} = require('../packages/agentic-scrum/scripts/packed-leak-check.cjs');
  run(root, 'scripts/licence-check.cjs');
  for (const name of ['scrum-base', ...names]) run(folder(name), 'scripts/rehash.cjs', '--check');
  for (const name of ['scrum-base', 'agentic-scrum']) run(folder(name), 'scripts/packed-leak-check.cjs');
  for (const name of names) {
    console.log('Checking ' + name);
    embed(name);
    run(root, 'scripts/licence-check.cjs', folder(name));
    assert.deepEqual(packed(name), [], name + ': the packed Scrum Base is not the source');
  }
  const identity = require('../.github/identity.json');
  const {files} = require('../.github/packed-allowlist.json');
  assert.deepEqual(files, {}, 'Sprintless Scrum allows no exceptions');
  const preview = folder('sprintless-scrum');
  const out = JSON.parse(execFileSync('npm', ['pack', '--dry-run', '--json', '--ignore-scripts'],
    {cwd: preview, encoding: 'utf8', maxBuffer: 1e8, shell: process.platform === 'win32'}));
  for (const {path: file} of Object.values(out)[0].files) {
    const text = fs.readFileSync(path.join(preview, file), 'utf8');
    assert.deepEqual(scan(text, {identity}), [], 'sprintless-scrum/' + file + ' failed the packed content check');
  }
}

module.exports = {target, validate};
if (require.main === module) main().catch(error => { console.error(error.message); process.exitCode = 1; });

//   (none)   everything a pull request and a release need before the tests
//   tag      the package that the release tag names, or the reason why it is not released
//   library  the tag of Cadence Assistants to test against: the lowest Gardener this package accepts,
//            which is released last there, after Assistant Base and the templates
//   wait     until all peers can be downloaded
async function main() {
  const mode = process.argv[2];
  validate();
  if (!mode) return check();
  const name = target(process.env.GITHUB_REF, process.env.RELEASE_TAG);
  if (mode === 'tag') console.log(name);
  else if (mode === 'library') console.log('gardener-v' + pkg(name).peerDependencies[scope + 'gardener'].slice(1));
  else if (mode === 'wait') await waitForDependencies(name);
  else throw Error('Unknown mode ' + mode);
}
