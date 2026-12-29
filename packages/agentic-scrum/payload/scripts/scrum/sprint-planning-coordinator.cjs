'use strict';
// Sprint Planning Coordinator: the card checks and hand-offs around Sprint planning commit
// (plan-sprint-scrum) and its fit check, Sprint backlog plan (delivery-po-sprint-backlog-plan).
// The caller forms the ordered candidate set; the coordinator never reads a backlog view, never
// reorders or extends the set and never writes. Every write is a publication request to Publisher
// carrying the operator's yes. Selection and apply rules stay in sprint-planning-contract.cjs.

const { buildPlan } = require('./sprint-planning-contract.cjs');

const RECEIVER = 'sprint-planning-coordinator';
const COMMIT_SKILL = 'plan-sprint-scrum';
const FIT_CHECK_SKILL = 'delivery-po-sprint-backlog-plan';

// Sprint planning commit · Ticket contracts.
const COMMIT_CARD = {
  semantic: ['sprint-planning-commit.input.v1', 'sprint-planning-commit.output.v1'],
  required: ['candidate_set', 'process_profile', 'planning_window', 'velocity_source', 'confirmation_route', 'provenance', 'return_destination', 'bounds'],
  optional: ['checkpoint_ref', 'existing_commitments'],
  output: ['planned', 'held', 'skipped', 'stopped_at', 'velocity', 'confirmation', 'receipts', 'checkpoint_ref'],
  // Caller-owned presets; each caller fills its own and becomes the initiator.
  presets: {
    'plan-sprint.flow.182.entry.v1': { initiator: 'Flow', caller: 'plan-sprint-scrum' },
    'sm-plan-sprint-request-v1': { initiator: 'Assistant', caller: 'scrum-master-assistant' },
    'po-plan-sprint-direct-v1': { initiator: 'Assistant', caller: 'product-owner' },
  },
};

// Sprint backlog plan · Ticket contracts (the fit check).
const FIT_CHECK_CARD = {
  semantic: ['sprint-backlog-plan.input.v1', 'sprint-backlog-plan.output.v1'],
  required: ['candidates', 'capacity', 'next_sprint_items', 'process_profile', 'return_destination', 'provenance', 'bounds'],
  optional: ['dependency_projection'],
  output: ['planned', 'held', 'skipped', 'unused_points', 'first_not_fitting', 'gaps', 'invalid'],
  presets: {
    // Published by Sprint Planning Coordinator; filled while it executes Sprint planning commit.
    'plan-sprint-selection-v1': { initiator: 'Assistant', caller: RECEIVER, aliases: ['po-plan-sprint-fit-check-v1'] },
    // Proposed by the fit-check card; not declared by the coordinator, so it is not accepted.
    'sprint-plan-direct-v1': { initiator: 'Assistant', caller: RECEIVER, proposed: true },
  },
};

const SKIP_CODES = ['under_review', 'type_not_plannable', 'unestimated_story', 'after_stop'];
const VELOCITY_KINDS = ['configured', 'median-last-n', 'operator-override'];
const present = value => !(value === undefined || value === null || value === '');
const isObject = value => !!value && typeof value === 'object' && !Array.isArray(value);

function presetOf(table, ref) {
  for (const [id, preset] of Object.entries(table)) if (id === ref || (preset.aliases || []).includes(ref)) return { id, ...preset };
  return null;
}

// Fields every request carries (Request and Callback standards) and that this card checks.
function envelopeGaps(card, required) {
  const missing = required.filter(field => !present(card[field]));
  const provenance = card.provenance;
  if (present(provenance) && !(isObject(provenance) && ['Flow', 'Assistant'].includes(provenance.kind) && present(provenance.ref))) missing.push('provenance.kind|ref');
  const ret = card.return_destination;
  if (present(ret) && !(isObject(ret) && present(ret.caller))) missing.push('return_destination.caller');
  const bounds = card.bounds;
  if (present(bounds) && !(isObject(bounds) && Number.isFinite(bounds.budget) && bounds.budget > 0 && Number.isInteger(bounds.attempts) && bounds.attempts > 0 && present(bounds.fallback_owner))) missing.push('bounds.budget|attempts|fallback_owner');
  return missing;
}

