'use strict';
// Each process package carries its own copy of Scrum Base, which is not a package of its own.
// The source is packages/scrum-base; the copy is packages/<process>/scrum-base, which git ignores.
// Usage: node scripts/embed-base.cjs           make the copies new
//        node scripts/embed-base.cjs --packed  pack each process and compare the packed copy with the source
const {execFileSync} = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const processes = ['agentic-scrum', 'sprintless-scrum'];
const json = value => JSON.stringify(value, null, 2) + '\n';
const walk = (folder, below = '') => fs.readdirSync(path.join(folder, below), {withFileTypes: true}).flatMap(e => e.isDirectory() ? walk(folder, below + e.name + '/') : [below + e.name]);

// What the copy in one process has to be: the bytes of the source, under the name and version of its process.
function copyOf(pack, at = root) {
  const source = path.join(at, 'packages/scrum-base'), outer = JSON.parse(fs.readFileSync(path.join(at, 'packages', pack, 'package.json'), 'utf8'));
  const name = outer.name + '/scrum-base', {version} = outer;
  const manifest = JSON.parse(fs.readFileSync(path.join(source, 'package-manifest.json'), 'utf8'));
  Object.assign(manifest, {name, version, files: manifest.files.map(f => ({...f, owner: name}))});
  return new Map([
    ['index.cjs', fs.readFileSync(path.join(source, 'index.cjs'))],
    ['package.json', Buffer.from(json({name, version, private: true, main: 'index.cjs'}))],
    ['package-manifest.json', Buffer.from(json(manifest))],
    ...walk(path.join(source, 'payload')).map(f => ['payload/' + f, fs.readFileSync(path.join(source, 'payload', f))])
  ]);
}
function embed(pack, at = root) {
  const to = path.join(at, 'packages', pack, 'scrum-base'), files = copyOf(pack, at);
  fs.rmSync(to, {recursive: true, force: true});
  for (const [file, bytes] of files) {
    fs.mkdirSync(path.dirname(path.join(to, file)), {recursive: true});
    fs.writeFileSync(path.join(to, file), bytes);
  }
  return files.size;
}
function differences(folder, pack, at = root) {
  const want = copyOf(pack, at), have = fs.existsSync(folder) ? walk(folder) : [];
  return [
    ...[...want.keys()].filter(f => !have.includes(f)).map(f => 'missing: ' + f),
    ...have.filter(f => !want.has(f)).map(f => 'not in the source: ' + f),
    ...have.filter(f => want.has(f) && !want.get(f).equals(fs.readFileSync(path.join(folder, f)))).map(f => 'differs: ' + f)
  ];
}
function packed(pack, at = root) {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'packed-scrum-'));
  try {
    execFileSync('npm', ['pack', '--workspaces=false', '--ignore-scripts', '--silent', '--pack-destination', temp], {cwd: path.join(at, 'packages', pack), stdio: 'pipe', shell: process.platform === 'win32'});
    execFileSync('tar', ['-xzf', fs.readdirSync(temp).find(f => f.endsWith('.tgz'))], {cwd: temp});
    return differences(path.join(temp, 'package/scrum-base'), pack, at);
  } finally { fs.rmSync(temp, {recursive: true, force: true}); }
}
module.exports = {processes, embed, differences, packed};
if (require.main === module) {
  for (const name of processes) {
    if (!process.argv.includes('--packed')) { console.log(`${name}: ${embed(name)} files of Scrum Base copied`); continue; }
    const problems = packed(name);
    if (problems.length) {
      console.error(`${name}: the packed Scrum Base is not the source; run npm run build\n${problems.slice(0, 20).join('\n')}`);
      process.exitCode = 1;
    } else console.log(`${name}: the packed Scrum Base is the source`);
  }
}
