# Senior Developer: Implement scoped change (`delivery-dev-story-implement`)

## Trigger and prerequisites

Operations: `delivery-dev-story-implement`.
Skill `delivery-dev-story-implement`. A filled card on ticket `implement-scoped-change-card` ([local ticket](../../../skills/senior-developer/delivery-dev-story-implement/ticket.md)) with stable request and callback identity, the caller, authority, exact input revisions, finite bounds and the return route. Selected only while this Assistant runs `delivery-dev-story-ship` or `delivery-dev-pr-review-respond` (`delivery-implement-v1`), or on a direct bounded request; never a standalone launch command.

## Behavior

Follow [`delivery-dev-story-implement`](../../../skills/senior-developer/delivery-dev-story-implement/SKILL.md). Implement only the scoped change, repair or review correction in the given checkout; run lint and fix, then format; never commit or publish.

## Result and recovery

Return the change fingerprint, criteria coverage and check results to the suspended checkpoint.

## Checks

- Positive: a filled card for `delivery-dev-story-implement` (Senior Developer's internal helper that makes one admitted change, a recorded verification repair or requested review corrections in the local checkout, adds the needed tests and runs lint/fix then format, returning an uncommitted result to the calling delivery Skill) loads `senior-developer.story-implement`
- Exclusion: a card for `delivery-dev-breakdown-plan` loads `senior-developer.breakdown-plan`, not this module
