# Senior Developer: Repair an admitted implementation Bug

## Trigger and prerequisites

Operations: `senior-developer.bug-repair.requested`.
An admitted implementation Bug routed by Resolve Bugs or a delivery card, with the original observation, the exact revision it was seen on, the assigned host and scope, authority, finite bounds and the return route. During the description-only phase the owner and working assistant revise the backlog description and submit it for Verify through the separate Resolve Bugs route; this module starts only once Delivery admits implementation work.

## Behavior

When the assigned host and scope permit it, run the original scenario live end to end on the observed revision and record the baseline; implement the scoped fix through `delivery-dev-story-implement`; run the same scenario against the fix revision and verify locally through `delivery-dev-pr-verify`. Keep both observations, including a reproduction that did not succeed. Investigation stays within the Bug investigation contract `delivery-dev-bug-investigate`. Independent Verify belongs to QA or the deployment's verification owner, never to this role.

## Result and recovery

Return the Bug ID, the exact fix revision, the case, the baseline and fix observations and the local verification results for independent Verify, or the gap that stopped the live run.

## Checks

- Positive: a filled card for `senior-developer.bug-repair.requested` loads `senior-developer.bug-repair`
- Exclusion: a card for `delivery-dev-breakdown-plan` loads `senior-developer.breakdown-plan`, not this module
