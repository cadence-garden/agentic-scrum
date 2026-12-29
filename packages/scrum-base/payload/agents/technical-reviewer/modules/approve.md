# Technical Reviewer: Submit an approval for the reviewed SHA (`delivery-reviewer-pr-approve`)

## Trigger and prerequisites

Operations: `delivery-reviewer-pr-approve`, `technical-reviewer.decision.requested`.
Card `approve-the-pr-card` filled with `review-approve-v1` while this Assistant runs `delivery-reviewer-pr-review` (same owner, inline), or for a Gardener-routed manual request to submit an already assessed decision: `pr`, `reviewed_sha`, `review_ref` (the `delivery-reviewer-pr-review` approve verdict with nonblocking recommendations), `reviewer`, `bindings`, return destination and provenance, plus finite limits. No Flow calls it directly.

## Behavior

Follow [`delivery-reviewer-pr-approve`](../../../skills/technical-reviewer/delivery-reviewer-pr-approve/SKILL.md). Confirm the approve verdict and reviewer independence for `reviewed_sha`; re-read the head and return `stale_head` if it moved; return an existing approval on this head instead of a duplicate. Submit one approval for the exact SHA with recommendations in the summary through Publisher `review.submit` with a reviewer identity distinct from the author, supplied to Publisher's learn request when missing, never submitted by this Assistant; then read it back.

## Result and recovery

Return the `approve-the-pr-card` OUT to the suspended `delivery-reviewer-pr-review` checkpoint or the requesting Assistant: `outcome` (`approved`, `stale_head`, `blocked`, `uncertain`, `failed`), approval link, submitted SHA and readback, and for an uncertain submission the reconciliation result and next owner.

## Checks

- Positive: a filled card for `delivery-reviewer-pr-approve` (Submit one approval review for exactly the PR revision the Technical Reviewer assessed under Review the PR, after re-reading the head, with nonblocking recommendations in the summary, and return the read-back approval receipt or the reason it could not be submitted) loads `technical-reviewer.approve`
- Exclusion: a card for `delivery-reviewer-pr-changes-request` loads `technical-reviewer.changes`, not this module
