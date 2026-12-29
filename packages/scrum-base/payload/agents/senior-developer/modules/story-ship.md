# Senior Developer: Story delivery (`delivery-dev-story-ship`)

## Trigger and prerequisites

Operations: `delivery-dev-story-ship`.
Skill `delivery-dev-story-ship`. A filled card on ticket `story-delivery-card` ([local ticket](../../../skills/senior-developer/delivery-dev-story-ship/ticket.md)) with stable request and callback identity, the caller, authority, exact input revisions, finite bounds and the return route. Callers: Flow Implement Stories through one installed profile variant, this Assistant (`senior-developer-delivery-direct-v1`), or a manual request through the Gardener recorded as `provenance`. Only admitted `Delivery / Ready` items with met prerequisites.

## Behavior

Follow [`delivery-dev-story-ship`](../../../skills/senior-developer/delivery-dev-story-ship/SKILL.md). Implement through `delivery-dev-story-implement` (`delivery-implement-v1`), verify the local revision through `delivery-dev-pr-verify` (`delivery-verify-v1`), hand the accepted PR package to Publisher with `publication-execute` on `publication-execute-card` (`delivery-draft-publish-v1`), inspect the hosted PR and Test Plan at its current head; after verification passes and the Evidence Judge accepts, ask Publisher for `pr-ready-for-review` at the verified head and read back that it is not a draft, then hand it to Technical Reviewer with card `review-the-pr-card` for Peer Review `delivery-reviewer-pr-review` (`delivery-review-handoff-v1`). Select design tokens `delivery-dev-design-tokens` and release-line port `delivery-dev-release-line-port` only when the item needs them. Keep the checkpoint while a callback or PR Return is pending.

## Result and recovery

Return each PR Ready for review at its verified head with Test Plan, evidence and links, or the draft checkpoint with outstanding items and next owner, correlated to the Request ID. If `pr-ready-for-review` is unavailable, return `blocked` with that reason, never a silent draft.

## Checks

- Positive: a filled card for `delivery-dev-story-ship` (Take admitted delivery items to verified pull requests marked Ready for review) loads `senior-developer.story-ship`
- Exclusion: a card for `delivery-dev-breakdown-plan` loads `senior-developer.breakdown-plan`, not this module
