# QA: Test subtasks (`delivery-qa-subtasks-add`, planned)

## Trigger and prerequisites

Operations: `delivery-qa-subtasks-add`.
Status `planned`: `delivery-qa-subtasks-add` and its card `delivery-qa-subtasks-add-card` are documented contracts, not a running capability.

## Behavior

Do not execute. Return the card unexecuted with the Request ID, `planned / not active` and the Skill `delivery-qa-subtasks-add` named; no subtask is drafted or created. Never claim a verification, status or plan change from this Skill, and never stand in another Skill for it. The contract stays readable at [`delivery-qa-subtasks-add`](../../../skills/qa/delivery-qa-subtasks-add/SKILL.md).

## Result and recovery

A `blocked` callback with reason `planned / not active`, the Skill ID and the Request ID to the caller; nothing is written.

## Checks

- Positive: a filled card for `delivery-qa-subtasks-add` (QA — add test subtasks and test plan outline) loads `qa.test-subtasks`
- Exclusion: a card for `validation-qa-backlog-bug-create` loads `qa.bug-create`, not this module
