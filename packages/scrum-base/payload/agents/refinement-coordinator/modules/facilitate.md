# Refinement Coordinator: Contribution facilitation (`discovery-po-meeting-refinement-facilitate`)

## Trigger and prerequisites

Operations: `discovery-po-meeting-refinement-facilitate`.
Reached only while this Assistant runs `discovery-meeting-refinement-hold`, through the same-owner preset `refine-facilitate-internal-v1` on ticket `refinement-contribution-coordination-card`, or from one manual request routed by the Gardener. The card carries the admitted issues with revisions and current comments, the expected contributors (Dev and QA always), the estimate policy and whether a Story Points field exists, the publication binding and the `discovery-meeting-refinement-hold` checkpoint. Missing round input returns `blocked` with the missing field.

## Behavior

Follow [`discovery-po-meeting-refinement-facilitate`](../../../skills/refinement-coordinator/discovery-po-meeting-refinement-facilitate/SKILL.md). Send `refine-dev-contribution-v1` to Senior Developer (Skill `discovery-dev-refinement-comment`, card `dev-refinement-contribution-card`), then `refine-qa-contribution-v1` to QA (Skill `discovery-qa-refinement-comment`, card `qa-refinement-contribution-card`) with the Dev predecessor. Record `contributed`, `not_applicable` with a reason or `blocked` with the missing input from each; silence past the bound is `missing_response` and keeps the item `incomplete`. Verify issue type and estimate eligibility (Story Points only for a confirmed functional Story, never clearing an existing value), merge questions, and hand the summary comment and the eligible Story Points value to Publisher.

## Result and recovery

Return to the `discovery-meeting-refinement-hold` checkpoint per issue: the disposition set, `facilitated`, `incomplete` (pending contributor named), `blocked` or `skipped`, the summary link and read-back, the estimate and Story Points outcome, and the merged open questions. An incomplete item never goes to Product Owner resolution.

## Checks

- Positive: a filled card for `discovery-po-meeting-refinement-facilitate` (Facilitate one admitted refinement round for the Refinement Skill) loads `refinement-coordinator.facilitate`
- Exclusion: a card for `discovery-backlog-questions-resolve` loads `refinement-coordinator.questions`, not this module
