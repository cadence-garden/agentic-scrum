# Spike Coordinator: Shape approved Spike

## Trigger and prerequisites

Operations: `discovery-spike-backlog-body-shape`. Requires `entry-presets`.
Skill. A filled card on ticket ([local ticket](../../../skills/spike-coordinator/discovery-spike-backlog-body-shape/ticket.md)): approved question with its decision, source, areas with reasons, known facts, profile route, Spike defaults or their absence, bounds and return. Callers: this Assistant inside (`notes-spike-shape-v1`) or directly (`spike-shape-direct-v1`), or a manual request through the Gardener.

## Behavior

Follow [`discovery-spike-backlog-body-shape`](../../../skills/spike-coordinator/discovery-spike-backlog-body-shape/SKILL.md): apply the decision checks and configured reject rules, draft the body from the Spike template and the Objectives as a separate handoff that refers to the body. Never invent a quote. Writes nothing.

## Result and recovery

`shaped` with body, Objectives and decision checks; `rejected` with reasons; or `blocked` naming the clarification and its owner.

## Checks

- Positive: a filled card for `discovery-spike-backlog-body-shape` (Shape one approved research question into a reviewable Spike body and separate Investigation Objectives, with decision checks) loads `spike-coordinator.body-shape`
- Exclusion: a card for `discovery-backlog-spike-refinement` loads `spike-coordinator.contribution-presets`, not this module
