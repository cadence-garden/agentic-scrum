'use strict';
const assistantBase=require('@cadence-garden/assistant-base');
const {fingerprint}=require(assistantBase.resource('scripts/lib/project-adapter-contract.cjs'));
const {persistDocumentBatches}=require(assistantBase.resource('scripts/lib/publisher-document-batches.cjs'));
const {reviewStates,createActionPlan}=require('./meeting-action-plan.cjs');
const {questionAnswerTrace,renderQuestionAnswers}=require('./meeting-evidence.cjs');
const text=v=>typeof v==='string'&&v.trim().length>0;
const same=(a,b)=>fingerprint(a)===fingerprint(b);

// Normalized provider document contract: unknown properties and human content survive.
// The provider translates each fresh normalized plan into its own native indices.
function planMeetingDocument({current,profile,occurrence,outputKind,contribution,previousDigest,capabilities=[]}){
 if(profile?.confirmed!==true||profile.storage!=='long-lived')return {state:'existing-storage',reason:'tree-or-standalone-binding-remains-selected'};
 if(!text(profile.projectId)||!text(profile.collectionId)||!['notes','transcript','preparation'].includes(outputKind)||!text(occurrence?.id)||!text(occurrence?.meetingType)||!Number.isFinite(Date.parse(occurrence?.startsAt)))throw Error('Confirmed collection and occurrence identity required');
 if(!contribution||!text(contribution.id)||!text(contribution.sourceDigest)||!Object.hasOwn(contribution,'content'))throw Error('Stable contribution and source digest required');
 if(profile.sections==='native-tabs'&&!capabilities.includes('native-tabs-read-write'))return {state:'blocked',reason:'native-tabs-capability-unverified'};
 if(!['sections','native-tabs'].includes(profile.sections))throw Error('Explicit section representation required');
 const identity=fingerprint([profile.projectId,profile.collectionId,outputKind]);
 const document=structuredClone(current||{identity,outputKind,sections:[]});
 if(document.identity!==identity||document.outputKind!==outputKind||!Array.isArray(document.sections))throw Error('Collection binding conflict');
 if(new Set(document.sections.map(s=>s.meetingType)).size!==document.sections.length||document.sections.some(s=>!Array.isArray(s.occurrences)))throw Error('Invalid or duplicate meeting sections');
 const all=document.sections.flatMap(s=>s.occurrences||[]);
 if(new Set(all.map(o=>o.id)).size!==all.length)throw Error('Duplicate occurrence identity');
 const existing=all.find(o=>o.id===occurrence.id);
 if(existing&&(existing.meetingType!==occurrence.meetingType||existing.startsAt!==occurrence.startsAt))throw Error('Occurrence identity conflicts with current history');
 let section=document.sections.find(s=>s.meetingType===occurrence.meetingType);
 if(!section){section={id:fingerprint([identity,occurrence.meetingType]),meetingType:occurrence.meetingType,occurrences:[]};document.sections.push(section);}
 let target=section.occurrences.find(o=>o.id===occurrence.id);
 if(!target){target={...structuredClone(occurrence),contributions:[]};section.occurrences.push(target);}
 if(!Array.isArray(target.contributions))throw Error('Existing occurrence cannot be safely merged');
 const old=target.contributions.find(c=>c.id===contribution.id);
 if(old){
  // Same source is a rerun: keep even a human-edited contribution intact.
  if(old.sourceDigest!==contribution.sourceDigest){
   if(!previousDigest||fingerprint(old)!==previousDigest)throw Error('Reviewer edit or prior contribution conflict');
   Object.assign(old,structuredClone(contribution));
  }
 }else target.contributions.push(structuredClone(contribution));
 section.occurrences.sort((a,b)=>Date.parse(b.startsAt)-Date.parse(a.startsAt)||a.id.localeCompare(b.id));
 return {state:same(current??null,document)?'unchanged':'planned',identity,document};
}

// Compatibility name for the fixture/integration path. PO prepares the plan;
// only the actually dispatched Publisher consumes its accepted batch assignment.
// Calling this alias from PO does not dispatch Publisher or establish live readiness.
const saveMeetingDocument=persistDocumentBatches;

function meetingReview({meeting,evidence,scope,items,summary,counts,profile,provider={},questionAnswers=null}){
 const plan=createActionPlan({meeting,evidence,scope,items});
 const followup=questionAnswers===null?{}:{questionAnswers:questionAnswerTrace(questionAnswers),questionAnswersMarkdown:renderQuestionAnswers(questionAnswers)};
 if(profile?.confirmed!==true)return {plan,presentation:'existing-template',...followup};
 if(counts&&!Object.entries(counts).every(([key,v])=>text(key)&&Number.isSafeInteger(v.value)&&v.value>=0&&text(v.evidenceRef)))throw Error('Counts need evidence, not inferred precision');
 const requested=[];
 if(profile.collapsibleHistory){
  if(typeof provider.collapseRequiresPageless!=='boolean')return {plan,state:'blocked',reason:'collapse-layout-requirement-unverified'};
  requested.push('collapsible-history-read-write');
  if(provider.collapseRequiresPageless===true)requested.push('pageless-read-write');
 }
 if(profile.nativeReviewDropdown)requested.push('dropdown-read-write');
 const missing=requested.filter(c=>!provider.capabilities?.includes(c)||!provider.readbackVerified?.includes(c));
 if(missing.length)return {plan,state:'blocked',reason:'selected-layout-capability-unverified',missing};
 return {state:'planned',plan,summary,counts:structuredClone(counts||{}),...followup,presentation:profile.scanFirst?'outcome-first':'existing-template',
  actionReview:items.map(i=>({id:i.id,label:i.kind,reason:i.reason,proposal:structuredClone(i),review:{state:i.kind==='covered'?'skip':'awaiting',allowed:reviewStates},execution:{state:i.kind==='covered'?'covered':'not-run',reference:i.result?.reference||null}})),
  noAction:items.length===0?'No proposed actions; consult recorded coverage.':null,
  nativeControls:requested,pagelessChange:requested.includes('pageless-read-write'),colorOnlyMeaning:false};
}

function proposePlanningFields({current,mappings,decisions}){
 if(!Array.isArray(mappings)||!Array.isArray(decisions))throw Error('Explicit consumer field mapping required');
 return decisions.map(d=>{
  const matches=mappings.filter(m=>m.confirmed===true&&m.logicalField===d.logicalField);
  if(matches.length!==1||!text(matches[0].field)||!Object.hasOwn(current,matches[0].field))return {state:'unmapped',decision:structuredClone(d)};
  const m=matches[0],before=current[m.field];
  if(!Object.hasOwn(m.values||{},d.value))return {state:'unmapped-value',field:m.field};
  const after=m.values[d.value];
  return {state:same(before,after)?'covered':Object.hasOwn(d,'expectedBefore')&&!same(before,d.expectedBefore)?'conflict':'proposal',change:{operation:'replace',field:m.field,before:structuredClone(before),after:structuredClone(after)},approvalRequired:true};
 });
}
module.exports={planMeetingDocument,saveMeetingDocument,meetingReview,proposePlanningFields};
