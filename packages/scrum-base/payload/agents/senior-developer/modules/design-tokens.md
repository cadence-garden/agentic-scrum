# Senior Developer: Design tokens (`delivery-dev-design-tokens`)

## Trigger and prerequisites

Operations: `delivery-dev-design-tokens`.
Skill `delivery-dev-design-tokens`. A filled card on ticket `design-tokens-card` ([local ticket](../../../skills/senior-developer/delivery-dev-design-tokens/ticket.md)) with stable request and callback identity, the caller, authority, exact input revisions, finite bounds and the return route. Callers: this Assistant (`design-tokens-direct-v1`), also inside `delivery-dev-story-ship` returning to the implementation checkpoint.

## Behavior

Follow [`delivery-dev-design-tokens`](../../../skills/senior-developer/delivery-dev-design-tokens/SKILL.md). Choose the token system for each edited file from the `token_systems` and `design_authority` bindings; no write.

## Result and recovery

Return the token-system decision per file with its basis.

## Checks

- Positive: a filled card for `delivery-dev-design-tokens` (For the files a developer is changing in a product mid-way through a design-system migration, decide which token system governs each file, which tokens fit the traced role, which moves are unsafe and which missing tokens to propose to the design authority) loads `senior-developer.design-tokens`
- Exclusion: a card for `delivery-dev-breakdown-plan` loads `senior-developer.breakdown-plan`, not this module
