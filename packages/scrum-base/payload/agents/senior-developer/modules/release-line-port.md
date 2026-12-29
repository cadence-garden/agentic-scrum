# Senior Developer: Release-line port (`delivery-dev-release-line-port`)

## Trigger and prerequisites

Operations: `delivery-dev-release-line-port`.
Skill `delivery-dev-release-line-port`. A filled card on ticket `release-line-port-card` ([local ticket](../../../skills/senior-developer/delivery-dev-release-line-port/ticket.md)) with stable request and callback identity, the caller, authority, exact input revisions, finite bounds and the return route. Callers: this Assistant inside `delivery-dev-story-ship` on explicit release targets, or `release-line-port-direct-v1`.

## Behavior

Follow [`delivery-dev-release-line-port`](../../../skills/senior-developer/delivery-dev-release-line-port/SKILL.md). Port the source change to the maintained release line using the `release_lines` and `layout_map` bindings, verify it there and hand the pull request to Publisher.

## Result and recovery

Return the branch, verification results and PR link, or the outstanding items.

## Checks

- Positive: a filled card for `delivery-dev-release-line-port` (Port one change from the default branch to one maintained release line by translating it into that line's older layout, verify it with tests in the line's own working tree, and have Publisher open the pull request against the release base) loads `senior-developer.release-line-port`
- Exclusion: a card for `delivery-dev-breakdown-plan` loads `senior-developer.breakdown-plan`, not this module