// Input integrity, the only validation of a candidate: it exists, is readable and open, appears once,
// has assessable content and is not claimed by another run. Invalid items come back untouched.
function candidateIntegrity(candidates, { claimed = [], needType = false } = {}) {
  const seen = new Set(), valid = [], invalid = [];
  for (const c of candidates) {
    const id = c && c.id;
    const reason = !present(id) || c.missing ? 'missing'
      : c.unreadable ? 'unreadable'
      : seen.has(id) ? 'duplicate'
      : c.state && c.state !== 'open' ? 'closed'
      : claimed.includes(id) ? 'claimed'
      : needType && !present(c.type) ? 'no_type'
      : null;
    if (present(id)) seen.add(id);
    if (reason) invalid.push({ id: id ?? null, reason: `invalid_input:${reason}` });
    else valid.push(c);
  }
  return { valid, invalid };
}

// Sprint planning commit card. An incomplete card is returned unexecuted with the reason.
function validateCommitCard(card, { claimed = [] } = {}) {
  if (!isObject(card)) return { ok: false, executed: false, reason: 'card-missing', missing: COMMIT_CARD.required };
  const missing = envelopeGaps(card, COMMIT_CARD.required);
  if (present(card.candidate_set) && !Array.isArray(card.candidate_set)) missing.push('candidate_set[]');
  const velocity = card.velocity_source;
  if (present(velocity) && !(isObject(velocity) && VELOCITY_KINDS.includes(velocity.kind))) missing.push('velocity_source.kind');
  if (present(card.confirmation_route) && !(isObject(card.confirmation_route) && card.confirmation_route.via === 'gardener')) missing.push('confirmation_route.via=gardener');
  const preset = present(card.preset) ? presetOf(COMMIT_CARD.presets, card.preset) : null;
  if (present(card.preset) && !preset) missing.push('preset');
  if (preset && isObject(card.provenance) && card.provenance.kind !== preset.initiator) missing.push('provenance.kind≠preset');
  if (present(card.receiver) && card.receiver !== RECEIVER) missing.push('receiver');
  if (missing.length) return { ok: false, executed: false, reason: 'incomplete-card', missing };
  const limit = card.limit ?? card.bounds.candidate_limit;
  if (Number.isInteger(limit) && card.candidate_set.length > limit) return { ok: false, executed: false, reason: 'over-caller-limit', missing: [] };
  const { valid, invalid } = candidateIntegrity(card.candidate_set, { claimed });
  return { ok: true, preset: preset && preset.id, candidates: valid, invalid };
}

// Fit-check card. The receiver accepts only presets the coordinator declares.
function validateFitCheckCard(card, { claimed = [] } = {}) {
  if (!isObject(card)) return { ok: false, executed: false, reason: 'card-missing', missing: FIT_CHECK_CARD.required };
  const missing = envelopeGaps(card, FIT_CHECK_CARD.required);
  if (present(card.candidates) && !Array.isArray(card.candidates)) missing.push('candidates[]');
  if (present(card.next_sprint_items) && !Array.isArray(card.next_sprint_items)) missing.push('next_sprint_items[]');
  const capacity = card.capacity;
  if (present(capacity) && !(isObject(capacity) && Number.isFinite(capacity.points) && present(capacity.basis))) missing.push('capacity.points|basis');
  const preset = present(card.preset) ? presetOf(FIT_CHECK_CARD.presets, card.preset) : null;
  if (present(card.preset) && (!preset || preset.proposed)) missing.push(preset ? 'preset (proposed, not declared)' : 'preset');
  if (missing.length) return { ok: false, executed: false, reason: 'incomplete-card', missing };
  const { valid, invalid } = candidateIntegrity(card.candidates, { claimed, needType: true });
  return { ok: true, preset: preset && preset.id, candidates: valid, invalid };
}

