# Spike Coordinator: Investigation request route

## Trigger and prerequisites

Operations: `spike-coordinator.investigate.requested`. Requires `source-research-presets`, `contribution-presets`, `optional-action-presets`, `followup-presets`.
Operation `spike-coordinator.investigate.requested`: an assigned investigation of one approved Spike. Contracts: (routine entry), (planned, not active), routing. Select by operation and task case, not source keywords.

## Behavior

Run. Select only the independent PO Researcher source branches and accountable domain owners needed; keep attributable responses in the Spike and its linked research record; no impersonated replies. Human PoC authorization stays required. Promotion is a separate accepted-Resolution route.

## Result and recovery

Investigation result with a sourced Resolution recommendation for Product Owner acceptance, keeping missing responses distinct from no relevant evidence, plus gaps and next owner.

## Checks

- Positive: a filled card for `spike-coordinator.investigate.requested` loads `spike-coordinator.investigate-requested`
- Exclusion: a card for `discovery-spike-backlog-body-shape` loads `spike-coordinator.body-shape`, not this module
