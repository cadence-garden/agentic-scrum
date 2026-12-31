'use strict';
// The library packages that a process needs: the common ones, and exactly those whose template is the parent of one of its roles.
// profession-parents.json maps each package (without the scope) to the roles that extend its template.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const scope = '@cadence-garden/';
const common = ['assistant-base', 'gardener', 'publisher'];
const read = (at, ...file) => JSON.parse(fs.readFileSync(path.join(at, ...file), 'utf8'));

// Every process holds Scrum Base, so the roles of Scrum Base count for each of them.
function needed(name, at = root) {
  const roles = ['scrum-base', name].flatMap(p => read(at, 'packages', p, 'package-manifest.json').roles.map(r => r.id));
  return Object.entries(read(at, 'profession-parents.json')).filter(([, children]) => children.some(c => roles.includes(c))).map(([p]) => p).sort();
}
function peerProblems(name, at = root) {
  const peers = Object.entries(read(at, 'packages', name, 'package.json').peerDependencies || {});
  const want = [...common, ...needed(name, at)].map(p => scope + p), have = peers.map(([p]) => p);
  return [
    ...want.filter(p => !have.includes(p)).map(p => `${name}: the peer ${p} is missing${common.includes(p.slice(scope.length)) ? '' : ', but roles extend its template'}`),
    ...have.filter(p => !want.includes(p)).map(p => `${name}: the peer ${p} is one too many; no role extends its template`),
    ...peers.filter(([, range]) => !/^\^\d+\.\d+\.\d+$/.test(range)).map(([p]) => `${name}: the peer ${p} needs a minimum version such as ^0.1.0`)
  ];
}
module.exports = {needed, peerProblems};
