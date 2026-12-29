# Spike Coordinator: Post Spike handoff

## Trigger and prerequisites

Operations: `discovery-spike-meeting-handoff-post`. Requires `entry-presets`.
Skill. A filled card on ticket ([local ticket](../../../skills/spike-coordinator/discovery-spike-meeting-handoff-post/ticket.md)): Spike and revision, Objectives payload and digest, source Notes action, verified Publisher binding, dedupe evidence, bounds and return. Caller: this Assistant inside (`notes-spike-handoff-v1`) or a manual request through the Gardener.

## Behavior

Follow [`discovery-spike-meeting-handoff-post`](../../../skills/spike-coordinator/discovery-spike-meeting-handoff-post/SKILL.md). Reuse an existing Objectives comment or source link; compose only the missing ones and hand them to Publisher through the `Writes` preset with digest, dedupe marker, authority and live revision guard.

## Result and recovery

Both comment links with Publisher read-back, posted or reused; without a binding the composed bytes and the unsupported-capability gap.

## Checks

- Positive: a filled card for `discovery-spike-meeting-handoff-post` (Compose the Investigation Objectives comment for a created Spike and the return link on its source Notes, hand both to Publisher and return both links with read-back) loads `spike-coordinator.handoff-post`
- Exclusion: a card for `discovery-spike-backlog-body-shape` loads `spike-coordinator.body-shape`, not this module
