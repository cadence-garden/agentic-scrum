# Technical Reviewer: Review one PR at its exact head (`delivery-reviewer-pr-review`)

## Trigger and prerequisites

Operations: `delivery-reviewer-pr-review`, `technical-reviewer.review.requested`.
One filled card `review-the-pr-card` with the PR attached: `pr`, `head_sha`, `profile`, `independence`, `bindings`, return destination and provenance; optional `scope`, `artifacts`, `delivery_handoff`, `continuation`; plus Request ID, caller preset, finite budget, attempt cap and fallback owner. Callers: Flow Peer Review through one installed profile variant; Senior Developer at Delivery `delivery-dev-story-ship` (`delivery-review-handoff-v1`); this Assistant for a direct or Gardener-routed manual request (*Review the PR · direct request*, provenance, no queue claim).

## Behavior

Follow [`delivery-reviewer-pr-review`](../../../skills/technical-reviewer/delivery-reviewer-pr-review/SKILL.md). Validate access, independence and the exact head; for a Delivery handoff compare the Ready-for-review readback SHA with the hosted head and checkpoint a mismatch. On re-review load the saved continuation and assess only changed code, affected dependencies and unresolved findings, keeping accepted conclusions. Assess the diff under shared PR rules (correctness, contracts, architecture, security, material performance risk, unit-test rubric). Verdict: changes only for substantiated blockers, approve with nonblocking recommendations otherwise, incomplete only for a material assessment gap. Submit through the owned decision Skills with `review-approve-v1` (card `approve-the-pr-card`) or `review-changes-v1` (card `request-pr-changes-card`) after re-reading the head; an existing decision on this head is kept without a no-op review. On changes requested send `review-pr-return-v1` to the Senior Developer at the Delivery `delivery-dev-story-ship` checkpoint and finish other independent tickets while waiting.

## Result and recovery

Return the `review-the-pr-card` OUT to the immediate caller: `outcome` (`approved`, `changes_requested`, `incomplete`, `stale_head`, `blocked`, `failed`), `reviewed_sha`, `reviewer` with independence evidence, `findings[]` with thread links, the `decision` receipt, `pr_return` correlation and `checkpoint`, correlated to the Request ID. Approval only exposes the PR to the separate merge process.

## Checks

- Positive: a filled card for `delivery-reviewer-pr-review` (Review one hosted pull request independently at the exact head SHA delivered in a filled Review the PR ticket) loads `technical-reviewer.review`
- Exclusion: a card for `delivery-reviewer-pr-approve` loads `technical-reviewer.approve`, not this module
