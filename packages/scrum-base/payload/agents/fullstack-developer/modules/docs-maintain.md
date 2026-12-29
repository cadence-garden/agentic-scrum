# Fullstack Developer: Fullstack documentation maintenance

## Trigger and prerequisites

Operations: `fullstack-docs-maintain`.
Skill. A filled card on ticket ([local ticket](../../../skills/docs/role-docs-maintain/ticket.md)) with stable request and callback identity, the Fullstack documentation registry, review interval, bounds and the return route.

## Behavior

Follow [`fullstack-docs-maintain`](../../../skills/docs/role-docs-maintain/SKILL.md). Forward the Fullstack documentation registry and interval to Documentation Maintainer, which runs with card (`fullstack-docs-role-maintain-v1`, `role=fullstack-developer`). Proposals Documentation Maintainer returns for this role's registry are accepted only with Senior Developer's confirmation; human gates go through the Gardener.

## Result and recovery

Return the audit result unchanged.

## Checks

- Positive: a filled card for `fullstack-docs-maintain` (alias of role-docs-maintain with role = fullstack-developer) loads `fullstack-developer.docs-maintain`
- Exclusion: a card for `fullstack-developer.assignment.requested` loads `fullstack-developer.cross-stack-assignment`, not this module
