# QA: Role documentation (`qa-docs-maintain`)

## Trigger and prerequisites

Operations: `qa-docs-maintain`.
A card on ticket `qa-docs-maintain-card`: registry, interval, provenance, bounds and the return route.

## Behavior

Follow [`qa-docs-maintain`](../../../skills/docs/role-docs-maintain/SKILL.md): forward role `qa` to the shared `docs-role-maintain` procedure (`qa-docs-role-maintain-v1` to Project Gardener). Propose-only; document ownership grants no write authority.

## Result and recovery

Return the proposals and their sources to the caller; nothing is applied.

## Checks

- Positive: a filled card for `qa-docs-maintain` (alias of role-docs-maintain with role = qa) loads `qa.docs-maintain`
- Exclusion: a card for `validation-qa-backlog-bug-create` loads `qa.bug-create`, not this module
