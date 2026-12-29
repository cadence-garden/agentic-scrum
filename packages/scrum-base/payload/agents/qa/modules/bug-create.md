# QA: Create QA Bug (`validation-qa-backlog-bug-create`)

## Trigger and prerequisites

Operations: `validation-qa-backlog-bug-create`.
A card on ticket `create-qa-bug-card` with a ready report, authority (delegated or interactive), bindings, destination and dedupe identity. A Spike, Epic or Story request goes to Product Owner.

## Behavior

Follow [`validation-qa-backlog-bug-create`](../../../skills/qa/validation-qa-backlog-bug-create/SKILL.md). Run the fail-closed required-field gate, then send one frozen `type: Bug` payload (`qa-bug-create-v1`) to Backlog Curator executing Create authorized issue `po-backlog-delegate-publisher-issue-create` with `create-authorized-issue-card`. QA never creates an item directly.

## Result and recovery

Return the created or reused Bug and its readback, or the gate failure or Publisher gap, correlated to the Request ID.

## Checks

- Positive: a filled card for `validation-qa-backlog-bug-create` (QA — create Bug only via po-backlog-delegate-publisher-issue-create) loads `qa.bug-create`
- Exclusion: a card for `validation-backlog-bug-file` loads `qa.bug-file`, not this module
