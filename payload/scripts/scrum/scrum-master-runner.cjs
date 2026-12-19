'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

function required(value, label) {
  if (typeof value !== 'string' || !value.trim()) throw Error('Missing ' + label);
  return value;
}
function bounded(value, min, max, label) {
  if (!Number.isInteger(value) || value < min || value > max) throw Error('Invalid ' + label);
}
const baseSchedule = {recoveryMinutes:60, refinementBatch:5, maxActionsPerWake:3};
function validate(config) {
  for (const key of ['projectId', 'tracker', 'po', 'stateDirectory']) required(config[key], key);
  bounded(config.recoveryMinutes, 1, 10080, 'recoveryMinutes');
  bounded(config.refinementBatch, 1, 5, 'refinementBatch');
  bounded(config.maxActionsPerWake, 1, 100, 'maxActionsPerWake');
  if (config.iterationLines !== undefined) {
    const ids = config.iterationLines;
    if (!Array.isArray(ids) || !ids.length || ids.some(id => typeof id !== 'string' || !id.trim()) || new Set(ids).size !== ids.length) {
      throw Error('Invalid configured iteration lines');
    }
  }
  if (!config.specialists || typeof config.specialists !== 'object') throw Error('Missing specialist bindings');
}
const digest = value => crypto.createHash('sha256').update(JSON.stringify(value)).digest('hex');
function request(config, kind, role, revision, items = [], iterationId = null) {
  required(revision, 'work revision');
  required(role, 'owner role for ' + kind);
  return {key:digest([config.projectId,config.tracker,kind,role,revision,iterationId,items]),kind,role,revision,iterationId,items};
}
// A configured line binds one current slot to one successor. Never pair arrays by position.
function iterationLines(config, snapshot) {
  const slots = [...snapshot.active, ...snapshot.upcoming];
  if (slots.some(id => typeof id !== 'string' || !id.trim()) || new Set(slots).size !== slots.length) {
    throw Error('Ambiguous iteration slots');
  }
  if (!config.iterationLines) {
    if (snapshot.active.length > 1 || snapshot.upcoming.length > 1 || snapshot.iterationLines !== undefined) {
      throw Error('Ambiguous iteration slots');
    }
    return [{active: snapshot.active[0], upcoming: snapshot.upcoming[0], iterationRevision: snapshot.iterationRevision,
      planPending: snapshot.planPending, planRevision: snapshot.planRevision}];
  }
  if (snapshot.planPending === true) throw Error('Planning requires a target iteration line');
  const lines = snapshot.iterationLines;
  if (!Array.isArray(lines) || lines.length !== config.iterationLines.length) throw Error('Incomplete iteration lines');
  const byId = new Map();
  const used = new Set();
  const active = new Set(snapshot.active), upcoming = new Set(snapshot.upcoming);
  for (const line of lines) {
    if (!line || byId.has(line.id) || !config.iterationLines.includes(line.id)) throw Error('Ambiguous iteration line');
    for (const [slot, ids] of [['active', active], ['upcoming', upcoming]]) {
      const id = line[slot];
      if (id === null) continue;
      if (!ids.has(id) || used.has(id)) throw Error('Ambiguous iteration slot binding');
      used.add(id);
    }
    byId.set(line.id, line);
  }
  if (used.size !== slots.length) throw Error('Unbound iteration slots');
  return config.iterationLines.map(id => byId.get(id));
}
function lineRequest(config, kind, revision, line, items, iterationId) {
  const action = request(config, kind, config.po, revision, items, iterationId);
  if (!line.id) return action; // Keep historical single-line operation keys.
  return {...action, key: digest([action.key, line.id, line.active, line.upcoming]),
    lineId: line.id, active: line.active, upcoming: line.upcoming};
}
function nextRequests(config, snapshot, completed) {
  if (!snapshot || snapshot.complete !== true || snapshot.tracker !== config.tracker || snapshot.projectId !== config.projectId) throw Error('Incomplete or wrong tracker snapshot');
  for (const list of ['active','upcoming','refinement','work']) if (!Array.isArray(snapshot[list])) throw Error('Missing tracker list: ' + list);
  const lines = iterationLines(config, snapshot);
  const actions = [];
  for (const line of lines) {
    if (!line.active || !line.upcoming) {
      actions.push(lineRequest(config, 'propose-iteration-slots', line.iterationRevision, line,
        [line.active, line.upcoming].filter(Boolean), null));
    }
  }
  const priority = snapshot.priority;
  if (!priority || typeof priority.confirmed !== 'boolean') throw Error('Missing priority decision');
  required(priority.revision, 'priority revision');
  if (!priority.confirmed || priority.confirmedRevision !== priority.revision) {
    actions.push(request(config,'request-priority-confirmation',config.po,priority.revision));
  } else {
    for (const line of lines) {
      if (line.upcoming && line.planPending === true) {
        actions.push(lineRequest(config, 'propose-sprint-plan', line.planRevision, line, [], line.upcoming));
      }
    }
  }
  // A member key survives changes to batch composition and replay of stale snapshots.
  // Count previously accepted work until the tracker positively reports its
  // terminal revision, even if a stale snapshot omits it from its WIP list.
  if (!Array.isArray(snapshot.refinementActive) || !Array.isArray(snapshot.refinementFinished)) throw Error('Missing refinement WIP evidence');
  const finished = new Set(snapshot.refinementFinished.map(item =>
    request(config,'refine-item',config.po,item.revision,[required(item.id,'finished issue ID')]).key));
  const occupied = new Set(snapshot.refinementActive.map(id => required(id,'active refinement issue ID')));
  for (const [key,receipt] of Object.entries(completed)) {
    if (receipt.refinementId && !finished.has(key) && !receipt.finished) occupied.add(receipt.refinementId);
  }
  const available = Math.max(0,config.refinementBatch-occupied.size);
  const refinement = [];
  const memberKeys = [];
  for (const item of snapshot.refinement) {
    if (refinement.length>=available) break;
    if (item.eligible!==true || item.needsAttention || item.inProgress || occupied.has(item.id) || refinement.includes(item.id)) continue;
    const key = request(config,'refine-item',config.po,item.revision,[required(item.id,'refinement issue ID')]).key;
    if (completed[key] || memberKeys.includes(key)) continue;
    refinement.push(item.id); memberKeys.push(key);
    if (refinement.length === config.refinementBatch) break;
  }
  if (refinement.length) actions.push({...request(config,'refine',config.po,digest(memberKeys),refinement),memberKeys});
  for (const item of snapshot.work) {
    if (item.eligible!==true || item.needsAttention || item.inProgress || !snapshot.active.includes(item.iterationId)) continue;
    actions.push(request(config,'delegate-'+item.stage,config.specialists[item.stage],item.revision,[required(item.id,'work issue ID')],item.iterationId));
  }
  return actions.filter(a => !completed[a.key]);
}