// The coordinator fills its own fit-check card from the validated commit card: the delivered
// candidates in the delivered order, the remaining capacity with its basis and the next sprint's items.
function fitCheckCard(commit, { requestId, capacity, nextSprintItems, bounds = commit.bounds }) {
  if (!isObject(capacity) || !Number.isFinite(capacity.points)) throw new Error('capacity is computed before the fit check');
  return {
    request_id: requestId,
    upstream_request_id: commit.request_id ?? null,
    preset: 'plan-sprint-selection-v1',
    target_skill: FIT_CHECK_SKILL,
    receiver: RECEIVER,
    candidates: commit.candidate_set.map(c => ({ ...c })),
    capacity: { points: capacity.points, basis: capacity.basis },
    next_sprint_items: Array.isArray(nextSprintItems) ? nextSprintItems : [],
    process_profile: commit.process_profile,
    provenance: { kind: 'Assistant', ref: RECEIVER, upstream: commit.provenance },
    return_destination: { caller: RECEIVER, checkpoint: 'sprint-planning-commit' },
    bounds,
  };
}

const CODE = { 'needs-attention': 'under_review', 'no Story Points': 'unestimated_story' };
function skipCode(reason) {
  if (CODE[reason]) return CODE[reason];
  if (/ is not plannable$/.test(reason)) return 'type_not_plannable';
  const m = /^prerequisite (.+) not ready$/.exec(reason);
  if (m) return `blocked_by:${m[1]}`;
  return reason;
}

// Sprint backlog plan over one valid fit-check card: a proposal, never a write.
function fitCheck(card, { expected, claimed = [] } = {}) {
  const checked = validateFitCheckCard(card, { claimed });
  if (!checked.ok) return { outcome: 'returned', ...checked };
  const plan = buildPlan({ velocity: card.capacity.points, sprintItems: [], candidates: checked.candidates, expected });
  const ids = checked.candidates.map(c => c.id);
  const stop = plan.stoppedAt ? ids.indexOf(plan.stoppedAt) : -1;
  const afterStop = stop >= 0 ? ids.slice(stop + 1).map(id => ({ id, reason: 'after_stop' })) : [];
  let running = 0;
  return {
    outcome: 'accepted',
    planned: plan.planned.map(p => ({ id: p.id, type: checked.candidates.find(c => c.id === p.id).type, points: p.points, running_total: (running += p.points) })),
    held: plan.held.map(h => ({ id: h.id, questions: h.questions, question_cards: [] })),
    skipped: [...plan.skipped.map(s => ({ id: s.id, reason: skipCode(s.reason) })), ...afterStop],
    unused_points: plan.unused,
    first_not_fitting: plan.stoppedAt,
    gaps: checked.candidates.filter(c => c.dependenciesUnreadable).map(c => ({ id: c.id, gap: 'unreadable dependencies' })),
    invalid: checked.invalid,
    writes: [],
  };
}

// One confirmation before any write: the Product Owner's product decision on the plan and the
// operator's explicit yes through the Gardener, recorded together on the same checkpoint. A change
// by the Product Owner or edits by the operator update the plan and it is shown again.
function confirmPlan(plan, { productDecision, operator } = {}) {
  const at = operator && operator.at;
  if (!productDecision || !['accept', 'change'].includes(productDecision.decision)) return { status: 'awaiting-product-decision', confirmed: false };
  if (productDecision.decision === 'change') return { status: 'reshow', confirmed: false, changes: productDecision.changes || [] };
  if (!operator || !['yes', 'no', 'edits'].includes(operator.answer)) return { status: 'awaiting-operator', confirmed: false };
  if (operator.via !== 'gardener') return { status: 'awaiting-operator', confirmed: false, reason: 'confirmation is routed through the Gardener' };
  if (operator.answer === 'no') return { status: 'declined', confirmed: false, writes: [], confirmation: { answer: 'no', at } };
  if (operator.answer === 'edits') return { status: 'reshow', confirmed: false, changes: operator.changes || [] };
  return { status: 'confirmed', plan: { ...plan, confirmed: true }, confirmation: { answer: 'yes', at, product_decision: 'accept' } };
}

