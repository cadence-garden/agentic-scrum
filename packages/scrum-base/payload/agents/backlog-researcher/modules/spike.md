# Backlog Researcher: Spike backlog research (`discovery-po-spike-backlog-research`)

## Trigger and prerequisites

Operations: `discovery-po-spike-backlog-research`, `research.backlog.spike.requested`.
A filled card on ticket `discovery-po-spike-backlog-research-card`, normally from Spike Coordinator during Spike Investigation `discovery-backlog-spike-refinement`, or from PO Researcher or a self-call. It carries the Spike, run, input revision, topic and scope fingerprint, task case `source-spike`, a source-linked brief, a backlog scope, read-only authority, finite limits, the acquisition binding and the return routes. Any of these missing: return `blocked` with the Request ID and the field names before any read.

## Behavior

Follow [`discovery-po-spike-backlog-research`](../../../skills/backlog-researcher/discovery-po-spike-backlog-research/SKILL.md). Only the Spike case is loaded; meeting Notes and Prepare rules do not apply here. A new read is requested from Source Reader with its card; when no permitted Spike read site is bound, that branch is blocked rather than borrowed from a meeting binding.

## Result and recovery

The Spike receipt (Spike, run, input revision, branch `backlog`, topic, fingerprint, checked scope, sources, findings, priority evidence, gaps, check time, consumed contribution IDs), the outer outcome, observed versus requested runtime and the next owner, returned to the immediate caller. The caller persists; nothing is written here.

## Checks

- Positive: a filled card for `discovery-po-spike-backlog-research` (Backlog Researcher reads the backlog scope a caller delivers for one Spike question and returns related work, overlap, sourced priority and the gaps that remain, as an attributable receipt) loads `backlog-researcher.spike`
- Exclusion: a card for `discovery-po-meeting-prepare-backlog-research` loads `backlog-researcher.agenda-questions`, not this module
