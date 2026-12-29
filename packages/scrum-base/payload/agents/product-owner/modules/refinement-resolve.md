# Product Owner: Refinement resolution (`discovery-po-meeting-refinement-resolve`)

## Trigger and prerequisites

Operations: `discovery-po-meeting-refinement-resolve`.
Skill `discovery-po-meeting-refinement-resolve`, ticket `po-refinement-resolution-card`. A ticket comes from Refinement Coordinator (`refine-po-resolution-v1`), from this role (`po-refinement-resolution-direct-v1`) or as a manual request recorded as provenance.

## Behavior

Follow [`discovery-po-meeting-refinement-resolve`](../../../skills/product-owner/discovery-po-meeting-refinement-resolve/SKILL.md) with its [ticket](../../../skills/product-owner/discovery-po-meeting-refinement-resolve/ticket.md): validate the ticket, check every disposition first, read the summary and contributor comments, decide accept, revise or defer, compose the resolution comment, Planning handoff label and authorized field values for Publisher, and send a revise body change to Backlog Curator with `po-refine-issue-update-v1`.

## Result and recovery

`accept`, `revise`, `defer`, `blocked_incomplete` (pending contributor named) or `blocked` (missing field named), with the comment link and read-back, label and field outcomes and the next owner.

## Checks

- Positive: a filled card for `discovery-po-meeting-refinement-resolve` (Product Owner decides accept, revise or defer for one refined item once every expected contributor has given an explicit disposition, and composes the resolution for Publisher) loads `product-owner.refinement-resolve`
- Exclusion: a card for `product-owner.coordinate.requested` loads `product-owner.coordinate`, not this module
