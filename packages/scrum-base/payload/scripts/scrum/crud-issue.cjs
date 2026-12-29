'use strict';
// crud-issue: the deterministic part of one issue write. It validates a filled ticket
// against the type table (schemas/issue-types.json) and the deployment's target binding,
// returns the ordered write plan Instance CRUD executes through crud-instance and
// crud-item-field, and checks the read-back. It performs no writes and holds no provider
// identity: option IDs, fields, auto-add and labels come from the binding.
//
//   node crud-issue.cjs plan   <ticket.json> <binding.json>
//   node crud-issue.cjs verify <plan.json> <readback.json>
//   node crud-issue.cjs read-type <type> [binding.json]
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const {validateTransition} = require('./board-states.cjs');

const TABLE = JSON.parse(fs.readFileSync(path.join(__dirname, '../../schemas/issue-types.json'), 'utf8'));
const OPERATIONS = ['create', 'update', 'read'];
const ATTENTION = {'🔴': 'red', '🟡': 'yellow', '🟢': 'green'};
const text = v => typeof v === 'string' && v.trim().length > 0;
const sha256 = s => 'sha256:' + crypto.createHash('sha256').update(s, 'utf8').digest('hex');
const normalize = s => String(s).replace(/\r\n/g, '\n').replace(/\n$/, '');
const escape = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// The type row: the package table first, then a row the deployment's binding declares.
function typeRow(type, binding = {}) {
  return TABLE.types[type] || binding.issueTypes?.[type]?.row || null;
}

function hasHeading(body, name) {
  const re = new RegExp(String.raw`^(?:#{1,6}\s+|\*\*)${escape(name)}\b`, 'im');
  return re.test(body);
}

function missingHeadings(body, row) {
  return (row.requiredHeadings || []).filter(h => !hasHeading(body, h));
}

// Every problem the ticket has before any write, as {field, reason}; empty means valid.
function validate(ticket, binding = {}) {
  const gaps = [], gap = (field, reason) => gaps.push({field, reason});
  if (!ticket || typeof ticket !== 'object') return [{field: 'ticket', reason: 'missing'}];
  const {operation, type} = ticket;
  if (!OPERATIONS.includes(operation)) gap('operation', `must be one of ${OPERATIONS.join(', ')}`);
  const row = text(type) ? typeRow(type, binding) : null;
  if (!row) gap('type', text(type) ? `unknown type ${type}: not in the type table or the binding` : 'missing');
  if (operation === 'read') { if (!text(ticket.issue)) gap('issue', 'read needs the issue'); return gaps; }
  if (operation === 'update' && !text(ticket.issue)) gap('issue', 'update needs the issue');
  if (operation === 'update' && !text(ticket.expectedRevision)) gap('expectedRevision', 'update needs the expected revision');
  if (!text(ticket.title)) gap('title', 'missing');
  if (!text(ticket.body)) gap('body', 'missing');
  else {
    if (ticket.digest !== sha256(normalize(ticket.body))) gap('digest', 'does not match the accepted body');
    if (row) for (const h of missingHeadings(ticket.body, row)) gap('body', `missing required heading: ${h}`);
    if (operation === 'create') {
      if (!text(ticket.dedupeKey)) gap('dedupeKey', 'create needs a dedupe key');
      else if (!ticket.body.includes(`<!-- cadence-dedupe:${ticket.dedupeKey} -->`)) gap('body', 'missing the dedupe marker for dedupeKey');
    }
  }
  if (!text(ticket.system)) gap('system', 'missing System value');
  if (row) {
    const mode = row.parent?.mode || 'optional', parent = ticket.parent ?? null;
    if (mode === 'none' && parent) gap('parent', `${type} takes no native parent`);
    if (mode === 'required' && !parent) gap('parent', `${type} needs a parent`);
    if (parent && (row.parent?.types || []).length && !row.parent.types.includes(parent.type)) gap('parent', `parent type ${parent.type} is not allowed for ${type}`);
  }
  for (const label of ticket.labels || []) if (Array.isArray(binding.labels) && !binding.labels.includes(label)) gap('labels', `label ${label} does not exist in the target; labels are never created`);
  if (ticket.attention !== undefined && !ATTENTION[ticket.attention]) gap('attention', 'must be 🔴, 🟡 or 🟢');
  if (ticket.flow || ticket.status) {
    // A board-state write is checked against the one state model before any write.
    if (!text(ticket.flow) || !text(ticket.status)) gap('status', 'Flow and Status are written together');
    else {
      const t = ticket.transition || {};
      const verdict = validateTransition({role: t.role, capability: t.capability ?? (operation === 'create' ? 'crud-issue' : undefined), type,
        from: operation === 'create' ? null : t.from, to: {flow: ticket.flow, status: ticket.status}, attention: ticket.attention});
      if (!verdict.allow) gap('status', verdict.reason);
    }
  }
  if (row && !binding.issueTypes?.[type]?.option) gap('binding', `no Issue Type option for ${type} in the target binding`);
  const retries = ticket.bounds?.retries;
  if (!Number.isInteger(retries) || retries < 0 || retries > 3) gap('bounds.retries', 'must be an integer 0-3');
  return gaps;
}

