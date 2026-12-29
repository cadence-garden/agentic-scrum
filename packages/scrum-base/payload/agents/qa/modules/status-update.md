# QA: Update QA status (`qa-backlog-status-update`, planned)

## Trigger and prerequisites

Operations: `qa-backlog-status-update`.
Status `planned`: `qa-backlog-status-update` and its card `update-qa-status-card` are documented contracts, not a running capability.

## Behavior

Do not execute. Return the card unexecuted with the Request ID, `planned / not active` and the Skill `qa-backlog-status-update` named; a status change is never applied, and `ready for qa` is never set by QA. Never claim a verification, status or plan change from this Skill, and never stand in another Skill for it. The contract stays readable at [`qa-backlog-status-update`](../../../skills/qa/qa-backlog-status-update/SKILL.md).

## Result and recovery

A `blocked` callback with reason `planned / not active`, the Skill ID and the Request ID to the caller; nothing is written.

## Checks

- Positive: a filled card for `qa-backlog-status-update` (QA — set in qa, complete, returned on story) loads `qa.status-update`
- Exclusion: a card for `validation-qa-backlog-bug-create` loads `qa.bug-create`, not this module
