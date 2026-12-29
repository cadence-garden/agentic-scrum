# Backend Developer: Backend documentation maintenance

## Trigger and prerequisites

Operations: `backend-docs-maintain`.
Skill. A filled card on ticket ([local ticket](../../../skills/docs/role-docs-maintain/ticket.md)) with stable request and callback identity, the Backend documentation registry, review interval, bounds and the return route.

## Behavior

Follow [`backend-docs-maintain`](../../../skills/docs/role-docs-maintain/SKILL.md). Forward the Backend documentation registry and interval to Documentation Maintainer, which runs with card (`backend-docs-role-maintain-v1`, `role=backend-developer`). Proposals Documentation Maintainer returns for this role's registry are accepted only with Senior Developer's confirmation; human gates go through the Gardener.

## Result and recovery

Return the audit result unchanged.

## Checks

- Positive: a filled card for `backend-docs-maintain` (alias of role-docs-maintain with role = backend-developer) loads `backend-developer.docs-maintain`
- Exclusion: a card for `backend-developer.delivery-pr.assigned` loads `backend-developer.delivery-pr`, not this module
