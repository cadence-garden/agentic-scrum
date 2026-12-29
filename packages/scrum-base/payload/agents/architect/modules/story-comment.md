# Architect: Architecture Story comment (`discovery-arch-story-comment`, planned)

## Trigger and prerequisites

Operations: `discovery-arch-story-comment`. Requires `advisory-story-preset`.
Skill `discovery-arch-story-comment`, **planned**; not invited by refinement. A filled card on ticket `discovery-arch-story-comment-card` ([local ticket](../../../skills/architect/discovery-arch-story-comment/ticket.md)) with `role` and `artifact` fixed `architect` and `story`, one `story_ref` with revision and complete thread, `authority` (one comment and the Attention policy), `process_profile`, `return_destination`, `provenance` and finite `bounds`. Only caller: this Assistant (`arch-story-comment-direct-v1`), including a manual request through the Gardener recorded as provenance.

## Behavior

Follow [`discovery-arch-story-comment`](../../../skills/architect/discovery-arch-story-comment/SKILL.md). Check integrity (Story exists, readable, open, one per card, not claimed); check that the architectural perspective is not already on the thread; compose at most one advisory comment and hand it to Publisher with preset `arch-story-comment-v1`.

## Result and recovery

Return `contribution` (comment URL with read-back, or `already_represented` with the existing contribution), `attention` (receipt or none) and `invalid[]` to the immediate caller.

## Checks

- Positive: a filled card for `discovery-arch-story-comment` (Add exactly one non-duplicated architectural perspective to one Story by forwarding `role = architect`, `artifact = story` to the shared advisory contribution procedure (planned)) loads `architect.story-comment`
- Exclusion: a card for `architect.docs-maintain.requested` loads `architect.direct-presets`, not this module