function loadState(file,config) {
  if (!fs.existsSync(file)) return {version:1,projectId:config.projectId,tracker:config.tracker,enabled:false,events:{},receipts:{},pending:null,nextWakeAt:null};
  const state=JSON.parse(fs.readFileSync(file,'utf8'));
  if (state.version!==1 || state.projectId!==config.projectId || state.tracker!==config.tracker) throw Error('State binding mismatch');
  return state;
}
function writeState(file,state) {
  const temp=file+'.'+crypto.randomUUID()+'.tmp';
  const fd=fs.openSync(temp,'wx',0o600);
  try {fs.writeFileSync(fd,JSON.stringify(state,null,2));fs.fsyncSync(fd);} finally {fs.closeSync(fd);}
  fs.renameSync(temp,file);
}
function run(config, operation, adapter, input={}) {
  config = {...baseSchedule,...config};
  validate(config);
  if (!['enable','disable','resume','invoke','wake','status'].includes(operation)) throw Error('Unknown operation');
  const dir=path.resolve(config.stateDirectory), file=path.join(dir,'scrum-master.json');
  if (operation==='status') return loadState(file,config);
  fs.mkdirSync(dir,{recursive:true});
  const lock=file+'.lock';
  let fd;
  try {fd=fs.openSync(lock,'wx',0o600);} catch(e){if(e.code==='EEXIST') return {status:'busy-or-interrupted',lock}; throw e;}
  try {
    const now=input.now ?? Date.now();
    if (!Number.isSafeInteger(now)) throw Error('Invalid event time');
    const state=loadState(file,config);
    const save=()=>writeState(file,state);
    if (operation==='disable') {state.enabled=false;state.nextWakeAt=null;save();return {status:'disabled'};}
    if (operation==='enable' || operation==='resume') {
      if (!adapter || !['snapshot','lookup','dispatch'].every(k=>typeof adapter[k]==='function')) throw Error('Execution adapter unavailable');
      if (!state.enabled) {state.enabled=true;state.nextWakeAt=now;save();}
      return {status:'enabled',nextWakeAt:state.nextWakeAt};
    }
    if (!state.enabled) return {status:'disabled'};
    if (operation==='wake' && now<state.nextWakeAt) return {status:'not-due',nextWakeAt:state.nextWakeAt};
    const eventId=operation==='wake' ? 'wake:'+state.nextWakeAt : 'event:'+required(input.eventId,'event ID');
    const eventKey=digest(eventId);
    if (operation==='invoke' && state.events[eventKey]) return {status:'duplicate-event'};
    const completed=[];
    try {
      if (!adapter || !['snapshot','lookup','dispatch'].every(k=>typeof adapter[k]==='function')) throw Error('Execution adapter unavailable');
      // Take one refinement batch per wake. The adapter rechecks current authority on every dispatch.
      const snap=adapter.snapshot(config.tracker);
      const candidates=nextRequests(config,snap,state.receipts);
      for (const item of snap.refinementFinished) {
        const key=request(config,'refine-item',config.po,item.revision,[item.id]).key;
        if (state.receipts[key]?.refinementId) state.receipts[key].finished=true;
      }
      const pending=state.pending;
      let queue = pending ? [pending] : candidates;
      for (let attempt = 0; attempt < config.maxActionsPerWake && queue.length; attempt++) {
        const action = queue.shift();
        state.pending=action;save();
        let receipt=adapter.lookup(action.key);
        if (receipt===null) {
          if (pending?.key===action.key && !candidates.some(a=>a.key===action.key)) {
            state.pending=null;save();queue=candidates;continue;
          }
          if (snap.limit?.blocked) throw Error('Execution limit: '+(snap.limit.evidence || 'reason unreported'));
          const sent=adapter.dispatch({...action,tracker:config.tracker,projectId:config.projectId});
          if (sent?.accepted !== true) throw Error(sent?.evidence || 'Dispatch not confirmed');
          receipt=adapter.lookup(action.key);
        }
        if (!receipt || receipt.key!==action.key || !receipt.reference) throw Error('Dispatch readback unavailable');
        state.receipts[action.key]=receipt;
        for (const [i,key] of (action.memberKeys || []).entries()) state.receipts[key]={batch:action.key,refinementId:action.items[i]};
        state.pending=null;save();completed.push(receipt.reference);
        // A recovered batch can occupy slots absent from the snapshot. Recompute
        // remaining admissions only after recording the recovered member receipts.
        if (pending?.key === action.key) queue = nextRequests(config, snap, state.receipts);
      }
      state.events[eventKey]={at:now,receipts:completed};
      if (operation==='wake') state.nextWakeAt=now+config.recoveryMinutes*60000;
      state.blocker=null;save();
      return {status:'reconciled',receipts:completed,nextWakeAt:state.nextWakeAt};
    } catch(error) {
      state.blocker={eventId,reason:error.message,at:now};save();
      return {status:'checkpointed',reason:error.message,receipts:completed};
    }
  } finally {fs.closeSync(fd);fs.unlinkSync(lock);}
}

