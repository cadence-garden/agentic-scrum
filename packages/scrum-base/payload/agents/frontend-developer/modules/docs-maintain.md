# Frontend Developer: Frontend documentation maintenance

## Trigger and prerequisites

Operations: `frontend-docs-maintain`.
Skill. A filled card on ticket ([local ticket](../../../skills/docs/role-docs-maintain/ticket.md)) with stable request and callback identity, the caller, authority, exact input revisions, finite bounds and the return route. Callers: a composing process's documentation audit (its own preset), this Assistant (`frontend-docs-maintain-direct-v1`), or a manual request.

## Behavior

Follow [`frontend-docs-maintain`](../../../skills/docs/role-docs-maintain/SKILL.md). Forward the Frontend documentation registry and interval to Documentation Maintainer, which runs with card (`frontend-docs-role-maintain-v1`, `role=frontend-developer`). Proposals Documentation Maintainer returns for this role's registry are accepted only with Senior Developer's confirmation; human gates go through the Gardener.

## Result and recovery

Return the audit result unchanged.

## Checks

- Positive: a filled card for `frontend-docs-maintain` (alias of role-docs-maintain with role = frontend-developer) loads `frontend-developer.docs-maintain`
- Exclusion: a card for `frontend-developer.delivery-pr.assigned` loads `frontend-developer.delivery-pr`, not this module
