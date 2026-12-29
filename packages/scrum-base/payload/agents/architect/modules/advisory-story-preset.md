# Architect: Advisory Story preset (caller-owned, planned)

## Trigger and prerequisites

Operations: `discovery-arch-story-comment`.
`arch-story-comment-v1`: Publisher publishes one authorized Story comment composed here. Selected while executing `discovery-arch-story-comment` (planned).

## Behavior

Fixed: `role = architect`, `artifact = story`, initiator this Assistant. Supplied per call: the Story and thread, authority, provenance, bounds and the return. The composed comment goes to Publisher.

## Result and recovery

The comment reference with read-back or `already_represented`, returned to the caller of `discovery-arch-story-comment`.

## Checks

- Positive: a filled card for `discovery-arch-story-comment` (Add exactly one non-duplicated architectural perspective to one Story by forwarding `role = architect`, `artifact = story` to the shared advisory contribution procedure (planned)) loads `architect.advisory-story-preset`
- Exclusion: a card for `architect.docs-maintain.requested` loads `architect.direct-presets`, not this module
