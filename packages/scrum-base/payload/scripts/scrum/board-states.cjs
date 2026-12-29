'use strict';
// The board-state model (schemas/board-states.json): transition validation and the two generated docs.
//
//   node board-states.cjs check '<json {role, capability, type, from, to, attention}>'
//   node board-states.cjs render [--write]   (docs/scrum/process/status-workflow.md, agent-status-permissions.md)
const fs = require('node:fs'), path = require('node:path');
const root = path.resolve(__dirname, '../..');
const MODEL = JSON.parse(fs.readFileSync(path.join(root, 'schemas/board-states.json'), 'utf8'));
const DOCS = {workflow: 'docs/scrum/process/status-workflow.md', permissions: 'docs/scrum/process/agent-status-permissions.md'};
const label = s => s ? `${s.flow} / ${s.status}` : 'none';

function isState(s) { return !!s && !!MODEL.flows[s.flow] && MODEL.flows[s.flow].statuses.includes(s.status); }

// allow/deny with the reason; nothing is written.
function validateTransition({role, capability, type, from = null, to, attention} = {}) {
  const deny = reason => ({allow: false, reason});
  if (!isState(to)) return deny(`unknown target state ${label(to)}`);
  if (from && !isState(from)) return deny(`unknown current state ${label(from)}`);
  if (from && (attention === '🔴' || attention === 'red')) return deny('attention 🔴: the item waits for a human and is not advanced');
  const flow = MODEL.flows[to.flow];
  if (type && !flow.types.includes(type)) return deny(`${type} does not enter the ${to.flow} flow`);
  if (!from) {
    if (to.status !== 'Ready') return deny('a created item enters at a Ready status');
    if (!MODEL.entry.capabilities.includes(capability)) return deny(`${capability} does not create items with an entry state`);
    return {allow: true, reason: `entry at ${label(to)}`};
  }
  if (from.flow === to.flow && from.status === to.status) return {allow: true, reason: 'no change'};
  if (from.flow !== to.flow) return deny(`a move from ${from.flow} to ${to.flow} belongs to the profile's routing Flow`);
  const rule = MODEL.transitions.find(t => t.flow === to.flow && t.from === from.status && t.to === to.status && (!t.types || !type || t.types.includes(type)));
  if (!rule) {
    const composing = MODEL.composing.find(c => c.flow === to.flow && c.from === from.status && c.to === to.status);
    return deny(composing ? composing.note : `no ${label(from)} → ${label(to)} transition`);
  }
  if (rule.role !== role) return deny(`${label(from)} → ${label(to)} is set by ${rule.role}, not ${role}`);
  if (!rule.capabilities.includes(capability)) return deny(`${capability} does not set ${label(from)} → ${label(to)} (${rule.capabilities.join(', ')})`);
  return {allow: true, reason: rule.note};
}

const GENERATED = '<!-- Generated from schemas/board-states.json by scripts/scrum/board-states.cjs render; do not edit by hand. -->';

function renderWorkflow() {
  const lines = [GENERATED, '', '# Status workflow', '', MODEL.description, '',
    'A transition is checked with `validateTransition` in [board-states.cjs](../../../scripts/scrum/board-states.cjs) before any write; a denied transition writes nothing.', '',
    '## Flows and statuses', '', '| Flow | Statuses | Work item types | Core Flow |', '| --- | --- | --- | --- |'];
  for (const [name, f] of Object.entries(MODEL.flows)) lines.push(`| ${name} | ${f.statuses.join(', ')} | ${f.types.join(', ')} | \`${f.flow}\` |`);
  lines.push('', '## Entry', '', MODEL.entry.rule, '', '## Transitions inside a Flow', '', '| Flow | From | To | Set by | Capabilities | When |', '| --- | --- | --- | --- | --- | --- |');
  for (const t of MODEL.transitions) lines.push(`| ${t.flow} | ${t.from} | ${t.to}${t.types ? ' (' + t.types.join(', ') + ')' : ''} | ${t.role} | ${t.capabilities.map(c => '`' + c + '`').join(', ')} | ${t.note} |`);
  lines.push('', '## Owned by the composing process', '');
  for (const c of MODEL.composing) lines.push(`- ${c.flow ? c.flow + ' ' : ''}${c.from} → ${c.to}: ${c.note}`);
  lines.push('', '## Attention', '', MODEL.attention, '');
  return lines.join('\n');
}

function renderPermissions() {
  const roles = [...new Set(MODEL.transitions.map(t => t.role))].sort();
  const lines = [GENERATED, '', '# Agent status permissions', '',
    'Each role may set only the transitions listed for it, and only through the named capabilities. Everything else is denied by `validateTransition` ([board-states.cjs](../../../scripts/scrum/board-states.cjs)); the source is [board-states.json](../../../schemas/board-states.json). Human holds and the attention gate stop every transition.', ''];
  for (const role of roles) {
    lines.push(`## ${role}`, '', '| Flow | From → To | Capabilities |', '| --- | --- | --- |');
    for (const t of MODEL.transitions.filter(t => t.role === role)) lines.push(`| ${t.flow} | ${t.from} → ${t.to}${t.types ? ' (' + t.types.join(', ') + ')' : ''} | ${t.capabilities.map(c => '`' + c + '`').join(', ')} |`);
    lines.push('');
  }
  lines.push('## Entry on create', '', `${MODEL.entry.rule} Capabilities: ${MODEL.entry.capabilities.map(c => '`' + c + '`').join(', ')}.`, '',
    '## Not set by any scrum-base role', '');
  for (const c of MODEL.composing) lines.push(`- ${c.flow ? c.flow + ' ' : ''}${c.from} → ${c.to}: ${c.note}`);
  lines.push('');
  return lines.join('\n');
}

module.exports = {MODEL, DOCS, isState, validateTransition, renderWorkflow, renderPermissions};

if (require.main === module) {
  const [cmd, arg] = process.argv.slice(2);
  if (cmd === 'check') { const r = validateTransition(JSON.parse(arg)); console.log(JSON.stringify(r)); process.exit(r.allow ? 0 : 1); }
  if (cmd === 'render') {
    const out = {[DOCS.workflow]: renderWorkflow(), [DOCS.permissions]: renderPermissions()};
    for (const [f, text] of Object.entries(out)) { if (arg === '--write') fs.writeFileSync(path.join(root, f), text); else process.stdout.write(text + '\n'); }
    process.exit(0);
  }
  console.error('usage: board-states.cjs check <json> | render [--write]'); process.exit(2);
}
