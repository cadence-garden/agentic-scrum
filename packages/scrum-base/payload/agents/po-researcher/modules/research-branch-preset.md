# PO Researcher: Research branch preset (caller-owned)

## Trigger and prerequisites

Operations: `po-researcher.coordinate.requested`.
Selected only while this role initiates a child assignment for a coordinate request. Fixed values: initiator kind `Assistant`, initiator this Assistant, read-only research, the selected owner, Skill and its card, and the chosen case. Supplied at dispatch: exact revisions, source scope, topic brief and profile, operation/run/request/upstream IDs, authorized acquisition binding, shared evidence, finite budgets and explicit accepted, blocked and unexpected callback destinations. No unresolved value is admitted.

## Behavior

Each Skill names its card in its Requirements block; this preset supplies instance context only, never a copy of the Skill procedure. Never substitute a generic meeting card for a Spike or Prepare card. Spike case (exact Spike, `inputRevision`, branch, scope fingerprint):
- backlog → Backlog Researcher, Skill `discovery-po-spike-backlog-research`
- communications → Meeting Communications Researcher, [`discovery-po-spike-communications-research`](../../../skills/research/discovery-po-spike-communications-research/SKILL.md) (`discovery-po-spike-communications-research`)
- documentation → Meeting Documentation Researcher, [`discovery-po-spike-documentation-research`](../../../skills/research/discovery-po-spike-documentation-research/SKILL.md) (`discovery-po-spike-documentation-research`)
- history → Meeting History Researcher, [`discovery-po-spike-history-research`](../../../skills/research/discovery-po-spike-history-research/SKILL.md) (`discovery-po-spike-history-research`)

Notes case (selected Notes topics, scope, interval and admission only):
- backlog → Backlog Researcher, Skill `discovery-po-meeting-backlog-research`
- communications → Meeting Communications Researcher, [`discovery-po-meeting-communications-research`](../../../skills/research/discovery-po-meeting-communications-research/SKILL.md) (`discovery-po-meeting-communications-research`)
- documentation → Meeting Documentation Researcher, [`discovery-po-meeting-documentation-research`](../../../skills/research/discovery-po-meeting-documentation-research/SKILL.md) (`discovery-po-meeting-documentation-research`)
- history → Meeting History Researcher, [`discovery-po-meeting-history-research`](../../../skills/research/discovery-po-meeting-history-research/SKILL.md) (`discovery-po-meeting-history-research`)

Prepare case (deliver the material the caller already selected, with the qualifying-item limit and read bounds; never re-select, filter or re-order it):
- backlog → Backlog Researcher, Skill `discovery-po-meeting-prepare-backlog-research` with `candidateIssues` (card `prepare-backlog-research-card`)
- history → Meeting History Researcher, [`discovery-po-meeting-prepare-history-research`](../../../skills/research/discovery-po-meeting-prepare-history-research/SKILL.md) (`discovery-po-meeting-prepare-history-research`) with `previousNotes` (card `prepare-history-research-card`)

## Result and recovery

One filled branch card per selected branch, each recorded with its request ID before dispatch; other Assistants and Flows keep their own values at their own callsites.

## Checks

- Positive: a filled card for `po-researcher.coordinate.requested` loads `po-researcher.research-branch-preset`
- Exclusion: a card for `po-researcher.extension.requested` loads `po-researcher.extension-requested`, not this module
