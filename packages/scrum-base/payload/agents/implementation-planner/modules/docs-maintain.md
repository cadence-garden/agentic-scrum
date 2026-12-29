# Implementation Planner: Audit this role's documentation through Documentation Maintainer (`role-docs-maintain`)

## Trigger and prerequisites

Operations: `planner-docs-maintain`, `implementation-planner.docs.requested`.
One filled card `role-docs-maintain-card` with `role_registry` (role manifest and maintained-document registry with revisions), `review_interval`, optional `context`, `bounds`, `return_destination` and `provenance`. Callers: a composing process's documentation audit (its own preset) (`docs-agent-role-step-v1`) or this Assistant (`planner-docs-maintain-direct-v1`, including a Gardener-routed manual request).

## Behavior

Follow [`planner-docs-maintain`](../../../skills/docs/role-docs-maintain/SKILL.md). Check that the role is `implementation-planner` and the registry is readable; otherwise return `invalid_input:wrong_role` or `invalid_input:registry_unreadable`. Fill card `docs-role-maintain-card` through `planner-docs-role-maintain-v1` with the role, registry, interval, optional context, the manifest's `documentation.audit_extras` and the same bounds, and send it to Documentation Maintainer, which executes `docs-role-maintain`. Hold no audit procedure here.

## Result and recovery

Check the correlation and return the `docs-role-maintain` result unchanged: `outcome`, `audited_entries[]`, `proposed_changes[]` (not applied), `flagged_rows[]` and `forward_ref`, correlated to the Request ID.

## Checks

- Positive: a filled card for `planner-docs-maintain` (alias of role-docs-maintain with role = implementation-planner) loads `implementation-planner.docs-maintain`
- Exclusion: a card for `delivery-planner-story-breakdown` loads `implementation-planner.story-breakdown`, not this module
