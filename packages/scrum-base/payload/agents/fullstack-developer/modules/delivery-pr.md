# Fullstack Developer: Owned Delivery PR

## Trigger and prerequisites

Operations: `fullstack-developer.delivery-pr.assigned`.
Senior Developer's confirmed assignment of one Delivery PR under with the accepted package, issue, repository, base, head SHA and return chat, or a request to contribute to a PR another developer owns.

## Behavior

For a PR it owns: send the accepted package with a request card to Publisher, which runs publication-execute (context `development-ship`, Senior Developer's preset `delivery-draft-publish-v1`), naming the issue, repository, base, head SHA and return chat. When the matching callback card arrives, inspect the hosted PR and its Test Plan at the current head and settle any gap with Publisher. Then have the PR marked Ready for review through Publisher and read back that its state is Ready for review at the same SHA. Track every PR on its own; on a retry, first reconcile the receipts already held so nothing is published twice. For a contribution to a PR another developer owns, publish nothing: hand the changes and evidence back to that PR's assigned owner.

## Result and recovery

Return the PR link, the verified state and head SHA, Test Plan and evidence links, or the open items, to Senior Developer; for a contribution, the changes and evidence sent to the PR's owner.

## Checks

- Positive: a filled card for `fullstack-developer.delivery-pr.assigned` loads `fullstack-developer.delivery-pr`
- Exclusion: a card for `fullstack-developer.assignment.requested` loads `fullstack-developer.cross-stack-assignment`, not this module
