'use strict';
// Local demonstration only. No external tracker, delegate, or scheduler is contacted.
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'state','fixture-receipts');
exports.snapshot=()=>({complete:true,projectId:'demo-project',tracker:'fixture-board',active:['iteration-a'],upcoming:['iteration-b'],
  priority:{confirmed:true,revision:'p1',confirmedRevision:'p1'},refinementActive:[],refinementFinished:[],refinement:[{id:'fixture-1',revision:'v1',eligible:true}],
  work:[{id:'fixture-2',revision:'v1',eligible:true,stage:'delivery',iterationId:'iteration-a'}]});
exports.lookup=key=>{const p=path.join(root,key);return fs.existsSync(p)?JSON.parse(fs.readFileSync(p,'utf8')):null;};
exports.dispatch=action=>{
  fs.mkdirSync(root,{recursive:true});
  const receipt={key:action.key,reference:'fixture:'+action.key,role:action.role,items:action.items};
  const file=path.join(root,action.key);
  if(!fs.existsSync(file))fs.writeFileSync(file,JSON.stringify(receipt),{flag:'wx'});
  return {accepted:true};
};
