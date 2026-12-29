# Spike Coordinator: Answer Questions and Promote Spikes presets (caller-owned)

## Trigger and prerequisites

Operations: `discovery-backlog-spike-refinement`, `spike-coordinator.investigate.requested`.
Used only through a separately declared caller ticket; an investigation never starts them automatically. The receiving owner runs its own Skill and returns to this Assistant's checkpoint.

## Behavior

- `spike-question-handoff-v1`: Refinement Coordinator runs its question-handoff Skill on its ticket; one Spike question with source Spike and revision, known facts, areas, permitted respondents and bounds; returns answers or the routed open question. Human-present, one answers comment per issue; Spike answers return to the Spike lead and never replace an accepted Resolution.
- `accepted-resolution-promote-v1`: Backlog Curator runs its promotion Skill on its ticket; accepted Resolution with Product Owner acceptance evidence, Spike identity and revision, proposed follow-up items and destination; returns issue links with read-back or the unsupported-capability gap. No iteration selection, delivery, merge or release.

## Result and recovery

Answers, routed questions or follow-up issue links correlated to the Spike; a missing binding blocks only the dependent action.

## Checks

- Positive: a filled card for `discovery-backlog-spike-refinement` (Coordinate the bounded investigation of the Spikes delivered in one Refine Spikes ticket) loads `spike-coordinator.followup-presets`
- Exclusion: a card for `discovery-spike-backlog-body-shape` loads `spike-coordinator.body-shape`, not this module