// The ordered steps for Instance CRUD, or {status:'gap'} with every gap.
function plan(ticket, binding = {}) {
  const gaps = validate(ticket, binding);
  if (gaps.length) return {status: 'gap', gaps};
  if (ticket.operation === 'read') return {status: 'ready', operation: 'read', steps: [{op: 'item.read', issue: ticket.issue}]};
  const fields = binding.fields || {};
  const steps = [];
  if (ticket.operation === 'create') {
    steps.push({op: 'dedupe.check', marker: `<!-- cadence-dedupe:${ticket.dedupeKey} -->`, title: ticket.title, parent: ticket.parent?.issue || null});
    steps.push({op: 'item.create', title: ticket.title, body: ticket.body, labels: ticket.labels || [], assignee: ticket.assignee || null});
  } else {
    steps.push({op: 'revision.check', issue: ticket.issue, expectedRevision: ticket.expectedRevision});
    steps.push({op: 'item.update', issue: ticket.issue, title: ticket.title, body: ticket.body, labels: ticket.labels || [], assignee: ticket.assignee || null});
  }
  if (ticket.parent) steps.push({op: 'item.link', parent: ticket.parent.issue});
  if (binding.board?.autoAdd) steps.push({op: 'board.await-item'});
  steps.push({op: 'field.set', field: fields.issueType || 'issueType', value: binding.issueTypes[ticket.type].option});
  steps.push({op: 'field.set', field: fields.system || 'system', value: ticket.system});
  if (ticket.flow) steps.push({op: 'field.set', field: fields.flow || 'flow', value: ticket.flow});
  if (ticket.status) steps.push({op: 'field.set', field: fields.status || 'status', value: ticket.status});
  if (ticket.attention) steps.push({op: 'field.set', field: fields.attention || 'attention', value: binding.attention?.[ATTENTION[ticket.attention]] ?? ticket.attention});
  steps.push({op: 'item.read-back'});
  const expected = {body: normalize(ticket.body), title: ticket.title, parent: ticket.parent?.issue || null, labels: [...(ticket.labels || [])].sort(), assignee: ticket.assignee || null, fields: Object.fromEntries(steps.filter(s => s.op === 'field.set').map(s => [s.field, s.value]))};
  return {status: 'ready', operation: ticket.operation, type: ticket.type, steps, expected, automationFields: binding.board?.automationFields || []};
}

// Compare the read-back with the plan. One differing automation field is reset, not a failure.
function verify(planned, readback) {
  if (planned.status !== 'ready') throw Error('verify needs a ready plan');
  if (planned.operation === 'read') return {status: 'read', item: readback};
  const diffs = [], e = planned.expected;
  if (normalize(readback.body ?? '') !== e.body) diffs.push('body');
  if ((readback.title ?? null) !== e.title) diffs.push('title');
  if ((readback.parent ?? null) !== e.parent) diffs.push('parent');
  if (JSON.stringify([...(readback.labels || [])].sort()) !== JSON.stringify(e.labels)) diffs.push('labels');
  if ((readback.assignee ?? null) !== e.assignee) diffs.push('assignee');
  const fieldDiffs = Object.entries(e.fields).filter(([f, v]) => (readback.fields || {})[f] !== v).map(([f]) => f);
  if (!diffs.length && fieldDiffs.length === 1 && planned.automationFields.includes(fieldDiffs[0])) {
    const field = fieldDiffs[0];
    return {status: planned.operation === 'create' ? 'created' : 'updated', reset: {op: 'field.set', field, value: e.fields[field], observed: readback.fields?.[field] ?? null}};
  }
  diffs.push(...fieldDiffs.map(f => 'field:' + f));
  if (diffs.length) return {status: 'partial', mismatched: diffs};
  return {status: planned.operation === 'create' ? 'created' : 'updated'};
}

// The type row with its headings and exemplar: the read-type operation.
function readType(type, binding = {}) {
  const row = typeRow(type, binding);
  return row ? {status: 'found', type, row, source: TABLE.types[type] ? TABLE.source : 'binding'} : {status: 'not_found', type};
}

module.exports = {TABLE, typeRow, hasHeading, missingHeadings, validate, plan, verify, readType, sha256, normalize};

if (require.main === module) {
  const [cmd, a, b] = process.argv.slice(2), read = f => JSON.parse(fs.readFileSync(f, 'utf8'));
  const out = cmd === 'plan' ? plan(read(a), b ? read(b) : {}) : cmd === 'verify' ? verify(read(a), read(b)) : cmd === 'read-type' ? readType(a, b ? read(b) : {}) : null;
  if (!out) { console.error('usage: crud-issue.cjs plan <ticket> <binding> | verify <plan> <readback> | read-type <type> [binding]'); process.exit(2); }
  console.log(JSON.stringify(out, null, 2));
  process.exit(out.status === 'gap' ? 1 : 0);
}
