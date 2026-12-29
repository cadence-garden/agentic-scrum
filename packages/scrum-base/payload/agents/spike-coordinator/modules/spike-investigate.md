# Spike Coordinator: Investigate Spike (planned)

## Trigger and prerequisites

Operations: `discovery-spike-backlog-spike-investigate`. Requires `contribution-presets`.
Skill, planned / not active: extending this Assistant does not activate it. Only the direct preset `spike-investigate-direct-v1` (or a manual request through the Gardener) reaches it; no Flow. A filled card on ticket ([local ticket](../../../skills/spike-coordinator/discovery-spike-backlog-spike-investigate/ticket.md)): one Spike with Objectives and approval, repository, time box, Dev binding, profile, provenance, bounds and return.

## Behavior

Follow [`discovery-spike-backlog-spike-investigate`](../../../skills/spike-coordinator/discovery-spike-backlog-spike-investigate/SKILL.md) only after its activation is recorded. Hand the question, evidence needs, repository and time box to Senior Developer in its `refinement-spike` case; compose the start status and progress/Taken As comment for Publisher.

## Result and recovery

Until activated: `blocked` naming the inactive Skill and Spike refinement as the routine route. When active: Dev handoff receipt or gap, Publisher receipts and promotion readiness.

## Checks

- Positive: a filled card for `discovery-spike-backlog-spike-investigate` (Frame one approved Spike's question and hand its technical investigation to Senior Developer (refinement-spike case) on a direct request) loads `spike-coordinator.spike-investigate`
- Exclusion: a card for `discovery-spike-backlog-body-shape` loads `spike-coordinator.body-shape`, not this module
