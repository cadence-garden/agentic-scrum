'use strict';
const preset=require('../../.cadence/scrum/presets/github-work-type-preset.json');
const fields=require('./github-field-preset.cjs');
const {fingerprint}=require(require('@cadence-garden/assistant-base').resource('scripts/lib/project-adapter-contract.cjs'));
const equal=(a,b)=>fingerprint(a)===fingerprint(b);
const planGitHubWorkType=args=>fields.planGitHubField({...args,name:preset.name});
const verifyGitHubWorkType=({field})=>fields.verifyGitHubField({field,name:preset.name});
async function applyGitHubWorkTypePlan({resolveWorkTypePreset,...args}){
 const resolveFieldPreset=typeof resolveWorkTypePreset==='function'?async (ref,scope)=>{
  const contract=await resolveWorkTypePreset(ref,scope);
  if(!contract||!equal(contract.preset,preset))throw Error('Work type source mismatch');
  return {...contract,name:preset.name,specification:fields.specification(preset.name)};
 }:undefined;
 return fields.applyGitHubFieldPlan({...args,resolveFieldPreset});
}
module.exports={preset:structuredClone(preset),sourceRef:fields.sourceRef,validateWorkTypeInventory:fields.validateFieldInventory,verifyGitHubWorkType,planGitHubWorkType,applyGitHubWorkTypePlan};
