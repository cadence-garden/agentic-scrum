# Backlog Curator: Promote Spikes (`discovery-backlog-spike-promote`)

## Trigger and prerequisites

Operations: `discovery-backlog-spike-promote`.
Skill `discovery-backlog-spike-promote`. A filled card on ticket `promote-spikes-card` ([local ticket](../../../skills/backlog-curator/discovery-backlog-spike-promote/ticket.md)) naming one source Spike with its accepted Resolution and revision, the human approval of the exact plan revision, `actions[]` (an explicit empty list is valid), the selected profile, bindings, `checkpoint_ref`, finite bounds and the return route. Callers: Flow Promote Spikes through one profile variant, Product Owner (`po-promote-request-v1`, pending), Spike Coordinator (`accepted-resolution-promote-v1`), this Assistant (*Promote Spikes · direct request*) or a manual request through the Gardener. Without an accepted Resolution or the matching approval, return `blocked` to the lead PO and write nothing.

## Behavior

Follow [`discovery-backlog-spike-promote`](../../../skills/backlog-curator/discovery-backlog-spike-promote/SKILL.md). Reconcile existing artifacts per `action_id`, then fill and send the promotion handoff presets this Assistant owns: `promote-hierarchy-plan-v1` to the profile's grouping Skill before the plan gate (no writes); `promotion-create-issue-v1` to `po-backlog-delegate-publisher-issue-create` on `create-authorized-issue-card` for each approved new item; `promotion-update-issue-v1` to `po-backlog-delegate-publisher-issue-update` on `update-authorized-issue-card` for each approved update or link; `promotion-status-v1` to the profile's status Skill (new child to its refinement entry status, the Spike to its promotion-done status last); `promotion-document-v1` to Publisher with `document-persist` on `document-persist-card`. Each preset returns to the suspended checkpoint of this Skill. Never rank, select an iteration or reopen findings.

## Result and recovery

Return the promotion OUT: per action `verified`, `reused`, `pending`, `failed`, `uncertain`, `skipped` or `deferred` with link and read-back, verified relationships, and the Spike's completion read-back or the open obligation with its owner, correlated to the Request ID.

## Checks

- Positive: a filled card for `discovery-backlog-spike-promote` (Carry the accepted Resolution of one source Spike into the backlog) loads `backlog-curator.spike-promote`
- Exclusion: a card for `po-backlog-delegate-publisher-issue-create` loads `backlog-curator.issue-create`, not this module
