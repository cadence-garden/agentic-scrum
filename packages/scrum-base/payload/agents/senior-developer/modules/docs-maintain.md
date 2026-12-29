# Senior Developer: Documentation maintenance (`role-docs-maintain`)

## Trigger and prerequisites

Operations: `dev-docs-maintain`.
Skill `role-docs-maintain`. A filled card on ticket `role-docs-maintain-card` ([local ticket](../../../skills/docs/role-docs-maintain/ticket.md)) with stable request and callback identity, the caller, authority, exact input revisions, finite bounds and the return route. Callers: a composing process's documentation audit (its own preset) (`docs-agent-role-step-v1`), this Assistant (`dev-docs-maintain-direct-v1`), or a manual request.

## Behavior

Follow [`dev-docs-maintain`](../../../skills/docs/role-docs-maintain/SKILL.md). Forward the Senior Developer documentation registry and interval to Documentation Maintainer, which runs `docs-role-maintain` with card `docs-role-maintain-card` (`docs-role-maintain-senior-developer-v1`).

## Result and recovery

Return the audit result unchanged.

## Checks

- Positive: a filled card for `dev-docs-maintain` (alias of role-docs-maintain with role = senior-developer) loads `senior-developer.docs-maintain`
- Exclusion: a card for `delivery-dev-breakdown-plan` loads `senior-developer.breakdown-plan`, not this module
