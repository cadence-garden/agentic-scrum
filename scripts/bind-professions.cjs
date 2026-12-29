'use strict';
// Explicitly rebind after reviewing a template change. Tests only check current pins.
// Each role takes the template of one library package as its parent, with the installed Patterns, which
// a role has to ask for itself: they do not come down from its parent.
const fs = require('node:fs');
const path = require('node:path');
const assignments = require('../profession-parents.json');
const parents = new Map();
for (const [name, children] of Object.entries(assignments)) {
  const library = require('@cadence-garden/' + name);
  const own = library.roles().filter(r => r.owner === library.name && r.abstract);
  if (own.length !== 1) throw Error('Expected one template in ' + library.name);
  const [{id, contextMap, owner}] = own;
  const {layer} = JSON.parse(fs.readFileSync(library.resource(contextMap, owner), 'utf8'));
  if (layer.id !== id) throw Error('Wrong profession definition ' + id);
  for (const child of children) {
    if (parents.has(child)) throw Error('Multiple professions for ' + child);
    parents.set(child, {id, revision: layer.definition.revision, patterns: 'installed'});
  }
}
const seen = new Set(), results = [];
for (const name of ['scrum-base','agentic-scrum','sprintless-scrum']) {
  const file = path.join(__dirname,'../packages',name,'package-manifest.json');
  const manifest = JSON.parse(fs.readFileSync(file,'utf8'));
  for (const role of manifest.roles) {
    if (role.id === 'process-gardener' || role.id === 'scrum-gardener') {
      const expected = role.id === 'process-gardener' ? 'gardener' : 'process-gardener';
      if (role.extends.id !== expected) throw Error('Gardener chain changed');
      continue;
    }
    if (seen.has(role.id) || !parents.has(role.id)) throw Error('Unmapped or duplicate ' + role.id);
    seen.add(role.id);
    const parent = parents.get(role.id);
    if (process.argv.includes('--check') && JSON.stringify(role.extends) !== JSON.stringify(parent))
      throw Error('Check profession pin on ' + role.id);
    role.extends = parent;
  }
  results.push([file, manifest]);
}
if (seen.size !== parents.size) throw Error('One or more assigned Scrum roles are missing');
if (!process.argv.includes('--check')) {
  for (const [file, manifest] of results) fs.writeFileSync(file, JSON.stringify(manifest,null,2)+'\n');
}
console.log(seen.size + ' Scrum role bindings and both Gardener parents checked');
