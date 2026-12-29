'use strict';
// Scrum sprint-planning decisions for plan-sprint-scrum. Callers own live
// reads, the operator's confirmation and provider bindings; this module never calls a tracker
// except through the provider object handed to applyPlan.
//
// Write order per planned issue: link to the sprint → in-sprint status → assignee → remove the
// ready label. The ready label is removed last, so an issue that is in the sprint and still
// carries it is, by definition, an interrupted apply. Issues in the sprint without the label are
// complete or placed by a person, and are never touched.

const num = x => (typeof x === 'number' && Number.isFinite(x) ? x : 0);
const has = (list, value) => Array.isArray(list) && list.includes(value);

// Fields a completion item still lacks. Never relinks (it is in the sprint), never replaces
// assignees, never changes a status someone moved beyond the pre-sprint states.
function missingWrites(item, expected) {
  if (!has(item.labels, expected.readyLabel)) return [];
  const writes = [];
  if (item.status !== expected.inSprintStatus) {
    if (item.status == null || has(expected.preSprintStatuses, item.status)) writes.push('status');
  }
  if (expected.assignee && !has(item.assignees, expected.assignee)) writes.push('assign');
  writes.push('remove-ready-label');
  return writes;
}

function storyPoints(item) { return item.type === 'Story' && item.functional !== false ? num(item.points) : 0; }

// sprintItems: issues already in the next sprint. candidates: Backlog view order, not in a sprint,
// ready-labelled. Each candidate: {id,type,functional,points,labels,openQuestions:[],blockedBy:[]}.
function buildPlan({ velocity, sprintItems = [], candidates = [], expected }) {
  const completion = sprintItems.filter(i => !has(i.labels, expected.gateLabel)).map(i => ({ id: i.id, writes: missingWrites(i, expected) })).filter(c => c.writes.length);
  const load = sprintItems.reduce((sum, i) => sum + storyPoints(i), 0); // completion points counted once, here
  let remaining = num(velocity) - load;
  const plan = { velocity: num(velocity), load, completion, planned: [], held: [], skipped: [], stoppedAt: null, unused: 0, stop: null, confirmed: false };
  // Interrupted items a person has since flagged are reported and left until the gate label is cleared.
  for (const i of sprintItems) if (has(i.labels, expected.gateLabel) && has(i.labels, expected.readyLabel)) plan.skipped.push({ id: i.id, reason: 'in the sprint, needs attention' });
  if (remaining <= 0 && !completion.length) { plan.stop = 'sprint-full'; return plan; }
  if (remaining > 0) {
    for (const c of candidates) {
      if (has(c.labels, expected.gateLabel)) { plan.skipped.push({ id: c.id, reason: 'needs-attention' }); continue; }
      const plannable = ['Story', 'Bug', 'Chore'].includes(c.type);
      if (!plannable) { plan.skipped.push({ id: c.id, reason: `${c.type || 'unknown type'} is not plannable` }); continue; }
      if (Array.isArray(c.openQuestions) && c.openQuestions.length) { plan.held.push({ id: c.id, questions: c.openQuestions }); continue; }
      if (Array.isArray(c.blockedBy) && c.blockedBy.length) { plan.skipped.push({ id: c.id, reason: `prerequisite ${c.blockedBy.join(', ')} not ready` }); continue; }
      const functionalStory = c.type === 'Story' && c.functional !== false;
      if (functionalStory && !(num(c.points) > 0)) { plan.skipped.push({ id: c.id, reason: 'no Story Points' }); continue; }
      const cost = functionalStory ? num(c.points) : 0;
      if (cost > remaining) { plan.stoppedAt = c.id; break; }
      remaining -= cost;
      plan.planned.push({ id: c.id, points: cost });
    }
  }
  plan.unused = Math.max(0, remaining);
  if (!plan.planned.length && !plan.held.length && !completion.length) plan.stop = 'nothing-to-apply';
  return plan;
}

