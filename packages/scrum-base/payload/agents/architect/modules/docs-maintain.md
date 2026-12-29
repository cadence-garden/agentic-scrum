# Architect: Architecture docs maintain (`role-docs-maintain`)

## Trigger and prerequisites

Operations: `arch-docs-maintain`. Requires `docs-role-maintain-preset`.
Skill `role-docs-maintain`, active as a documentation-maintenance definition (not a refinement Skill). A filled card on ticket `role-docs-maintain-card` ([local ticket](../../../skills/docs/role-docs-maintain/ticket.md)) with `role` fixed `architect`, the role manifest and maintained-document `registry` with revision, `review_interval`, optional `context`, `authority` fixed propose-only, `process_profile`, `return_destination`, `provenance` and finite `bounds`. Callers: a composing process's documentation audit (its own preset) (`docs-agent-role-step-v1`), or this Assistant (`arch-docs-maintain-direct-v1`, including a manual request through the Gardener as provenance).

## Behavior

Follow [`arch-docs-maintain`](../../../skills/docs/role-docs-maintain/SKILL.md). Check input integrity only: a readable registry, role `architect`, an interval, no other audit run holding it. Then forward through the [docs role maintain preset](docs-role-maintain-preset.md): one card `docs-role-maintain-card` with `role = architect` to Documentation Maintainer, the owner of `docs-role-maintain`. Role-specific checks live in the manifest (`documentation.audit_extras`), never here. Apply nothing.

## Result and recovery

Return `audited[]`, `proposals[]` per document with evidence, `flagged_rows[]` and `invalid[]` unchanged to the immediate caller, correlated to the Request ID; or `invalid_input:<reason>` untouched. Proposals are never shown as applied.

## Checks

- Positive: a filled card for `arch-docs-maintain` (alias of role-docs-maintain with role = architect) loads `architect.docs-maintain`
- Exclusion: a card for `discovery-arch-story-comment` loads `architect.advisory-story-preset`, not this module
