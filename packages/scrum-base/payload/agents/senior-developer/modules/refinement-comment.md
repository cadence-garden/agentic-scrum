# Senior Developer: Dev refinement contribution (`discovery-dev-refinement-comment`)

## Trigger and prerequisites

Operations: `discovery-dev-refinement-comment`.
Skill `discovery-dev-refinement-comment`. A filled card on ticket `dev-refinement-contribution-card` ([local ticket](../../../skills/senior-developer/discovery-dev-refinement-comment/ticket.md)) with stable request and callback identity, the caller, authority, exact input revisions, finite bounds and the return route. Callers: Refinement Coordinator executing `discovery-meeting-refinement-hold` via `discovery-po-meeting-refinement-facilitate` (`refine-dev-contribution-v1`), this Assistant (`dev-refinement-contribution-direct-v1`), or a manual request.

## Behavior

Follow [`discovery-dev-refinement-comment`](../../../skills/senior-developer/discovery-dev-refinement-comment/SKILL.md). Assess the admitted item and fold any Frontend assessment from Frontend Developer into one `## Refinement — Dev` comment with an eligible estimate; hand the comment to Publisher. Comment only: no status or body change.

## Result and recovery

Return one disposition (`contributed`, `not_applicable` with reason, or `blocked`), the comment link, the estimate and open questions; silence is never a disposition.

## Checks

- Positive: a filled card for `discovery-dev-refinement-comment` (Senior Developer's part of one refinement round for one admitted item) loads `senior-developer.refinement-comment`
- Exclusion: a card for `delivery-dev-breakdown-plan` loads `senior-developer.breakdown-plan`, not this module
