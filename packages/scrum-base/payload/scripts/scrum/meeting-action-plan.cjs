'use strict';
// Notes action plan: validated, digested proposals for review. It applies nothing;
// approved updates go to Backlog Curator's Update authorized issue.
const assistantBase=require('@cadence-garden/assistant-base');
const {fingerprint}=require(assistantBase.resource('scripts/lib/project-adapter-contract.cjs'));
const {renderQuestionAnswers}=require('./meeting-evidence.cjs');
const text=v=>typeof v==='string'&&v.trim().length>0;
const forbidden=new Set(['status','state','assignee','assignees','type','parent','parentId']);
const reviewStates=['awaiting','approved','discuss','hold','skip'];
const evidence=v=>Array.isArray(v)&&v.length>0&&v.every(e=>text(e.reference)&&text(e.revision)&&e.verified===true);
function actionDigest(item){return fingerprint(item);}
function validateAction(item){
 if(!item||!text(item.id)||!['update','create','covered'].includes(item.kind)||!text(item.reason)||!evidence(item.evidence))throw Error('Invalid action evidence or identity');
 if(Object.hasOwn(item,'questionAnswers'))throw Error('Question answers belong to an exact answer record or replacement change');
 if(item.kind==='update'){
  if(!text(item.target?.id)||!text(item.target?.scopeId)||!text(item.authorRole)||!Array.isArray(item.changes)||!item.changes.length)throw Error('Incomplete update proposal');
  const fields=new Set();
  for(const c of item.changes){
   if(!text(c.field)||forbidden.has(c.field)||['__proto__','prototype','constructor'].includes(c.field)||fields.has(c.field))throw Error('Forbidden or duplicate update field');
   fields.add(c.field);
   if(c.operation==='replace'){
    if(!Object.hasOwn(c,'before')||!Object.hasOwn(c,'after'))throw Error('Exact before and after required');
   }else if(c.operation==='append-record'){
    if(!['decision','answer','question'].includes(c.record?.kind)||!text(c.record?.id)||!text(c.record?.text)||!evidence(c.record?.evidence))throw Error('Invalid additive record');
   }else throw Error('Unsupported update operation');
   // Answer records always carry the complete original source set. Replacement
   // answer blocks use the same explicit payload; validate even when unapproved.
   if(c.operation==='append-record'&&(c.record.kind==='answer'||Object.hasOwn(c.record,'questionAnswers'))){
    if(c.record.kind!=='answer')throw Error('Question answers require an answer record');
    if(c.record.text!==renderQuestionAnswers(c.record.questionAnswers))throw Error('Answer record must display the exact validated question mapping');
   }
   if(Object.hasOwn(c,'questionAnswers')){
    if(c.operation!=='replace'||c.after!==renderQuestionAnswers(c.questionAnswers))throw Error('Answer replacement must display the exact validated question mapping');
   }
  }
 }
 if(item.kind==='create'&&(!text(item.logicalType)||!text(item.title)||!text(item.scopeId)||!(item.parent===null||text(item.parent))))throw Error('Incomplete create proposal');
 if(item.kind==='covered'&&(!text(item.result?.reference)||item.result.verified!==true))throw Error('Covered item needs a verified result');
 return item;
}
function createActionPlan({meeting,evidence:sourceEvidence,scope,items}){
 if(!text(meeting)||!evidence(sourceEvidence)||!Array.isArray(scope)||!scope.length||!scope.every(text)||!Array.isArray(items))throw Error('Missing plan scope or evidence');
 const ids=new Set();for(const i of items){validateAction(i);if(ids.has(i.id))throw Error('Duplicate action identity');ids.add(i.id);if(i.kind==='update'&&!scope.includes(i.target.scopeId)||i.kind==='create'&&!scope.includes(i.scopeId))throw Error('Action outside plan scope');}
 const plan=structuredClone({apiVersion:1,meeting,evidence:sourceEvidence,scope,items});
 return {...plan,digest:fingerprint(plan)};
}
function planDigest(plan){const {digest,...body}=plan;return fingerprint(body);}
module.exports={reviewStates,validateAction,createActionPlan,actionDigest,planDigest};
