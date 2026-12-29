'use strict';
const assistantBase=require('@cadence-garden/assistant-base');
const {createCallBudget}=require(assistantBase.resource('scripts/lib/bounded-io.cjs'));
const {fingerprint}=require(assistantBase.resource('scripts/lib/project-adapter-contract.cjs'));
const text=v=>typeof v==='string'&&v.trim().length>0;
const verified=e=>e?.verified===true&&text(e.reference)&&text(e.revision);

// Source snapshots and answer coverage are Scrum semantics. Renderers consume
// this same checked model; an approval never repairs a malformed answer set.
const answerLabels={answered:'Answered','partly-answered':'Partly answered',open:'Open'};
function questionAnswerTrace(input){
 if(!input||!Array.isArray(input.sources)||!input.sources.length||!Array.isArray(input.answers)||!Array.isArray(input.additionalFacts))throw Error('Complete question sources, answers and separate additional facts required');
 const link=e=>{if(!verified(e))throw Error('Verified source revision required');let u;try{u=new URL(e.reference);}catch{throw Error('Readable source link required');}if(!['https:','http:'].includes(u.protocol)||u.username||u.password)throw Error('Readable source link required');};
 const proof=list=>{if(!Array.isArray(list)||!list.length)throw Error('Answer or fact evidence required');list.forEach(link);};
 const sourceIds=new Set(),expected=new Map(),key=(s,q)=>JSON.stringify([s,q]);
 for(const source of input.sources){
  if(!text(source.id)||!text(source.title)||source.complete!==true||sourceIds.has(source.id)||!Array.isArray(source.questions)||!source.questions.length)throw Error('Complete unique nonempty original question sources required');
  sourceIds.add(source.id);link(source.evidence);const numbers=new Set(),ids=new Set();
  for(const q of source.questions){
   const number=typeof q.number==='string'?q.number:typeof q.number==='number'&&Number.isSafeInteger(q.number)&&q.number>0?String(q.number):'';
   if(!text(q.id)||!text(q.text)||!text(number)||number.trim()!==number||/[\r\n]/.test(number)||ids.has(q.id)||numbers.has(number))throw Error('Original question identity, number and text must be unambiguous');
   ids.add(q.id);numbers.add(number);expected.set(key(source.id,q.id),{q,source});
  }
 }
 const answers=new Map();
 for(const answer of input.answers){
  const k=key(answer?.sourceId,answer?.questionId),original=expected.get(k);
  if(!original||answers.has(k))throw Error('Unknown or duplicate question answer');
  const {q,source}=original;
  if(answer.sourceRevision!==source.evidence.revision||answer.number!==q.number||answer.questionText!==q.text)throw Error('Original question revision, number and text must be preserved');
  if(!Object.hasOwn(answerLabels,answer.status)||!text(answer.reason))throw Error('Explicit answer status and factual reason required');
  if(answer.status==='open'?![null,''].includes(answer.answer):!text(answer.answer))throw Error('Answer text must match answered, partial or open status');
  proof(answer.evidence);answers.set(k,answer);
 }
 if(answers.size!==expected.size)throw Error('Every original question requires an answer or explicit open result');
 for(const fact of input.additionalFacts){if(!text(fact?.text))throw Error('Additional fact text required');proof(fact.evidence);}
 return {groups:input.sources.map(source=>({source:structuredClone(source),rows:source.questions.map(q=>{const a=answers.get(key(source.id,q.id));return {questionId:q.id,number:q.number,question:q.text,status:a.status,statusLabel:answerLabels[a.status],answer:a.answer,reason:a.reason,evidence:structuredClone(a.evidence)};})})),additionalFacts:structuredClone(input.additionalFacts)};
}
function renderQuestionAnswers(input){
 const model=questionAnswerTrace(input);
 const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replace(/[\\`*_{}\[\]()#+.!|~]/g,'\\$&').replace(/\r?\n/g,'<br>');
 const link=(e,label)=>'['+escape(label)+'](<'+e.reference.replace(/[<>\s\\]/g,c=>encodeURIComponent(c))+'>)';
 const evidence=list=>list.map((e,i)=>link(e,'Evidence '+(i+1))+' (revision '+escape(e.revision)+')').join('; ');
 const parts=model.groups.map(({source,rows})=>[
  '### '+escape(source.title),
  link(source.evidence,'Original questions')+' · source '+escape(source.id)+' · revision '+escape(source.evidence.revision),
  '| Original question | Status | Answer and reason |\n| --- | --- | --- |\n'+rows.map(r=>'| **'+escape(r.number)+'** · '+escape(r.question)+' | '+r.statusLabel+' | '+(r.answer?escape(r.answer)+'<br>':'')+'**Reason:** '+escape(r.reason)+'<br>'+evidence(r.evidence)+' |').join('\n')
 ].join('\n\n'));
 if(model.additionalFacts.length)parts.push('### Additional facts\n\n'+model.additionalFacts.map(f=>'- '+escape(f.text)+' — '+evidence(f.evidence)).join('\n'));
 return parts.join('\n\n');
}

function backfillQuestions({invocation,meetings,maxMeetings,prior=[]}){
 if(invocation?.kind!=='explicit-history-backfill'||!text(invocation.authorityRef))throw Error('Explicit bounded backfill required');
 if(!Number.isSafeInteger(maxMeetings)||maxMeetings<1||maxMeetings>500)throw Error('Finite meeting budget required');
 if(!Array.isArray(meetings)||meetings.some(m=>!text(m.id)||!Number.isFinite(Date.parse(m.startsAt))))throw Error('Verified meeting dates required');
 const ordered=[...meetings].sort((a,b)=>Date.parse(b.startsAt)-Date.parse(a.startsAt)||a.id.localeCompare(b.id));
 const history=structuredClone(prior),coverage=[],gaps=[];
 for(const m of ordered.slice(0,maxMeetings)){
  if(m.complete!==true||!verified(m.evidence)){coverage.push({meeting:m.id,state:'incomplete'});gaps.push({meeting:m.id,reason:'missing-or-incomplete-evidence'});continue;}
  if(!Array.isArray(m.questions)){coverage.push({meeting:m.id,state:'unknown'});continue;}
  coverage.push({meeting:m.id,state:m.questions.length?'reviewed':'empty'});
  for(const q of m.questions){
   if(!text(q.id)||!text(q.text)||!verified(q.evidence)){gaps.push({meeting:m.id,reason:'unverified-question'});continue;}
   const sourceKey=m.id+':'+q.id;
   const previous=history.flatMap(h=>h.sources).find(s=>s.key===sourceKey);
   if(previous){
    if(previous.text!==q.text||fingerprint(previous.evidence)!==fingerprint(q.evidence)||previous.startsAt&&previous.startsAt!==m.startsAt){previous.conflict=true;gaps.push({meeting:m.id,reason:'historical-source-changed',question:sourceKey});}
    else if(!previous.startsAt)previous.startsAt=m.startsAt;
    continue;
   }
   // Cross-meeting deduplication requires a verified lineage key, never similar wording.
   const lineage=verified(q.lineage)?q.lineage.key:null;
   const match=lineage&&history.find(h=>h.lineage===lineage);
   const record=match||{id:sourceKey,text:q.text,lineage:lineage||null,sources:[],status:'unresolved',resolutions:[]};
   record.sources.push({key:sourceKey,meeting:m.id,startsAt:m.startsAt,evidence:structuredClone(q.evidence),text:q.text});
   if(!match)history.push(record);
  }
 }
 // Keep answers as historical evidence; their existence does not resolve a
 // later recurrence. Persist their originating occurrence for prior-only re-entry.
 for(const m of ordered.slice(0,maxMeetings).filter(m=>m.complete===true&&verified(m.evidence))){
  for(const r of m.resolutions||[]){
   const target=history.find(h=>h.id===r.questionKey||h.sources.some(s=>s.key===r.questionKey));
   if(!target||!['answered','superseded','dismissed'].includes(r.kind)||!text(r.explanation)||!verified(r.evidence)||!text(r.id)){
    gaps.push({meeting:m.id,reason:'unproven-resolution'});continue;
   }
   const observed={...structuredClone(r),meeting:m.id,startsAt:m.startsAt};
   const previous=target.resolutions.find(x=>x.id===r.id);
   if(!previous)target.resolutions.push(observed);
   else {
    const {meeting,startsAt,conflict,...body}=previous;
    if(fingerprint(body)!==fingerprint(r)||meeting&&meeting!==m.id||startsAt&&startsAt!==m.startsAt){previous.conflict=true;gaps.push({meeting:m.id,reason:'resolution-evidence-conflict',resolution:r.id});}
    else {previous.meeting=m.id;previous.startsAt=m.startsAt;}
   }
  }
 }
 for(const record of history){
  record.status='unresolved';record.currentResolutionIds=[];
  const sources=record.sources;
  if(!sources.length||sources.some(s=>s.conflict||!verified(s.evidence)||!Number.isFinite(Date.parse(s.startsAt)))){
   gaps.push({question:record.id,reason:'question-chronology-unverified'});continue;
  }
  const latestTime=Math.max(...sources.map(s=>Date.parse(s.startsAt)));
  const latest=sources.filter(s=>Date.parse(s.startsAt)===latestTime);
  record.currentQuestionKeys=latest.map(s=>s.key);record.text=latest[0].text;
  for(const r of record.resolutions){
   if(r.conflict||!verified(r.evidence)||!['answered','superseded','dismissed'].includes(r.kind)||!text(r.explanation)||!Number.isFinite(Date.parse(r.startsAt)))continue;
   // Evidence must name the latest question revision, not merely its lineage.
   const covers=[{questionKey:r.questionKey,revision:r.questionRevision},...(Array.isArray(r.covers)?r.covers:[])];
   if(latest.every(s=>covers.some(c=>c?.questionKey===s.key&&c?.revision===s.evidence.revision)
     &&(Date.parse(r.startsAt)>latestTime||Date.parse(r.startsAt)===latestTime&&r.meeting===s.meeting)))record.currentResolutionIds.push(r.id);
  }
  if(record.currentResolutionIds.length)record.status='resolved';
  else if(record.resolutions.length)gaps.push({question:record.id,latestQuestions:record.currentQuestionKeys,reason:'no-resolution-covering-latest-question'});
 }
 // Issue state is deliberately not used as question-resolution evidence.
 for(const m of ordered.slice(maxMeetings))coverage.push({meeting:m.id,state:'not-reviewed-budget'});
 return {history,unresolved:history.filter(h=>h.status==='unresolved'),coverage,gaps,complete:gaps.length===0&&ordered.length<=maxMeetings&&coverage.every(c=>['reviewed','empty'].includes(c.state))};
}

async function discoverTranscripts({meeting,sources,adapter,authorize,maxPages,maxCandidates,timeoutMs=30000}){
 meeting=structuredClone(meeting);sources=structuredClone(sources);
 const candidates=[],coverage=[];
 if(meeting?.confirmed!==true||![meeting.id,meeting.title,meeting.occurrenceId].every(text)||!Array.isArray(sources)||!sources.length||sources.some(s=>!text(s.id)||s.permitted!==true||!text(s.authorityRef)||s.shared===true&&s.sharedAuthorized!==true))return {state:'blocked',reason:'confirmed-identity-and-explicit-source-scope-required',candidates,coverage};
 if(new Set(sources.map(s=>s.id)).size!==sources.length||!Number.isSafeInteger(maxPages)||maxPages<1||maxPages>100||!Number.isSafeInteger(maxCandidates)||maxCandidates<1||maxCandidates>1000)return {state:'blocked',reason:'finite-unique-source-budget-required',candidates,coverage};
 if(typeof adapter?.search!=='function'||typeof authorize!=='function')return {state:'blocked',reason:'discovery-provider-unavailable',candidates,coverage};
 const budget=createCallBudget(timeoutMs),call=(fn,request)=>budget(fn,structuredClone(request));let pages=0;
 for(const source of sources){
  let cursor=null,complete=false;const seen=new Set();
  try{
   if(await call(authorize,{operation:'discover-transcript',source,meeting})!==true)throw Error('source-authority-denied');
   do{
    if(pages>=maxPages||candidates.length>=maxCandidates)break;
    const page=await call(adapter.search.bind(adapter),{sourceId:source.id,meetingId:meeting.id,title:meeting.title,occurrenceId:meeting.occurrenceId,cursor,limit:maxCandidates-candidates.length});pages++;
    if(page?.sourceId!==source.id||!Array.isArray(page.items)||page.items.length>maxCandidates-candidates.length)throw Error('provider-scope-or-bound-violation');
    for(const item of page.items){
     if(item.sourceId!==source.id||!text(item.id)||!verified(item.evidence))throw Error('candidate-provenance-unverified');
     const exact=item.meetingId===meeting.id&&item.occurrenceId===meeting.occurrenceId&&item.title===meeting.title;
     candidates.push({...structuredClone(item),match:exact?'exact':'needs-disambiguation'});
    }
    cursor=page.nextCursor??null;
    if(cursor!==null&&(!text(cursor)||seen.has(cursor)))throw Error('invalid-or-repeated-pagination');
    if(cursor!==null)seen.add(cursor);else complete=true;
   }while(cursor!==null);
   coverage.push({sourceId:source.id,state:complete?'complete':'budget-exhausted'});
  }catch(error){coverage.push({sourceId:source.id,state:'incomplete',reason:error.message});}
 }
 const exact=candidates.filter(c=>c.match==='exact');
 const complete=coverage.every(c=>c.state==='complete');
 return {state:!complete?'partial':exact.length===1&&candidates.length===1?'selected':candidates.length?'disambiguation-required':'not-found',selected:complete&&exact.length===1&&candidates.length===1?exact[0]:null,candidates,coverage,pages};
}

function mapMeetingDomains({items,domains,catchall=null,inventory}){
 if(!Array.isArray(domains)||domains.some(d=>d.confirmed!==true||!text(d.id))||new Set(domains.map(d=>d.id)).size!==domains.length)throw Error('Confirmed unique consumer domains required');
 if(catchall!==null&&!domains.some(d=>d.id===catchall))throw Error('Catchall must name a configured domain');
 const mapped=items.map(item=>{
  const matches=domains.filter(d=>(d.anchors||[]).includes(item.id)||(item.ancestryVerified===true&&(d.anchors||[]).some(a=>item.ancestorIds?.includes(a)))||(d.labels||[]).some(l=>item.labels?.includes(l))||(d.keywords||[]).some(k=>text(k)&&[item.title,item.text].filter(text).join(' ').toLocaleLowerCase().includes(k.toLocaleLowerCase()))).map(d=>d.id);
  return {id:item.id,domains:matches.length?matches:catchall?[catchall]:[],state:matches.length>1?'ambiguous':matches.length||catchall?'mapped':'unmatched'};
 });
 const openIds=Array.isArray(inventory?.openIds)?inventory.openIds:[];
 const missingOpenIds=openIds.filter(id=>!items.some(i=>i.id===id));
 return {mapped,missingOpenIds,coverageComplete:inventory?.complete===true&&verified(inventory.evidence)&&missingOpenIds.length===0&&mapped.every(m=>m.state==='mapped')};
}
module.exports={backfillQuestions,discoverTranscripts,mapMeetingDomains,questionAnswerTrace,renderQuestionAnswers};
