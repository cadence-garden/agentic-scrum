# Senior Developer: PR Return response (`delivery-dev-pr-review-respond`)

## Trigger and prerequisites

Operations: `delivery-dev-pr-review-respond`.
Skill `delivery-dev-pr-review-respond`. A filled card on ticket `pr-return-response-card` ([local ticket](../../../skills/senior-developer/delivery-dev-pr-review-respond/ticket.md)) with stable request and callback identity, the caller, authority, exact input revisions, finite bounds and the return route. Callers: the `delivery-dev-story-ship` checkpoint when a PR Return arrives on `review-the-pr-card` (`pr_return`) from Peer Review `delivery-reviewer-pr-review`, this Assistant (`delivery-pr-return-v1`) or a manual request through the Gardener.

## Behavior

Follow [`delivery-dev-pr-review-respond`](../../../skills/senior-developer/delivery-dev-pr-review-respond/SKILL.md). Address each finding through `delivery-dev-story-implement` and `delivery-dev-pr-verify`, then hand the corrected package and thread replies to Publisher (`pr-return-republish-v1`).

## Result and recovery

Return the new head, a disposition per finding and the evidence to the reviewer under the original Request ID.

## Checks

- Positive: a filled card for `delivery-dev-pr-review-respond` (When Peer Review returns a PR, Senior Developer traces each finding to the reviewed revision, corrects or explains it, re-verifies, has Publisher republish the corrected package and thread replies, and returns the new head with per-finding dispositions to the reviewer) loads `senior-developer.pr-review-respond`
- Exclusion: a card for `delivery-dev-breakdown-plan` loads `senior-developer.breakdown-plan`, not this module
