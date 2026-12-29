# Architect: Route: architecture Story comment requested (planned)

## Trigger and prerequisites

Operations: `architect.story-comment.requested`. Requires `story-comment`, `direct-presets`.
Selected by the assigned operation. Canonical contracts: `discovery-arch-story-comment`, `discovery-arch-story-comment-card`. Planned; not a refinement route.

## Behavior

Compose one advisory Story comment (`role = architect`, `artifact = story`) and hand it to Publisher with preset `arch-story-comment-v1`.

## Result and recovery

The contribution or `already_represented`, correlated to the Request ID.

## Checks

- Positive: a filled card for `architect.story-comment.requested` loads `architect.story-comment-requested`
- Exclusion: a card for `discovery-arch-story-comment` loads `architect.advisory-story-preset`, not this module
