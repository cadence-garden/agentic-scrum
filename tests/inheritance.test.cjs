'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const parents = require('../profession-parents.json');
const {released, roles: instructions} = require('./released-instructions.json');
const base = require('../packages/scrum-base');
const scrum = require('../packages/agentic-scrum');
const noSprints = require('../packages/sprintless-scrum');
const consumer = path.resolve(__dirname,'..');
const sourceRoles = ['scrum-base','agentic-scrum'].flatMap(name=>require('../packages/'+name+'/package-manifest.json').roles);
const mapped = Object.entries(parents).flatMap(([pack,children])=>children.map(child=>[child,pack]));
const templates = Object.fromEntries(Object.keys(parents).map(pack => {
  const library = require('@cadence-garden/'+pack);
  return [pack, library.roles().find(r=>r.owner===library.name)];
}));
// From Assistant Base down to the template that the role extends.
const chain = pack => { const {id,extends:up} = templates[pack]; return up.id==='base-assistant' ? ['base-assistant',id] : ['base-assistant',up.id,id]; };
const variants = id => id === 'scrum-master-assistant' || id === 'scrum-gardener' ? [scrum] : [base,scrum,noSprints];

test('each variant carries its own copy of Scrum Base under its own name', () => {
  for (const sdk of [base,scrum,noSprints]) assert.deepEqual(sdk.verify().problems,[]);
  for (const [sdk,name,other] of [[scrum,'agentic-scrum','sprintless-scrum'],[noSprints,'sprintless-scrum','agentic-scrum']]) {
    const pkg = require('../packages/'+name+'/package.json');
    assert.equal(sdk.name,pkg.name);
    assert.equal(sdk.version,pkg.version);
    const near = Object.keys({...pkg.dependencies,...pkg.peerDependencies});
    for (const absent of ['scrum-base',other]) assert(!near.includes('@cadence-garden/'+absent),absent);
    const owners = sdk.owners().map(o=>o.name);
    assert(owners.includes(pkg.name+'/scrum-base'));
    assert(!owners.some(o=>o==='@cadence-garden/scrum-base'||o.startsWith('@cadence-garden/'+other)));
  }
  assert(!noSprints.roles().some(r=>r.id==='scrum-master-assistant'));
  assert(!base.roles().some(r=>r.id==='scrum-gardener'));
  assert.equal(new Set(mapped.map(([id])=>id)).size, mapped.length);
  assert.deepEqual(sourceRoles.map(r=>r.id).sort(),[...mapped.map(([id])=>id),'process-gardener','scrum-gardener'].sort());
});
for (const [roleId, pack] of mapped) test(roleId + ' extends ' + templates[pack].id, () => {
  for (const sdk of variants(roleId)) {
    const receipt = sdk.resolveRole({consumer,roleId,profile:'contextual'});
    assert.deepEqual(receipt.inheritance.chain.map(x=>x.id),chain(pack));
    assert(receipt.inheritance.chain.every(x=>x.pin.status==='current'));
    assert.equal(receipt.role.id,roleId);
    assert(receipt.resources.some(r=>r.path===receipt.role.entry));
    assert.deepEqual(receipt.writes,[]);
  }
});
// A role that loses an instruction still starts, so only this comparison shows it.
for (const [roleId, expected] of Object.entries(instructions)) test(roleId + ' loads the instruction texts of the release', () => {
  for (const sdk of variants(roleId)) {
    const loaded = sdk.resolveRole({consumer,roleId,profile:'contextual'}).resources.filter(r=>r.layer!=='project').map(r=>r.path);
    assert.deepEqual(loaded.filter(p=>!p.startsWith('professions/')),expected,'compared with '+JSON.stringify(released));
  }
});
test('the comparison names every role', () => assert.deepEqual(Object.keys(instructions).sort(),sourceRoles.map(r=>r.id).sort()));
test('Gardener retains both stages of process inheritance', () => {
  const resolved = scrum.resolveRole({consumer,roleId:'scrum-gardener',profile:'contextual'});
  assert.deepEqual(resolved.inheritance.chain.map(m=>m.id),['base-assistant','gardener','process-gardener']);
});
test('tickets still reach their specialized Skill owners', () => {
  for(const [capabilityId,actor,parent] of [
    ['discovery-meeting-refinement-hold','refinement-coordinator','project-manager'],
    ['discovery-meeting-notes-process','meeting-coordinator','project-manager'],
    ['delivery-dev-story-ship','senior-developer','developer']
  ]) {
    const result=scrum.resolveContext({consumer,capabilityId,profile:'contextual'});
    assert.equal(result.role.id,actor);
    assert.equal(result.inheritance.chain.at(-1).id,parent);
    assert(result.resources.some(r=>r.path===result.capability.entry));
  }
  const abstract = Object.values(templates).map(t=>t.id);
  for(const name of ['scrum-base','agentic-scrum']) {
    const manifest=require('../packages/'+name+'/package-manifest.json');
    for(const cap of manifest.capabilities) {
      const live = scrum.capabilities().find(x=>x.id===cap.id);
      assert.equal(live.actor,cap.actor,cap.id);
      assert(!abstract.includes(cap.actor),cap.id);
    }
  }
});
