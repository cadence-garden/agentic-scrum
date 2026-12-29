# Senior Developer: Release issue notes (`delivery-dev-release-issues-notes`)

## Trigger and prerequisites

Operations: `delivery-dev-release-issues-notes`.
Skill `delivery-dev-release-issues-notes`. A filled card on ticket `release-issue-notes-card` ([local ticket](../../../skills/senior-developer/delivery-dev-release-issues-notes/ticket.md)) with stable request and callback identity, the caller, authority, exact input revisions, finite bounds and the return route. Callers: Flow Release, another authorized Assistant, or this Assistant (`release-issue-notes-direct-v1`). Posting needs explicit owner authorization.

## Behavior

Follow [`delivery-dev-release-issues-notes`](../../../skills/senior-developer/delivery-dev-release-issues-notes/SKILL.md). Prepare per-issue release notes for the named release and hand each comment and Attention change to Publisher.

## Result and recovery

Return per-issue outcomes with links and read-back.

## Checks

- Positive: a filled card for `delivery-dev-release-issues-notes` (After a release is published, trace its pull requests to the linked issues in the caller's scope and have Publisher post one "Released in <tag>" comment plus the advisory attention mark on each issue not yet noted, returning a run summary to the caller) loads `senior-developer.release-issues-notes`
- Exclusion: a card for `delivery-dev-breakdown-plan` loads `senior-developer.breakdown-plan`, not this module
