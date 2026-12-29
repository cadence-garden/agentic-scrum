# Senior Developer: Persist engineering plan (`delivery-dev-subtasks-update`)

## Trigger and prerequisites

Operations: `delivery-dev-subtasks-update`.
Skill `delivery-dev-subtasks-update`. A filled card on ticket `persist-engineering-plan-card` ([local ticket](../../../skills/senior-developer/delivery-dev-subtasks-update/ticket.md)) with stable request and callback identity, the caller, authority, exact input revisions, finite bounds and the return route. Selected only while this Assistant runs `delivery-technical-breakdown` or explicit work-record operations in `delivery-dev-story-ship` (`breakdown-record-v1`), or on a direct bounded request.

## Behavior

Follow [`delivery-dev-subtasks-update`](../../../skills/senior-developer/delivery-dev-subtasks-update/SKILL.md). Compose one Dev Task (a native sub-issue of the Story) from the accepted content and digest, hand it to Publisher and read it back; decide no scope.

## Result and recovery

Return the Dev Task link and read-back, or the prepared payload and the gap.

## Checks

- Positive: a filled card for `delivery-dev-subtasks-update` (Save one accepted engineering-plan task as a Dev Task (or apply one explicitly targeted edit) by composing it for Publisher, then read it back and verify scope, criteria, relation, owner, state and targets) loads `senior-developer.breakdown-record`
- Exclusion: a card for `delivery-dev-breakdown-plan` loads `senior-developer.breakdown-plan`, not this module
