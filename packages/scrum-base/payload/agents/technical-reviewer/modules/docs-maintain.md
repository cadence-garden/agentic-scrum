# Technical Reviewer: Reviewer documentation audit (`role-docs-maintain`)

## Trigger and prerequisites

Operations: `reviewer-docs-maintain`.
Card `role-docs-maintain-card` with `role_registry` (role manifest and maintained-document registry with revisions), `review_interval`, optional completed-flow `context`, bounds, `return_destination` and `provenance`. Callers: a composing process's documentation audit (its own preset) (`docs-agent-role-step-v1`); this Assistant directly, including a Gardener-routed manual request (`reviewer-docs-maintain-direct-v1`). This audit sits outside the Peer Review tree.

## Behavior

Follow [`reviewer-docs-maintain`](../../../skills/docs/role-docs-maintain/SKILL.md). Check input integrity only (complete card, readable registry); then fill card `docs-role-maintain-card` with `role=technical-reviewer`, the registry, interval, context and the manifest's `documentation.audit_extras` (preset `reviewer-docs-role-maintain-v1`) and send it to Documentation Maintainer, which executes `docs-role-maintain`. Hold no audit procedure here and make no tracker write.

## Result and recovery

Return the `docs-role-maintain` result unchanged to the caller after checking its correlation: `outcome`, `audited_entries[]`, `proposed_changes[]` (not applied), `flagged_rows[]` and `forward_ref`; or `blocked` / `invalid_input:<reason>` (`wrong_role`, `registry_unreadable`).

## Checks

- Positive: a filled card for `reviewer-docs-maintain` (alias of role-docs-maintain with role = technical-reviewer) loads `technical-reviewer.docs-maintain`
- Exclusion: a card for `delivery-reviewer-pr-approve` loads `technical-reviewer.approve`, not this module
