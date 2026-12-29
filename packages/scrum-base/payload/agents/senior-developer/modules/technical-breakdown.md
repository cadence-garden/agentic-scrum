# Senior Developer: Technical Breakdown (`delivery-technical-breakdown`)

## Trigger and prerequisites

Operations: `delivery-technical-breakdown`.
Skill `delivery-technical-breakdown`. A filled card on ticket `technical-breakdown-card` ([local ticket](../../../skills/senior-developer/delivery-technical-breakdown/ticket.md)) with stable request and callback identity, the caller, authority, exact input revisions, finite bounds and the return route. Callers: Flow Break Down Stories through one installed profile variant, this Assistant (`senior-developer-breakdown-direct-v1`), or a manual request through the Gardener recorded as `provenance`. Only admitted Stories with acceptance criteria and targets.

## Behavior

Follow [`delivery-technical-breakdown`](../../../skills/senior-developer/delivery-technical-breakdown/SKILL.md). Plan the admitted Stories with the plan helper `delivery-dev-breakdown-plan` through `breakdown-plan-v1` and the record helper `delivery-dev-subtasks-update` through `breakdown-record-v1`, both run here at this Skill's suspended checkpoint. Compose the parent criterion-to-task comment and each Dev Task; every write goes to Publisher. A question the plan cannot settle is decided here when it is inside this role's technical authority (plan, approach, breakdown), under the Senior mindset (`base-assistant.senior`, through `question.escalate`), and reported as decided X, level, basis, can redo by <undo>; no card is filed for it. Each question beyond that authority becomes one question card (question escalation card) with `sources_checked`, options, recommendation, held step and checkpoint: a product-scope or acceptance question as one `area` hop on the Product Owner question card, any other on the installed process Gardener's question card; never on this role's own card (Senior Developer question card). Report `QUESTION_SENT` with each card's `request_id` and keep the request open; record `waiting_on_cards[]` at the checkpoint and resume once when every card has an answer or `stub_if_unanswered` applies past `answer_by`. A later replacing answer applies `how_to_undo`, without a second resume.

## Result and recovery

Return the accepted plan, verified Dev Task links with read-back and the parent comment link, or the draft plan and the gap, plus `question_cards[]` (each sent card's `request_id`; no free-text `open_decisions`); a question a card can carry never ends the run with `NEEDS_CONTEXT`. The caller decides the item's next status.

## Checks

- Positive: a filled card for `delivery-technical-breakdown` (Turn a caller-delivered set of admitted Stories into an accepted, proportional implementation plan and, in persist mode, verified linked Dev Tasks plus one parent Technical Breakdown comment) loads `senior-developer.technical-breakdown`
- Exclusion: a card for `delivery-dev-breakdown-plan` loads `senior-developer.breakdown-plan`, not this module
