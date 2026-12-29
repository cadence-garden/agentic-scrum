# Implementation Planner: Propose implementation subtasks for one Story (`delivery-planner-story-breakdown`)

## Trigger and prerequisites

Operations: `delivery-planner-story-breakdown`, `implementation-planner.breakdown.requested`.
One filled card `story-breakdown-card` with `story_ref` (one repository-qualified Story at its current revision), `acceptance_criteria`, optional `comment_binding`, `bounds`, `return_destination` and `provenance`, plus Request ID and preset. Caller: this Assistant through `story-breakdown-direct-v1` on a Senior Developer assignment or a Gardener-routed manual request.

## Behavior

Follow [`delivery-planner-story-breakdown`](../../../skills/implementation-planner/delivery-planner-story-breakdown/SKILL.md). Check input integrity only, read the Story and its comments when needed, and propose one subtask per independently verifiable piece of work with the criteria it serves, the area when the supplied design names it, its done check and its prerequisites; mark parallel work, list uncovered criteria and flag a Story at 8 SP or the profile's threshold for a split. Create nothing. Only when the card authorizes it, compose one advisory summary comment and hand it to Publisher through the Publisher route, reconciling an existing comment first.

## Result and recovery

Return the `story-breakdown-card` OUT to the immediate caller: `outcome` (`advised`, `blocked` or `invalid_input:<reason>`), ordered `proposed_subtasks[]`, `gaps[]` and `comment_ref` or null, correlated to the Request ID.

## Checks

- Positive: a filled card for `delivery-planner-story-breakdown` (Propose implementation subtasks for the one Story delivered in a filled Story breakdown ticket) loads `implementation-planner.story-breakdown`
- Exclusion: a card for `planner-docs-maintain` loads `implementation-planner.docs-maintain`, not this module
