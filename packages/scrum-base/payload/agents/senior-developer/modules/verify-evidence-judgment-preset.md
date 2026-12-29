# Senior Developer: Evidence judgment preset `verify-evidence-judgment-v1` (caller-owned)

## Trigger and prerequisites

Operations: `delivery-dev-pr-verify`.
Selected only at step 5 of Pre-publication verification `delivery-dev-pr-verify`, while this Assistant runs it on card `pre-publication-verification-card` for Story delivery `delivery-dev-story-ship` or PR Return response `delivery-dev-pr-review-respond`: the first run, after each repair and every re-verification. Receiver: Evidence Judge; target Skill [`delivery-evidence-judge-assess`](../../../skills/evidence-judge/delivery-evidence-judge-assess/SKILL.md); card `independent-evidence-judgment-card`.

## Behavior

`verify-evidence-judgment-v1` fills the card with instance context only; the card defines the fields. - Fixed: initiator kind `Assistant`, initiator Senior Developer; target Skill `delivery-evidence-judge-assess`; receiving owner Evidence Judge; upstream card `pre-publication-verification-card` (the suspended verification step); scope read-only.
- Per call, from the current `delivery-dev-pr-verify` run: stable request ID and the upstream `pre-publication-verification-card` request ID, run and step; `criteria[]` word for word from the Test Plan; raw `evidence[]` with capture references; `claimed_mapping`; the exact `revision` (working-tree fingerprint); `provenance` (a manual request records the owner's request via the Gardener); finite `bounds` (budget and attempt cap); `return_destination` = the suspended `delivery-dev-pr-verify` step with its correlation.
- Never attached: the diff, the plan or the implementation rationale.

## Result and recovery

One filled card recorded with its Request ID before dispatch. The OUT (`judged`, `blocked` or `failed`, with `verdicts[]`, `missing_proof[]`, `contradictions[]`, `counts`, `coverage` and `biasing_input_reported`) returns unchanged to the suspended `delivery-dev-pr-verify` step; `blocked` means complete the card and resend, `failed` stops publication with a verification gap.

## Checks

- Positive: a filled card for `delivery-dev-pr-verify` (Senior Developer's internal helper that runs the full Test Plan against one exact local revision before any commit or PR, captures browser and command evidence, obtains independent evidence judgments and returns revision-specific results to the calling delivery Skill) loads `senior-developer.verify-evidence-judgment-preset`
- Exclusion: a card for `delivery-dev-breakdown-plan` loads `senior-developer.breakdown-plan`, not this module
