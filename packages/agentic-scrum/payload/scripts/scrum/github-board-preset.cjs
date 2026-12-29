'use strict';
const preset=require('../../.cadence/scrum/presets/github-board-preset.json');
const assistantBase=require('@cadence-garden/assistant-base');
const {fingerprint}=require(assistantBase.resource('scripts/lib/project-adapter-contract.cjs'));
const {validateInventory}=require(assistantBase.resource('scripts/lib/project-view-contract.cjs'));
const {verifyGitHubLabels}=require(require('@cadence-garden/agentic-scrum/scrum-base').resource('scripts/scrum/github-label-preset.cjs'));
const {verifyGitHubField}=require('./github-field-preset.cjs');
const {verifyGitHubWorkType,preset:workTypePreset}=require('./github-work-type-preset.cjs');
const copy=x=>structuredClone(x),text=x=>typeof x==='string'&&x.trim().length>0;
const quote=x=>/^[\w/-]+$/.test(x)?x:JSON.stringify(x);

// Compile approved membership and captured presentation defaults into target IDs.
function compileGitHubBoardPreset({scope,inventory,bindings={},settings={},decisionRef,override}){
 validateInventory(inventory,scope);
 const unresolved=[],gap=reason=>unresolved.push(reason);
 if(!text(decisionRef))gap('preset-selection-evidence-missing');
 let selected;
 if(override!==undefined){
  if(!text(override?.decisionRef)||!Array.isArray(override?.definitions)||!override.definitions.length)gap('explicit-override-required');
  else selected=copy(override.definitions);
 }else{
  const labels=verifyGitHubLabels({scope,inventory:bindings.labelInventory});
  if(!labels.verified)unresolved.push(...labels.unresolved);
  const availableLabels=bindings.labelInventory?.labels?.map(x=>x.name)??[];
  const type=bindings.type,terms={};
  if(type?.representation==='native'){
   gap('native-classification-requires-explicit-override');
  }else if(type?.representation==='label'){
   // An inaccessible/missing API is not proof that native types are absent.
   const capability=bindings.workTypeCapability;
   if(capability?.complete!==true||!text(capability.evidenceRef)||capability.observation!=='absent'
    ||inventory.fields.some(x=>x.name?.toLowerCase()===workTypePreset.name.toLowerCase()))gap('work-type-capability-must-be-absent-for-fallback');
   for(const key of ['bug','spike','epic']){
    const name=type.labels?.[key];
    if(!text(name)||!availableLabels.includes(name))gap(`type-label-unresolved:${key}`);
    else terms[key]='label:'+quote(name);
   }
  }else if(type?.representation==='field'){
   const field=inventory.fields.find(x=>x.id===type.fieldId);
   unresolved.push(...verifyGitHubWorkType({field}).unresolved);
   if(field?.dataType!=='SINGLE_SELECT'||type.filterKey!=='work-type')gap('type-field-unresolved');
   for(const key of ['bug','spike','epic']){
    const option=field?.options?.find(x=>x.id===type.optionIds?.[key]);
    if(option?.name!==({bug:'Bug',spike:'Spike',epic:'Epic'})[key])gap(`type-option-unresolved:${key}`);
    else terms[key]=type.filterKey+':'+quote(option.name);
   }
  }else gap('type-representation-unresolved');
  const status=bindings.status,field=inventory.fields.find(x=>x.id===status?.fieldId);
  const option=field?.options?.find(x=>x.id===status?.inProgressOptionId);
  unresolved.push(...verifyGitHubField({field,name:'Status'}).unresolved);
  if(status?.filterKey!=='status'||option?.name!=='In Progress')gap('in-progress-status-unresolved');
  const statusTerm=option?status.filterKey+':'+quote(option.name):'';
  for(const label of ['process/ready-for-refinement','process/ready-for-planning','process/needs-attention'])
   if(!availableLabels.includes(label))gap(`process-label-unresolved:${label}`);
  // Legitimate absence of Sprint must not invent a calendar or block board use.
  // If mapped, validate the actual field; the membership expression stays intact.
  const iterationId=bindings.iterationFieldId;
  if(iterationId&&!inventory.fields.some(x=>x.id===iterationId&&x.dataType==='ITERATION'&&x.name==='Sprint'))gap('iteration-field-unresolved');
  selected=preset.views.map(view=>{
   const defaults={layout:view.layout,visibleFieldIds:view.visibleFields.map(name=>{
    const field=inventory.fields.find(x=>x.name===name);if(!field)gap(`presentation-field-unresolved:${view.key}:${name}`);return field?.id;
   })};
   const config={...defaults,...settings[view.key]};
   if((settings[view.key]?.layout!==undefined&&settings[view.key].layout!==defaults.layout)
    ||(settings[view.key]?.visibleFieldIds!==undefined&&fingerprint(settings[view.key].visibleFieldIds)!==fingerprint(defaults.visibleFieldIds)))gap(`presentation-override-requires-explicit-decision:${view.key}`);
   if(!['table','board','roadmap'].includes(config.layout)||!Array.isArray(config.visibleFieldIds))gap(`presentation-unresolved:${view.key}`);
   if(config&&Object.keys(config).some(k=>!['layout','visibleFieldIds','viewId'].includes(k)))gap(`unapproved-view-setting:${view.key}`);
   const filter=view.filter.replace(/\$type\.(bug|spike|epic)/g,(_,key)=>terms[key]??'').replace('$status.inProgress',statusTerm);
   return {key:view.key,name:view.name,layout:config?.layout,visibleFieldIds:config?.visibleFieldIds,
    ...(config?.viewId?{viewId:config.viewId}:{}),decisionRef,filter,
    requiredFieldIds:[...(type?.representation==='field'&&type.fieldId?[type.fieldId]:[]),...(status?.fieldId?[status.fieldId]:[]),...(view.key==='backlog'&&iterationId?[iterationId]:[])],
    filterApproval:{scope:'board',decisionRef,exactFilter:filter}};
  });
  for(const key of Object.keys(settings))if(!preset.views.some(x=>x.key===key))gap(`unspecified-view:${key}`);
 }
 const sourceRef=`.cadence/scrum/presets/github-board-preset.json@${fingerprint(preset)};selection:${decisionRef};override:${override?.decisionRef??"none"}`;
 const presentation=preset.views.map(x=>({name:x.name,fieldOrder:x.fieldOrder.map(name=>inventory.fields.find(f=>f.name===name)?.id),
  groupByFieldIds:x.presentation.groupByFields.map(name=>inventory.fields.find(f=>f.name===name)?.id),
  verticalGroupByFieldIds:x.presentation.verticalGroupByFields.map(name=>inventory.fields.find(f=>f.name===name)?.id),
  sortByFields:x.presentation.sortByFields.map(x=>({fieldId:inventory.fields.find(f=>f.name===x.field)?.id,direction:x.direction}))}));
 const sprint=inventory.fields.find(x=>x.name==='Sprint'&&x.dataType==='ITERATION');
 let expectedIterationGroups=sprint?null:[null];
 if(sprint&&text(bindings.localDate)){
  const iterations=[...(sprint.configuration?.completedIterations??[]),...(sprint.configuration?.iterations??[])];
  if(!iterations.length)expectedIterationGroups=[null];
  else {
   const {resolveIterations}=require('./project-iteration-contract.cjs');
   const resolved=resolveIterations(iterations,bindings.localDate);
   expectedIterationGroups=planBacklogPresentation({currentIterationId:resolved.current?.id,previousIterationId:resolved.previous?.id}).groups;
  }
 }
 const backlogIntent={groupByFieldIds:sprint?[sprint.id]:[],groups:copy(preset.backlogPresentation),expectedIterationGroups,unassignedPosition:'last',source:'explicit-backlog-policy'};
 // The captured empty grouping remains provenance. Explicit Backlog policy owns
 // the effective target used by both verification and staged replacement.
 if(!override) presentation.find(x=>x.name==='Backlog').groupByFieldIds=copy(backlogIntent.groupByFieldIds);
 return {scope:copy(scope),sourceRef,viewOrderRequired:true,definitions:unresolved.length?[]:selected,viewOrder:selected?.map(x=>x.name)??[],presentation,backlogIntent,unresolved,
  overrideDecisionRef:override?.decisionRef??null};
}

