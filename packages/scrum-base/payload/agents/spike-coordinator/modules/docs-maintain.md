# Spike Coordinator: Maintain Spike docs

## Trigger and prerequisites

Operations: `spike-docs-maintain`.
Skill, propose-only. A filled card on ticket ([local ticket](../../../skills/docs/role-docs-maintain/ticket.md)): registry and interval, profile, provenance, bounds and return. Callers: a composing process's documentation audit (its own preset) (`docs-agent-role-step-v1`), this Assistant (`spike-docs-maintain-direct-v1`, proposed) or a manual request through the Gardener.

## Behavior

Follow [`spike-docs-maintain`](../../../skills/docs/role-docs-maintain/SKILL.md): fill `spike-docs-role-maintain-v1`, the docs-maintain card with `role = spike-producer` (the contract registry key), and send it to Documentation Maintainer, which runs its maintenance Skill and returns to this checkpoint.

## Result and recovery

Audited entries, proposals and flagged rows returned unchanged to the immediate caller; nothing applied.

## Checks

- Positive: a filled card for `spike-docs-maintain` (Forward Spike Coordinator's documentation audit to Documentation Maintainer (docs-role-maintain with the role's registry key) and return its proposals unchanged) loads `spike-coordinator.docs-maintain`
- Exclusion: a card for `discovery-spike-backlog-body-shape` loads `spike-coordinator.body-shape`, not this module
