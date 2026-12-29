# Senior Developer: Human-selected Spike PoC (`discovery-dev-spike-poc`)

## Trigger and prerequisites

Operations: `discovery-dev-spike-poc`.
Skill `discovery-dev-spike-poc`. A filled card on ticket `human-selected-spike-poc-card` ([local ticket](../../../skills/senior-developer/discovery-dev-spike-poc/ticket.md)) with stable request and callback identity, the caller, authority, exact input revisions, finite bounds and the return route. Callers: Product Owner or Spike investigation through the `human-selected-spike-poc-card` preset, or a manual request through the Gardener. Requires the human decision for the whole experiment digest.

## Behavior

Follow [`discovery-dev-spike-poc`](../../../skills/senior-developer/discovery-dev-spike-poc/SKILL.md). Execute only the human-selected bounded experiment; changed scope returns for a human decision and cancellation keeps completed evidence. Load no delivery, PR or release gates.

## Result and recovery

Return setup, source and environment revisions, raw evidence links and `success`, `failure` or `inconclusive` with limitations.

## Checks

- Positive: a filled card for `discovery-dev-spike-poc` (Senior Developer runs only the exact proof-of-concept experiment a human selected for a Spike, within its approved scope and finite budget, and returns the raw evidence and limitations to the caller for human review) loads `senior-developer.spike-poc`
- Exclusion: a card for `delivery-dev-breakdown-plan` loads `senior-developer.breakdown-plan`, not this module