function openService(config, adapter, log = console.log, timers = globalThis) {
  config = {...baseSchedule,...config};
  validate(config);
  const inbox = path.join(config.stateDirectory, 'events');
  fs.mkdirSync(inbox, {recursive:true});
  function deliver() {
    for (const file of fs.readdirSync(inbox).sort()) {
      if (!/^[a-zA-Z0-9_-]+\.json$/.test(file)) continue;
      try {
        // Event producers publish complete files by atomic rename. Removing an
        // acknowledged envelope never removes the persistent event receipt.
        const full = path.join(inbox,file);
        const event = JSON.parse(fs.readFileSync(full,'utf8'));
        const result = run(config,'invoke',adapter,{eventId:event.id});
        log(result);
        if (['reconciled','duplicate-event'].includes(result.status)) fs.rmSync(full,{force:true});
      } catch(error) {log({status:'inbox-error',reason:error.message});}
    }
  }
  function recovery() {
    deliver();
    try {log(run(config,'wake',adapter));} catch(error) {log({status:'recovery-error',reason:error.message});}
  }
  const watcher = fs.watch(inbox,deliver);
  watcher.on('error',error=>log({status:'watch-error',reason:error.message}));
  recovery();
  const timer = timers.setInterval(recovery,config.recoveryMinutes*60000);
  return {close(){watcher.close();timers.clearInterval(timer);}};
}
function cli(args) {
  const [command,configName,eventId]=args;
  const root=path.dirname(path.resolve(required(configName,'config file')));
  const config=JSON.parse(fs.readFileSync(path.resolve(configName),'utf8'));
  config.stateDirectory=path.resolve(root,config.stateDirectory);
  const adapter=['status','disable'].includes(command)?null:require(path.resolve(root,required(config.adapter,'trusted adapter module')));
  if (command==='serve') {
    const worker=openService(config,adapter,r=>console.log(JSON.stringify(r)));
    process.once('SIGINT',()=>worker.close());
    process.once('SIGTERM',()=>worker.close());
    return {status:'listening',recoveryMinutes:config.recoveryMinutes};
  }
  return run(config,command,adapter,{eventId});
}
function main(args) {
  try{const result=cli(args); console.log(JSON.stringify(result,null,2)); if(['checkpointed','busy-or-interrupted'].includes(result.status))process.exitCode=2;}
  catch(e){console.error(e.message);process.exitCode=1;}
}
module.exports={run,cli,main,nextRequests,openService};
if(require.main===module) main(process.argv.slice(2));
