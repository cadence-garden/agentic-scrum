'use strict';
// The way of a release of each public process package, into a registry on this machine. Nothing reaches npm.
// Usage: node scripts/release-rehearsal.cjs <folder of Cadence Assistants>
// Run it after scripts/embed-base.cjs. The packages of Cadence Assistants are put into the registry first, as they are
// released first. The publishing command and its npm are read from publish.yml, so they cannot differ from it.
// Not rehearsed, because only a real release has them: the sign-in to npm, the provenance and the tag of Cadence Assistants.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {validate} = require('./ci-check.cjs');
const root = path.resolve(__dirname, '..');

async function main(folder) {
  if (!folder) throw Error('usage: <folder of Cadence Assistants>');
  const assistants = path.resolve(folder), {registry, run} = require(path.join(assistants, 'scripts/local-registry.cjs'));
  const manifest = at => JSON.parse(fs.readFileSync(path.join(at, 'package.json'), 'utf8'));
  const workflow = fs.readFileSync(path.join(root, '.github/workflows/publish.yml'), 'utf8');
  const only = pattern => { const found = [...workflow.matchAll(pattern)]; assert.equal(found.length, 1, `publish.yml: expected one line like ${pattern}`); return found[0][1]; };
  const npm = only(/^ *- run: npm install -g (npm@\d+\.\d+\.\d+)$/gm), words = only(/^ *npm (publish .*)$/gm).split(' ');
  assert(words.includes('--provenance'), 'a release has provenance');
  for (const mode of ['tag', 'library', 'wait']) assert(workflow.includes('node scripts/ci-check.cjs ' + mode), 'publish.yml no longer calls ' + mode);
  validate();

  const packages = fs.readdirSync(path.join(root, 'packages')).map(name => manifest(path.join(root, 'packages', name))).filter(p => !p.private);
  assert(packages.length, 'no public package');
  const place = await registry({hide: packages.map(p => p.name + '@' + p.version)});
  try {
    // One call packs all of them; a call for each takes minutes.
    const library = path.join(assistants, 'packages'), there = fs.mkdtempSync(path.join(place.room, 'library-'));
    const packed = await run('npm', ['pack', '--workspaces=false', '--ignore-scripts', '--silent', '--pack-destination', there, ...fs.readdirSync(library).map(name => './' + name)], {cwd: library, env: place.env, shell: process.platform === 'win32'});
    assert.equal(packed.status, 0, 'packing Cadence Assistants stopped');
    for (const file of fs.readdirSync(there)) place.add(path.join(there, file));
    for (const p of packages) {
      const name = p.name.split('/')[1], tag = `${name}-v${p.version}`;
      const env = {...place.env, GITHUB_EVENT_NAME: 'release', GITHUB_REF: 'refs/tags/' + tag, RELEASE_TAG: tag, CADENCE_REHEARSAL_REGISTRY: place.origin};
      const step = async (what, program, args, options) => { const {status, text} = await run(program, args, {env, ...options}); assert.equal(status, 0, `${tag}, ${what}:\n${text.slice(-3000)}`); return text.trim(); };
      const check = mode => step(mode, process.execPath, ['scripts/ci-check.cjs', mode], {cwd: root});
      assert.equal(await check('tag'), name);
      const newest = await check('library');
      assert.match(newest, /^gardener-v\d+\.\d+\.\d+$/);
      await check('wait');
      await step('publish', 'npx', ['-y', npm, ...words.filter(word => word !== '--provenance')], {cwd: path.join(root, 'packages', name), shell: process.platform === 'win32'});
      const there = await (await fetch(place.origin + p.name.replace('/', '%2f'))).json();
      assert.equal(there['dist-tags'].latest, p.version, tag + ' is not the latest one after its release');
      console.log(`${tag}: tag, library (${newest}), dependencies and publishing hold`);
    }
  } finally { place.close(); }
}
main(process.argv[2]).catch(error => { console.error(error.message); process.exitCode = 1; });
