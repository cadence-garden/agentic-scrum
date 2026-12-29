# QA: Story verification (`validation-story-qa-verify`, planned)

## Trigger and prerequisites

Operations: `validation-story-qa-verify`.
Status `planned`: `validation-story-qa-verify` and its card `validation-story-qa-verify-card` are documented contracts, not a running capability.

## Behavior

Do not execute. Return the card unexecuted with the Request ID, `planned / not active` and the Skill `validation-story-qa-verify` named; no delivered revision is tested and no verification is claimed. Never claim a verification, status or plan change from this Skill, and never stand in another Skill for it. The contract stays readable at [`validation-story-qa-verify`](../../../skills/qa/validation-story-qa-verify/SKILL.md).

## Result and recovery

A `blocked` callback with reason `planned / not active`, the Skill ID and the Request ID to the caller; nothing is written.

## Checks

- Positive: a filled card for `validation-story-qa-verify` (Execute Test Plan from ready for qa) loads `qa.story-verify`
- Exclusion: a card for `validation-qa-backlog-bug-create` loads `qa.bug-create`, not this module
