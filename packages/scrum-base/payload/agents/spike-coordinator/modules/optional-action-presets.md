# Spike Coordinator: Investigation optional-action presets (caller-owned)

## Trigger and prerequisites

Operations: `discovery-backlog-spike-refinement`, `spike-coordinator.investigate.requested`.
Selected only when the human decision or the authorized record choice exists. Every target keeps its own ownership, requested compute and authority.

## Behavior

- Human-selected PoC: Senior Developer runs, schema; exact human decision source, matching Spike and input revision, experiment payload and digest, QA observations, allowed scope/environment/data/actions, finite budget and evidence return. Missing capability blocks; no fallback experiment.
- Optional researchTask: Backlog Curator runs, schema with `request_kind: research-task`, `source_skill=discovery-backlog-spike-refinement`, exact Spike/Task identity, matching-child lookup, authorized Task payload with Dev-authored detail, parent/type/status/assignee/attention read-back and original return. Curator hands the write to Publisher; a missing binding returns the prepared payload and gap. Prefer an authorized existing research record.

## Result and recovery

Experiment observations with evidence, or the created Task with read-back, returned to the Spike refinement checkpoint; otherwise the prepared payload and the concrete gap; uncertain effects reconciled before retry.

## Checks

- Positive: a filled card for `discovery-backlog-spike-refinement` (Coordinate the bounded investigation of the Spikes delivered in one Refine Spikes ticket) loads `spike-coordinator.optional-action-presets`
- Exclusion: a card for `discovery-spike-backlog-body-shape` loads `spike-coordinator.body-shape`, not this module
