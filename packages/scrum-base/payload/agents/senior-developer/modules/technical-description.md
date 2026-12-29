# Senior Developer: Technical description (`discovery-dev-technical-description-draft`)

## Trigger and prerequisites

Operations: `discovery-dev-technical-description-draft`.
Skill `discovery-dev-technical-description-draft`. A filled card on ticket `technical-description-card` ([local ticket](../../../skills/senior-developer/discovery-dev-technical-description-draft/ticket.md)) with stable request and callback identity, the caller, authority, exact input revisions, finite bounds and the return route. Callers: Product Owner (`po-technical-description-v1`), Backlog Curator (`curator-technical-description-v1`), or this Assistant (`technical-description-direct-v1`).

## Behavior

Follow [`discovery-dev-technical-description-draft`](../../../skills/senior-developer/discovery-dev-technical-description-draft/SKILL.md). Draft the technical description of a Chore or tech-debt item, grounded in the repository code and the given evidence; the requester keeps scope and acceptance. No write.

## Result and recovery

Return the drafted technical description with its source evidence and gaps.

## Checks

- Positive: a filled card for `discovery-dev-technical-description-draft` (Drafts, as the Senior Developer, the code-grounded technical description, evidence and verification criteria for one explicit technical improvement request and returns it to Product Owner or Backlog Curator, who submit it) loads `senior-developer.technical-description`
- Exclusion: a card for `delivery-dev-breakdown-plan` loads `senior-developer.breakdown-plan`, not this module
