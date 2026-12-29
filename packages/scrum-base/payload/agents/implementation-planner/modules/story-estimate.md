# Implementation Planner: Propose an estimate for one Story or subtask (`delivery-planner-story-estimate`)

## Trigger and prerequisites

Operations: `delivery-planner-story-estimate`, `implementation-planner.estimate.requested`.
One filled card `story-estimate-card` with `item_ref` (one Story or subtask at its current revision), `scope_evidence`, optional `comment_binding`, `bounds`, `return_destination` and `provenance`, plus Request ID and preset. Caller: this Assistant through `story-estimate-direct-v1` on a Senior Developer assignment or a Gardener-routed manual request.

## Behavior

Follow [`delivery-planner-story-estimate`](../../../skills/implementation-planner/delivery-planner-story-estimate/SKILL.md). Check input integrity only and read the item. Propose Story Points on 1, 2, 3, 5, 8 only for a confirmed functional User Story; any other or unclear type returns `no_sp:<type>`; a subtask gets a relative effort note against its parent. Record assumptions, evidence used and the main uncertainty, flag 8 SP for a split, and write no field. Only when the card authorizes it, compose one advisory comment and hand it to Publisher.

## Result and recovery

Return the `story-estimate-card` OUT to the immediate caller: `outcome` (`advised`, `no_sp:<type>`, `blocked` or `invalid_input:<reason>`), `estimate` with unit or null with reason, `assumptions[]` and `comment_ref` or null, correlated to the Request ID.

## Checks

- Positive: a filled card for `delivery-planner-story-estimate` (Propose an estimate for the one Story or subtask delivered in a filled Story estimate ticket) loads `implementation-planner.story-estimate`
- Exclusion: a card for `planner-docs-maintain` loads `implementation-planner.docs-maintain`, not this module
