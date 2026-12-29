# Architect: Publisher writes preset (caller-owned)

## Trigger and prerequisites

Operations: `discovery-arch-spike-propose`.
Selected while executing `discovery-arch-spike-propose` with comment authority. Receiver: Publisher. Supplied per call: the named item, the composed comment bytes and digest, a body marker, the lease and finite bounds.

## Behavior

Compose exactly one Spike proposal comment on the named item and hand it to Publisher, which selects and executes the write and reads it back. **Disabled in refinement:** the same preset would carry the single disposition comment of `discovery-arch-epic-review` (advisory review content for an Epic, returned to Refinement Coordinator); that use is dormant and is never sent today.

## Result and recovery

Publisher's comment URL and read-back, or the composed comment and the binding gap; a write is never simulated.

## Checks

- Positive: a filled card for `discovery-arch-spike-propose` (For one item, name any material architecture unknown and propose a Spike question with its evidence target, optionally as one advisory comment through Publisher) loads `architect.publisher-writes-preset`
- Exclusion: a card for `discovery-arch-story-comment` loads `architect.advisory-story-preset`, not this module
