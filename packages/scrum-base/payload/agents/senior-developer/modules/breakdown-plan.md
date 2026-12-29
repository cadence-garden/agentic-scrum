# Senior Developer: Engineering plan (`delivery-dev-breakdown-plan`)

## Trigger and prerequisites

Operations: `delivery-dev-breakdown-plan`.
Skill `delivery-dev-breakdown-plan`. A filled card on ticket `engineering-plan-card` ([local ticket](../../../skills/senior-developer/delivery-dev-breakdown-plan/ticket.md)) with stable request and callback identity, the caller, authority, exact input revisions, finite bounds and the return route. Selected only while this Assistant runs `delivery-technical-breakdown` (`breakdown-plan-v1`), or on a direct bounded request.

## Behavior

Follow [`delivery-dev-breakdown-plan`](../../../skills/senior-developer/delivery-dev-breakdown-plan/SKILL.md). Prepare the proportional plan with per-task scope and criteria coverage; no write.

## Result and recovery

Return the plan to the suspended Technical Breakdown checkpoint.

## Checks

- Positive: a filled card for `delivery-dev-breakdown-plan` (Build a proportional engineering plan for caller-admitted scope (targets, ordered steps, risks, acceptance checks) and state, for each proposed Dev Task, what it includes, what it excludes and which parent criteria it owns) loads `senior-developer.breakdown-plan`
- Exclusion: a card for `delivery-dev-subtasks-update` loads `senior-developer.breakdown-record`, not this module
