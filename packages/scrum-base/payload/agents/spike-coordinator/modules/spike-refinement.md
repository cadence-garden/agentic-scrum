# Spike Coordinator: Refine Spikes

## Trigger and prerequisites

Operations: `discovery-backlog-spike-refinement`. Requires `source-research-presets`, `contribution-presets`, `optional-action-presets`, `followup-presets`.
Skill. A filled card on ticket: Spike reference, input revision and decision to unlock, resolved profile and context, research scope, permitted destinations, authority, existing research record or null, finite bounds and immediate return. Callers: Flow directly or through one installed profile variant, Product Owner through that Flow or a direct request to this Assistant, or a manual request through the Gardener.

## Behavior

Follow [`discovery-backlog-spike-refinement`](../../../skills/spike-coordinator/discovery-backlog-spike-refinement/SKILL.md). As the Refine Spikes entry preset fill initiator kind `Assistant`, initiator, target and receiver with source issue and original session or domain, exact revisions, profile, scope, authority, finite limits and return. Coordinate; Product Owner keeps Resolution acceptance. Keep Designer/QA/Dev ordering, attributable domain answers and separate human PoC authority. Creates no delivery issues and does not close the source; stage routing and Questions/Promotion calls need their own caller ticket and adapter.

## Result and recovery

The declared OUT with upstream correlation: research record, attributable findings, options, recommendation and uncertainty, the candidate stage disposition and the Product Owner decision or pending outcome; no invented dispatch or stage receipt.

## Checks

- Positive: a filled card for `discovery-backlog-spike-refinement` (Coordinate the bounded investigation of the Spikes delivered in one Refine Spikes ticket) loads `spike-coordinator.spike-refinement`
- Exclusion: a card for `discovery-spike-backlog-body-shape` loads `spike-coordinator.body-shape`, not this module