// provider: read(id) → {status,labels,assignees,inSprint}; link/setStatus/assign/unlabel/comment(id,arg)
// → {ok:true} | {ok:false, uncertain?:true}; comments(id) → [{body}]; cards(id) → the item's open planning
// question cards [{request_id, question}] (bindings.card_ledger); fileCard(id, question) → {ok:true, request_id}
// on the nearest owner's question card | {ok:false, uncertain?:true}.
// A held issue gets question cards only: no label write or request, and a comment only under
// expected.questionsComment === 'render' (default 'none'), rendering exactly the filed request_ids.
function applyPlan(plan, provider, expected) {
  const report = { applied: [], failed: null, notAttempted: [], skippedAtApply: [], held: [] };
  if (!plan || plan.confirmed !== true) return { status: 'not-confirmed', ...report, notAttempted: allSteps(plan) };
  if (plan.stop) return { status: plan.stop, ...report };
  const queue = [];
  for (const c of plan.completion) queue.push({ id: c.id, kind: 'complete' });
  for (const p of plan.planned) queue.push({ id: p.id, kind: 'plan' });
  for (const h of plan.held) queue.push({ id: h.id, kind: 'hold', questions: h.questions });
  const run = (n, task, steps) => {
    for (let k = 0; k < steps.length; k++) {
      const [op, arg] = steps[k], result = provider[op](task.id, arg) || { ok: false };
      if (!result.ok || (op === 'fileCard' && !result.request_id)) {
        report.failed = { id: task.id, op, uncertain: Boolean(result.uncertain) };
        report.notAttempted.push(...steps.slice(k + 1).map(([o]) => ({ id: task.id, op: o })));
        for (const rest of queue.slice(n + 1)) report.notAttempted.push({ id: rest.id, op: rest.kind });
        return false;
      }
      report.applied.push({ id: task.id, op });
      if (op === 'fileCard') task.cards.push(result.request_id);
    }
    return true;
  };
  for (let n = 0; n < queue.length; n++) {
    const task = queue[n], item = provider.read(task.id);
    if (has(item.labels, expected.gateLabel)) { report.skippedAtApply.push({ id: task.id, reason: 'gained needs-attention' }); continue; }
    if (task.kind === 'hold') {
      // One card per unanswered question; a question that already has an open card is not filed again.
      const open = (provider.cards && provider.cards(task.id)) || [];
      task.cards = [];
      const toFile = [];
      for (const q of task.questions) {
        const card = open.find(c => c.question === q.text);
        if (card) task.cards.push(card.request_id); else toFile.push(['fileCard', q]);
      }
      if (!run(n, task, toFile)) return { status: 'stopped', ...report };
      if (expected.questionsComment === 'render' && task.cards.length) {
        const body = questionsComment(task.cards);
        const posted = (provider.comments(task.id) || []).some(c => c.body === body);
        if (!posted && !run(n, task, [['comment', body]])) return { status: 'stopped', ...report };
      }
      report.held.push({ id: task.id, outcome: 'QUESTION_SENT', question_cards: [...task.cards], checkpoint: { waiting_on_cards: [...task.cards], resumed: false } });
      continue;
    }
    if (task.kind === 'plan' && item.inSprint && !has(item.labels, expected.readyLabel)) {
      report.skippedAtApply.push({ id: task.id, reason: 'already in a sprint' }); continue;
    } else if (task.kind === 'plan' && !item.inSprint && !has(item.labels, expected.readyLabel)) {
      report.skippedAtApply.push({ id: task.id, reason: 'no longer ready for planning' }); continue;
    } else if (task.kind === 'complete' && !item.inSprint) {
      report.skippedAtApply.push({ id: task.id, reason: 'removed from the sprint' }); continue;
    }
    const writes = item.inSprint ? missingWrites(item, expected) : ['link', ...missingWrites(item, expected)];
    const steps = writes.map(w => w === 'link' ? ['link', expected.sprint] : w === 'status' ? ['setStatus', expected.inSprintStatus] : w === 'assign' ? ['assign', expected.assignee] : ['unlabel', expected.readyLabel]);
    if (!run(n, task, steps)) return { status: 'stopped', ...report };
  }
  return { status: report.applied.length || report.skippedAtApply.length || report.held.length ? 'applied' : 'nothing-to-apply', ...report };
}

function allSteps(plan) {
  if (!plan) return [];
  return [...(plan.completion || []).map(c => ({ id: c.id, op: 'complete' })), ...(plan.planned || []).map(p => ({ id: p.id, op: 'plan' })), ...(plan.held || []).map(h => ({ id: h.id, op: 'hold' }))];
}

// Under questions_comment: render only: a rendering of the filed cards, never the question source.
function questionsComment(requestIds) {
  if (!Array.isArray(requestIds) || !requestIds.length) throw new Error('a questions comment needs filed cards');
  return ['**Not planned yet — question cards**', ...requestIds.map(id => `- ${id}`)].join('\n');
}

// A held issue resumes once: when every waited card has an answer, or past answer_by when every
// unanswered card has a stub; with no stub it stays held and is reported. A later replacing answer
// is applied through how_to_undo without a second resume. cards: {request_id: {answer, answer_by, stub_if_unanswered}}.
function resumeHeld(checkpoint, cards = {}, now = Date.now()) {
  if (checkpoint.resumed) return { resume: false, reason: 'already-resumed' };
  const pending = (checkpoint.waiting_on_cards || []).map(id => cards[id] || {}).filter(c => !c.answer);
  if (!pending.length) return { resume: true, basis: 'answered' };
  if (!pending.every(c => c.answer_by && Date.parse(c.answer_by) <= now)) return { resume: false, reason: 'waiting' };
  return pending.every(c => c.stub_if_unanswered) ? { resume: true, basis: 'stub' } : { resume: false, reason: 'unanswered-no-stub', report: true };
}

module.exports = { missingWrites, buildPlan, applyPlan, questionsComment, resumeHeld };
