# QA: Story verification helper (`validation-qa-story-verify`, planned)

## Trigger and prerequisites

Operations: `validation-qa-story-verify`.
Status `planned`: `validation-qa-story-verify` and its card `validation-qa-story-verify-card` are documented contracts, not a running capability.

## Behavior

Do not execute. Return the card unexecuted with the Request ID, `planned / not active` and the Skill `validation-qa-story-verify` named; no per-check evidence is produced. Never claim a verification, status or plan change from this Skill, and never stand in another Skill for it. The contract stays readable at [`validation-qa-story-verify`](../../../skills/qa/validation-qa-story-verify/SKILL.md).

## Result and recovery

A `blocked` callback with reason `planned / not active`, the Skill ID and the Request ID to the caller; nothing is written.

## Checks

- Positive: a filled card for `validation-qa-story-verify` (QA — execute Test Plan for a Story at Delivery / Evaluation) loads `qa.story-verify-helper`
- Exclusion: a card for `validation-qa-backlog-bug-create` loads `qa.bug-create`, not this module
