# Spike Coordinator: Create approved Spike

## Trigger and prerequisites

Operations: `discovery-spike-backlog-spike-create`. Requires `entry-presets`.
Spike create Skill. A filled card on its ticket ([local ticket](../../../skills/spike-coordinator/discovery-spike-backlog-spike-create/ticket.md)): source Notes action with approval evidence, question, areas, profile route, destination, dedupe key, bindings, finite bounds and return. Callers: Meeting Action Processor (`notes-approved-spike-v1`, return to the Flow checkpoint), Product Owner (`po-spike-create-request-v1`), this Assistant (`spike-create-direct-v1`) or a manual request through the Gardener (provenance). No approval evidence: return `blocked`, write nothing.

## Behavior

Follow [`discovery-spike-backlog-spike-create`](../../../skills/spike-coordinator/discovery-spike-backlog-spike-create/SKILL.md). Reuse a Spike matching the dedupe key. Shape first through `notes-spike-shape-v1` (same owner) unless an accepted body is supplied; when no match exists send `notes-spike-create-v1` to Backlog Curator (its create Skill on its ticket), then post the handoff through `notes-spike-handoff-v1` (same owner). Never start an investigation.

## Result and recovery

Spike (created or reused, read back at `Spike Refinement / Ready`), Objectives link and source return link, or the exact blocker; an unsupported creation capability returns the prepared payload and the gap, never a manufactured URL.

## Checks

- Positive: a filled card for `discovery-spike-backlog-spike-create` (Create or reuse exactly one Spike for an approved research question, post its Investigation Objectives and link it back to its source) loads `spike-coordinator.spike-create`
- Exclusion: a card for `discovery-spike-backlog-body-shape` loads `spike-coordinator.body-shape`, not this module
