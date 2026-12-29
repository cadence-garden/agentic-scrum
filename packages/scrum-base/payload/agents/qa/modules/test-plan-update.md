# QA: Update QA test plan (`qa-backlog-issue-update`, planned)

## Trigger and prerequisites

Operations: `qa-backlog-issue-update`.
Status `planned`: `qa-backlog-issue-update` and its card `update-qa-test-plan-card` are documented contracts, not a running capability.

## Behavior

Do not execute. Return the card unexecuted with the Request ID, `planned / not active` and the Skill `qa-backlog-issue-update` named; the Test plan section is not edited. Never claim a verification, status or plan change from this Skill, and never stand in another Skill for it. The contract stays readable at [`qa-backlog-issue-update`](../../../skills/qa/qa-backlog-issue-update/SKILL.md).

## Result and recovery

A `blocked` callback with reason `planned / not active`, the Skill ID and the Request ID to the caller; nothing is written.

## Checks

- Positive: a filled card for `qa-backlog-issue-update` (QA — update bug or story test-plan section) loads `qa.test-plan-update`
- Exclusion: a card for `validation-qa-backlog-bug-create` loads `qa.bug-create`, not this module
