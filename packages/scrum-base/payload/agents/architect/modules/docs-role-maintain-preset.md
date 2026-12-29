# Architect: Docs role maintain preset (caller-owned)

## Trigger and prerequisites

Operations: `arch-docs-maintain`.
`arch-docs-role-maintain-v1`: Documentation Maintainer executes `docs-role-maintain` with card `docs-role-maintain-card`. Selected while executing `role-docs-maintain`.

## Behavior

Fixed: `role = architect`, initiator this Assistant, propose-only. Supplied per call: registry, interval, bounds and the return to this Skill's checkpoint.

## Result and recovery

Proposals only, returned unchanged to the caller of `role-docs-maintain`.

## Checks

- Positive: a filled card for `arch-docs-maintain` (alias of role-docs-maintain with role = architect) loads `architect.docs-role-maintain-preset`
- Exclusion: a card for `discovery-arch-story-comment` loads `architect.advisory-story-preset`, not this module