function verifyGitHubBoardPreset({compiled,inventory}){
 const unresolved=[...compiled.unresolved];
 try{validateInventory(inventory,compiled.scope);}catch{return {verified:false,unresolved:[...unresolved,'inventory-unavailable-or-invalid']};}
 if(inventory.viewsOrderComplete!==true)unresolved.push('tab-order-readback-unavailable');
 if(fingerprint(inventory.views.map(x=>x.name))!==fingerprint(compiled.viewOrder))unresolved.push('tab-set-or-order-mismatch');
 for(const expected of compiled.definitions){
  const actual=inventory.views.find(x=>expected.viewId?x.id===expected.viewId:x.name===expected.name);
  if(!actual||['name','layout','filter','visibleFieldIds'].some(k=>actual[k]===undefined||fingerprint(actual[k])!==fingerprint(expected[k])))unresolved.push(`configured-view-mismatch:${expected.key}`);
  if(!compiled.overrideDecisionRef){
   const presentation=compiled.presentation?.find(x=>x.name===expected.name);
   if(presentation&&['fieldOrder','groupByFieldIds','verticalGroupByFieldIds','sortByFields'].some(k=>actual?.[k]===undefined||fingerprint(actual[k])!==fingerprint(presentation[k])))unresolved.push(`view-presentation-mismatch-or-unavailable:${expected.key}`);
  }
 }
 if(!compiled.overrideDecisionRef&&compiled.backlogIntent){
  const backlog=inventory.views.find(x=>x.name==='Backlog');
  if(!Array.isArray(backlog?.groupByFieldIds)||fingerprint(backlog.groupByFieldIds)!==fingerprint(compiled.backlogIntent.groupByFieldIds))unresolved.push('mandatory-backlog-sprint-grouping-unverified');
  if(compiled.backlogIntent.groupByFieldIds.length&&(!Array.isArray(compiled.backlogIntent.expectedIterationGroups)
   ||!Array.isArray(backlog?.visibleIterationGroups)||fingerprint(backlog.visibleIterationGroups)!==fingerprint(compiled.backlogIntent.expectedIterationGroups)||backlog?.unassignedPosition!=='last'))unresolved.push('mandatory-backlog-group-selection-or-order-unverified');
 }
 return {verified:unresolved.length===0,unresolved};
}

