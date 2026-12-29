# Technical Reviewer: Submit a change request for the reviewed SHA (`delivery-reviewer-pr-changes-request`)

## Trigger and prerequisites

Operations: `delivery-reviewer-pr-changes-request`, `technical-reviewer.decision.requested`.
Card `request-pr-changes-card` filled with `review-changes-v1` while this Assistant runs `delivery-reviewer-pr-review` (same owner, inline), or for a Gardener-routed manual request to submit an already assessed decision: `pr`, `reviewed_sha`, `findings[]` (substantiated blockers on verified diff lines, existing threads to reuse), `summary`, `reviewer`, `bindings`, return destination and provenance, plus finite limits. No Flow calls it directly.

## Behavior

Follow [`delivery-reviewer-pr-changes-request`](../../../skills/technical-reviewer/delivery-reviewer-pr-changes-request/SKILL.md). Confirm substantiated blockers and reviewer independence for `reviewed_sha`; re-read the head and existing threads, return `stale_head` if the head moved and reuse threads instead of duplicating comments. Submit one change request for the exact SHA, code findings on verified lines and overall questions in the summary, through Publisher `review.submit` with a distinct reviewer identity, supplied to Publisher's learn request when missing, never submitted by this Assistant; read back the review and each thread. Never propose a missing Test Plan.

## Result and recovery

Return the `request-pr-changes-card` OUT to the suspended `delivery-reviewer-pr-review` checkpoint, which sends the PR Return to Delivery `delivery-dev-story-ship`: `outcome` (`changes_requested`, `stale_head`, `blocked`, `uncertain`, `failed`), review link, submitted SHA, `threads[]` per finding and, when uncertain, the reconciliation result and next owner.

## Checks

- Positive: a filled card for `delivery-reviewer-pr-changes-request` (Submit one change-request review for exactly the PR revision the Technical Reviewer assessed under Review the PR, with each blocking finding on a verified diff line and existing threads reused, and return the review and thread links so the PR Return can reach the author) loads `technical-reviewer.changes`
- Exclusion: a card for `delivery-reviewer-pr-approve` loads `technical-reviewer.approve`, not this module
