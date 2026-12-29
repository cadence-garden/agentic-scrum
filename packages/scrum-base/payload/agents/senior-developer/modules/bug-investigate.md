# Senior Developer: Bug investigation (`delivery-dev-bug-investigate`)

## Trigger and prerequisites

Operations: `delivery-dev-bug-investigate`.
Skill `delivery-dev-bug-investigate`. A filled card on ticket `bug-investigation-card` ([local ticket](../../../skills/senior-developer/delivery-dev-bug-investigate/ticket.md)) with stable request and callback identity, the caller, authority, exact input revisions, finite bounds and the return route. Callers: QA executing `validation-backlog-bug-file`, this Assistant (`bug-investigate-direct-v1`, including the Delivery case of Flow Resolve Bugs), or a manual request through the Gardener.

## Behavior

Follow [`delivery-dev-bug-investigate`](../../../skills/senior-developer/delivery-dev-bug-investigate/SKILL.md). Investigate the assigned Bug against the given revision and compose a source-linked findings comment; hand it to Publisher.

## Result and recovery

Return the outcome and the findings-comment link with read-back, or the prepared comment and the gap.

## Checks

- Positive: a filled card for `delivery-dev-bug-investigate` (Investigate one Bug that a caller delivers, read-only, and return a source-linked findings comment (framing, likely cause with file) loads `senior-developer.bug-investigate`
- Exclusion: a card for `delivery-dev-breakdown-plan` loads `senior-developer.breakdown-plan`, not this module