// Grouping is presentation only. Other-sprint members expose a decision, not a
// reason to narrow the approved membership filter or silently hide items.
function planBacklogPresentation({currentIterationId=null,previousIterationId=null,items=[]}){
 const groups=[currentIterationId,previousIterationId].filter((id,i,a)=>id&&a.indexOf(id)===i);
 groups.push(null);
 const other=items.filter(x=>x.iterationId&&!groups.includes(x.iterationId));
 return {groups,unresolved:other.length?['other-iteration-members-conflict-with-presentation']:[],
  unmatchedItemIds:other.map(x=>x.id)};
}
function defaultSprintSchedule({today,existing}){
 if(existing!==undefined&&existing!==null)return copy(existing);
 if(!/^\d{4}-\d{2}-\d{2}$/.test(today))throw Error('Local setup date required');
 const date=new Date(today+'T00:00:00Z');
 if(!Number.isFinite(date.getTime())||date.toISOString().slice(0,10)!==today)throw Error('Invalid local setup date');
 const days=(date.getUTCDay()-preset.sprintPolicy.startDay+7)%7;
 date.setUTCDate(date.getUTCDate()-days);
 return {startDate:date.toISOString().slice(0,10),duration:preset.sprintPolicy.durationDays,startDay:preset.sprintPolicy.startDay};
}
function proposeSprintSchedule({today,timeZone,existing,changeRequested=false,choices={},capabilities={}}){
 if(existing!=null&&!changeRequested)return {state:'preserved',schedule:copy(existing)};
 if(!text(timeZone))throw Error('User timezone required');
 try{new Intl.DateTimeFormat('en',{timeZone});}catch{throw Error('Invalid user timezone');}
 const defaults=defaultSprintSchedule({today});
 const startDay=choices.startDay??defaults.startDay,duration=choices.duration??defaults.duration;
 if(!Number.isInteger(startDay)||startDay<0||startDay>6||!Number.isInteger(duration)||duration<=0)throw Error('Invalid sprint weekday or duration');
 let startDate=choices.startDate;
 if(startDate===undefined){
  const date=new Date(today+'T00:00:00Z');date.setUTCDate(date.getUTCDate()-(date.getUTCDay()-startDay+7)%7);startDate=date.toISOString().slice(0,10);
 }
 const date=new Date(startDate+'T00:00:00Z');
 if(!/^\d{4}-\d{2}-\d{2}$/.test(startDate)||!Number.isFinite(date.getTime())||date.toISOString().slice(0,10)!==startDate||date.getUTCDay()!==startDay)throw Error('First start date conflicts with weekday');
 const next=new Date(date);next.setUTCDate(next.getUTCDate()+duration);
 const body={state:'awaiting-confirmation',timeZone,today,schedule:{startDate,duration,startDay},
  nextStartDate:next.toISOString().slice(0,10),choice:Object.keys(choices).length?'Accept shown schedule':'Accept defaults',
  enterSubmitsChoice:capabilities.enterSubmitsChoice===true};
 return {...body,fingerprint:fingerprint(body)};
}
function confirmSprintSchedule({proposal,response}){
 const blocked=reason=>({state:'blocked',reason});
 if(proposal?.state!=='awaiting-confirmation')return blocked('no-pending-calendar-proposal');
 const {fingerprint:claimed,...body}=proposal;
 if(fingerprint(body)!==claimed)return blocked('changed-calendar-proposal');
 if(response?.submitted!==true||!text(response.sourceRef))return blocked('explicit-calendar-response-required');
 if(response.reviewedProposalFingerprint!==claimed)return blocked('calendar-preview-not-confirmed');
 if(response.choice!=='accept-displayed-schedule'||(response.input==='enter'&&proposal.enterSubmitsChoice!==true))return blocked('unsupported-calendar-confirmation');
 return {state:'confirmed',schedule:copy(proposal.schedule),timeZone:proposal.timeZone,
  decisionRef:response.sourceRef,reviewedProposalFingerprint:claimed};
}
function planConfirmedSprintField({scope,inventory,proposal,response,definition,receipts=[]}){
 const confirmation=confirmSprintSchedule({proposal,response});
 if(confirmation.state!=='confirmed')return {state:'blocked',reason:confirmation.reason};
 const {normalizeDefinition,planIterationField}=require('./project-iteration-contract.cjs');
 let selected;
 try{selected=normalizeDefinition(definition);}catch{return {state:'blocked',reason:'invalid-calendar-definition'};}
 const schedule=confirmation.schedule;
 if(selected.decisionRef!==confirmation.decisionRef||selected.duration!==schedule.duration
  ||selected.iterations[0].startDate!==schedule.startDate
  ||selected.iterations.some((iteration,index)=>{
   const date=new Date(schedule.startDate+'T00:00:00Z');date.setUTCDate(date.getUTCDate()+index*schedule.duration);
   return iteration.duration!==schedule.duration||iteration.startDate!==date.toISOString().slice(0,10);
  }))return {state:'blocked',reason:'calendar-definition-not-confirmed'};
 const plan=planIterationField({scope,inventory,definition:selected,receipts});
 const {fingerprint:ignored,...body}=plan;
 const admitted={...body,calendarConfirmation:{decisionRef:confirmation.decisionRef,
  proposalFingerprint:confirmation.reviewedProposalFingerprint,timeZone:confirmation.timeZone}};
 return {...admitted,fingerprint:fingerprint(admitted)};
}
async function applyConfirmedSprintFieldPlan({plan,adapter,resolveCalendarDecision,authorize,saveReceipt}){
 const blocked=reason=>({state:'blocked',reason,verified:false,fieldId:null,receipts:[]});
 if(typeof resolveCalendarDecision!=='function'||!plan?.calendarConfirmation)return blocked('missing-calendar-decision-resolver');
 let decision,inventory,admitted;
 try{
  decision=copy(await resolveCalendarDecision(copy(plan.scope),copy(plan.calendarConfirmation)));
  if(!decision||fingerprint(decision.scope)!==fingerprint(plan.scope))return blocked('calendar-decision-scope-mismatch');
  inventory=copy(await adapter.inventory(copy(plan.scope)));
  admitted=planConfirmedSprintField({...decision,inventory});
 }catch{return blocked('calendar-decision-unavailable');}
 if(admitted.state==='blocked')return blocked(admitted.reason);
 if(fingerprint(admitted)!==fingerprint(plan))return blocked('calendar-source-plan-mismatch');
 const {calendarConfirmation,fingerprint:ignored,...body}=admitted;
 const {applyIterationFieldPlan}=require('./project-iteration-contract.cjs');
 // Recheck the separately owned submitted decision at the actual write boundary.
 const guardedAuthorize=async request=>{
  const latest=await resolveCalendarDecision(copy(plan.scope),copy(calendarConfirmation));
  if(fingerprint(latest)!==fingerprint(decision))return false;
  return typeof authorize==='function'&&await authorize(request)===true;
 };
 return applyIterationFieldPlan({plan:{...body,fingerprint:fingerprint(body)},adapter,authorize:guardedAuthorize,saveReceipt});
}
module.exports={preset:copy(preset),compileGitHubBoardPreset,verifyGitHubBoardPreset,planBacklogPresentation,defaultSprintSchedule,proposeSprintSchedule,confirmSprintSchedule,planConfirmedSprintField,applyConfirmedSprintFieldPlan};
