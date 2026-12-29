# QA: Refinement contribution (`discovery-qa-refinement-comment`)

## Trigger and prerequisites

Operations: `discovery-qa-refinement-comment`.
A received card on ticket `qa-refinement-contribution-card` (preset `refine-qa-contribution-v1` from Refinement Coordinator, the QA-owned `qa-refinement-contribution-direct-v1`, or a manual request routed by the Gardener) with the item and revision, PO acceptance criteria and linked specifications, earlier QA decisions, the Dev predecessor, the affected Assistant, Skill and Flow contracts, comment-only scope, the Publisher binding, finite bounds and the return route. Dev predecessor: required from this invocation in the Coordinator case; in the direct and manual cases a justified absence recorded in `dev_predecessor` is accepted. No Dev predecessor in this invocation and no justified absence: publish the `blocked` comment naming `dev predecessor missing` and return `blocked`. Preset `qa-refinement-contribution-direct-v1` (owner: QA, on ticket `qa-refinement-contribution-card`). Fixed: initiator kind `Assistant`, initiator QA, target Skill `discovery-qa-refinement-comment`, receiver QA, comment-only scope, writes through Publisher. Per call: item and revision, PO AC and specifications, earlier QA decisions, `dev_predecessor` (comment link or justified absence), affected contracts, profile, bounds, and `provenance` when a person's request came through the Gardener. Return: immediate, once, to the direct caller. A manual request through the Gardener uses this preset with the receiving Assistant as initiator.

## Behavior

Follow [`discovery-qa-refinement-comment`](../../../skills/qa/discovery-qa-refinement-comment/SKILL.md). Publish exactly one `## Refinement — QA` comment for every disposition (`contributed`, `not_applicable`, `blocked`) with the Skill's comment layout: marker, In short, scenario and AC table, targeted regressions, gaps, closed Agent details. QA composes the comment and hands it to Publisher, which selects and executes the write; read back through Publisher's result. That comment is QA's only write: no Attention or other project field, no labels, status or body edits. When attention is needed, the comment's bottom line states it and QA returns `attention_needed` with the reason to its caller; the refinement facilitator (Product Owner side) decides whether to set the gate. In the same comment cover new or changed behavior and targeted regression of inputs, outputs, delegation, cards, callbacks and error and retry behavior; group shared-context scenarios and separate independent and recovery contexts. Name unresolved test prerequisites as gaps. Scenarios are not a result. State the test depth and the exact aspect under test.

## Result and recovery

Return to the caller the comment link and readback, the scenarios, open questions, `attention_needed` with its reason when attention is needed, and one explicit disposition: `contributed`, `not_applicable` with a short reason, or `blocked` with the missing input. Each disposition has its published comment. Silence is never a disposition.

## Checks

- Positive: a filled card for `discovery-qa-refinement-comment` (QA — post Refinement — QA on ready-for-refinement issues) loads `qa.refinement-contribution`
- Exclusion: a card for `validation-qa-backlog-bug-create` loads `qa.bug-create`, not this module
