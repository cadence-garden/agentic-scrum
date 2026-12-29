# Senior Developer: Pre-publication verification (`delivery-dev-pr-verify`)

## Trigger and prerequisites

Operations: `delivery-dev-pr-verify`. Requires `verify-evidence-judgment-preset`.
Skill `delivery-dev-pr-verify`. A filled card on ticket `pre-publication-verification-card` ([local ticket](../../../skills/senior-developer/delivery-dev-pr-verify/ticket.md)) with stable request and callback identity, the caller, authority, exact input revisions, finite bounds and the return route. Selected only while this Assistant runs `delivery-dev-story-ship` or `delivery-dev-pr-review-respond` (`delivery-verify-v1`), or on a direct bounded request.

## Behavior

Follow [`delivery-dev-pr-verify`](../../../skills/senior-developer/delivery-dev-pr-verify/SKILL.md). Run the full Test Plan on the local revision. For the independent judgment (step 5), fill card `independent-evidence-judgment-card` ([local ticket](../../../skills/evidence-judge/delivery-evidence-judge-assess/ticket.md)) through the [evidence judgment preset](verify-evidence-judgment-preset.md) and send it to Evidence Judge for Skill `delivery-evidence-judge-assess`: verbatim criteria, raw evidence, the claimed mapping and the exact revision, never the diff, plan or rationale. Keep its verdict unchanged.

## Result and recovery

Return revision-specific results and the unchanged verdict table; a failed or unavailable judgment stops publication.

## Checks

- Positive: a filled card for `delivery-dev-pr-verify` (Senior Developer's internal helper that runs the full Test Plan against one exact local revision before any commit or PR, captures browser and command evidence, obtains independent evidence judgments and returns revision-specific results to the calling delivery Skill) loads `senior-developer.pr-verify`
- Exclusion: a card for `delivery-dev-breakdown-plan` loads `senior-developer.breakdown-plan`, not this module
