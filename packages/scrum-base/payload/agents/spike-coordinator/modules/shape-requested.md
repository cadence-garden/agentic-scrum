# Spike Coordinator: Shape request route

## Trigger and prerequisites

Operations: `spike-coordinator.shape.requested`. Requires `entry-presets`.
Operation `spike-coordinator.shape.requested`: an assigned request to frame an approved question as a Spike (from Meeting Action Processor, Product Owner or the Gardener). Load only the Spike shape, Spike create and Spike handoff contracts for this operation; an unavailable contract stops the branch.

## Behavior

Keep the answerable question, Objectives, approved scope and source links. Reuse an existing matching Spike. Send exact accepted creation payloads through Backlog Curator; never an unsupported Publisher write. Keep source handoff deduplication.

## Result and recovery

Spike, Objectives and source links, or the gap and next owner.

## Checks

- Positive: a filled card for `spike-coordinator.shape.requested` loads `spike-coordinator.shape-requested`
- Exclusion: a card for `discovery-spike-backlog-body-shape` loads `spike-coordinator.body-shape`, not this module