// Every write is one publication request to Publisher with the operator's yes as its authority.
const OPERATION = { link: 'item.link_milestone', setStatus: 'item.set_status', assign: 'item.assign', unlabel: 'item.tag', comment: 'comment.create', fileCard: 'card.file', ensureMilestone: 'taxonomy.ensure_milestones' };
function publicationRequest({ id, op, arg }, confirmation) {
  if (!confirmation || confirmation.answer !== 'yes') throw new Error('a publication request carries the operator\'s yes');
  if (!OPERATION[op]) throw new Error(`no Publisher operation for ${op}`);
  return { to: 'publisher', operation: OPERATION[op], item: id, value: arg ?? null, authority: { kind: 'operator-yes', at: confirmation.at ?? null }, composed_by: RECEIVER };
}

// A provider that turns each planned write into a Publisher request and reads back the receipt.
// reader: read(id), cards(id), comments(id) (bound read actions). publisher.request(req) →
// {ok, receipt?, uncertain?, gap?}; a gap is blocked and starts Publisher's learning flow.
function publisherProvider(publisher, confirmation, reader) {
  const receipts = [], gaps = [];
  const send = (op, id, arg) => {
    const result = publisher.request(publicationRequest({ id, op, arg }, confirmation)) || { ok: false };
    if (result.gap) { gaps.push({ id, op, gap: result.gap, learn_request: 'gardener' }); return { ok: false, blocked: true }; }
    if (result.ok) receipts.push({ id, operation: OPERATION[op], receipt: result.receipt ?? null });
    return { ...result };
  };
  return {
    receipts, gaps,
    read: id => reader.read(id),
    cards: id => (reader.cards ? reader.cards(id) : []),
    comments: id => (reader.comments ? reader.comments(id) : []),
    link: (id, v) => send('link', id, v),
    setStatus: (id, v) => send('setStatus', id, v),
    assign: (id, v) => send('assign', id, v),
    unlabel: (id, v) => send('unlabel', id, v),
    comment: (id, v) => send('comment', id, v),
    fileCard: (id, q) => send('fileCard', id, q),
  };
}

// The commit card's output ticket, from the plan, the confirmation and the apply report.
function commitOutput({ plan, velocity, confirmation, report, receipts = [], gaps = [], invalid = [], fit }) {
  const held = new Map((report && report.held || []).map(h => [h.id, h]));
  return {
    outcome: gaps.length ? 'blocked' : !confirmation || confirmation.answer !== 'yes' ? 'declined' : report && report.status === 'stopped' ? 'failed' : 'accepted',
    planned: (fit ? fit.planned : plan.planned).map(p => ({ ...p })),
    held: plan.held.map(h => ({ id: h.id, outcome: held.has(h.id) ? 'QUESTION_SENT' : 'pending', question_cards: held.has(h.id) ? held.get(h.id).question_cards : [] })),
    skipped: [...(fit ? fit.skipped : plan.skipped), ...invalid, ...((report && report.skippedAtApply) || [])],
    stopped_at: plan.stoppedAt ? { id: plan.stoppedAt, remaining_points: plan.unused } : null,
    velocity,
    confirmation: confirmation || null,
    receipts,
    gaps,
    checkpoint_ref: report && (report.failed || report.held.length) ? { failed: report.failed, not_attempted: report.notAttempted, waiting: report.held.map(h => h.checkpoint) } : null,
  };
}

module.exports = {
  RECEIVER, COMMIT_SKILL, FIT_CHECK_SKILL, COMMIT_CARD, FIT_CHECK_CARD, SKIP_CODES, OPERATION,
  validateCommitCard, validateFitCheckCard, fitCheckCard, fitCheck, confirmPlan, publicationRequest, publisherProvider, commitOutput,
};
