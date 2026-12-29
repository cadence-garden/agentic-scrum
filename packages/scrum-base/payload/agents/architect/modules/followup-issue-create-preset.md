# Architect: Follow-up issue create preset (caller-owned, disabled)

## Trigger and prerequisites

Operations: `discovery-arch-epic-review`.
`arch-followup-issue-create-v1`: Backlog Curator executes `po-backlog-delegate-publisher-issue-create` with card `create-authorized-issue-card` (`request_kind: arch-followup`). **Disabled** while Architect is inactive; Backlog Curator returns `invalid_input:kind_disabled`.

## Behavior

Dormant: never filled or sent today. When re-enabled, and only while executing `discovery-arch-epic-review` with follow-ups authorized by the refinement caller: one exact create payload per recommended investigation (type, title and body, parent or destination, dedupe identity, authority). Architect never creates directly.

## Result and recovery

Today: nothing sent. When re-enabled: the created or reused issue and read-back, or the Publisher gap.

## Checks

- Positive: a filled card for `discovery-arch-epic-review` (Advisory, comment-only architecture review of one Epic) loads `architect.followup-issue-create-preset`
- Exclusion: a card for `discovery-arch-story-comment` loads `architect.advisory-story-preset`, not this module
