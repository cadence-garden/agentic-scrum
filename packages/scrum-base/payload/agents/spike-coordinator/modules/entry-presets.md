# Spike Coordinator: Entry and creation presets (caller-owned)

## Trigger and prerequisites

Operations: `discovery-spike-backlog-spike-create`, `discovery-spike-backlog-body-shape`, `discovery-spike-meeting-handoff-post`, `spike-coordinator.shape.requested`.
Selected while this Assistant receives or initiates a Spike creation, shaping or handoff. A manual Gardener request uses the matching preset with the request recorded as provenance. Before invoking a Skill,

## Behavior

- `spike-create-direct-v1`: same owner runs the Spike create Skill on its ticket. One approved question with approval evidence and source, areas with reasons, known facts, profile route, destination fields, dedupe key, finite bounds, immediate return. Returns Spike, Objectives and source links; no investigation.
- `spike-shape-direct-v1`: same owner runs the Spike shape Skill on its ticket. Question, source, areas, facts, bounds, return; shape only.
- Received `notes-approved-spike-v1` from Meeting Action Processor (Spike create card): run the Spike create Skill and return to the Flow checkpoint.
- `notes-spike-shape-v1`: same owner, the Spike shape Skill on its ticket; approved question, source, areas, facts, route. No invented transport.
- `notes-spike-create-v1`: Backlog Curator runs its create Skill on its ticket; accepted payload, destination, `Spike Refinement / Ready` fields, dedupe key; returns identity with read-back or the unsupported-capability gap.
- `notes-spike-handoff-v1`: same owner, the Spike handoff Skill on its ticket; Spike, Objectives payload, source action, publication binding.
- `Writes` (inside): Publisher with Request / Callback identity, exact revisions and return to the suspended checkpoint; the Objectives comment (bytes, digest, dedupe marker, authority, live revision guard) and the source return-link comment (Spike link, `action_id`, marker, guard).

## Result and recovery

One filled card per handoff, recorded before dispatch with its request ID; unresolved required values return `blocked` with the field names.

## Checks

- Positive: a filled card for `discovery-spike-backlog-spike-create` (Create or reuse exactly one Spike for an approved research question, post its Investigation Objectives and link it back to its source) loads `spike-coordinator.entry-presets`
- Exclusion: a card for `discovery-spike-backlog-body-shape` loads `spike-coordinator.body-shape`, not this module
