# Architect: Architecture Spike proposal (`discovery-arch-spike-propose`)

## Trigger and prerequisites

Operations: `discovery-arch-spike-propose`. Requires `publisher-writes-preset`.
Skill `discovery-arch-spike-propose`: steps defined; the source catalog still marks it `planned`; direct requests only, not a refinement route. A filled card on ticket `discovery-arch-spike-propose-card` ([local ticket](../../../skills/architect/discovery-arch-spike-propose/ticket.md)) with one `item_ref` with revision and complete thread, `comment_authority`, `process_profile`, `return_destination`, `provenance` and finite `bounds`. Only caller: this Assistant (`arch-spike-propose-direct-v1`), including a manual request through the Gardener recorded as provenance.

## Behavior

Follow [`discovery-arch-spike-propose`](../../../skills/architect/discovery-arch-spike-propose/SKILL.md). Check integrity (item exists, readable, open, one per card, not claimed). Read the item and thread and decide whether a material architecture unknown blocks a decision that cannot be made from the item, thread and supplied design. Per unknown, shape the blocked decision, the Spike question, the evidence target, affected components, a suggested time box and the investigating role (Dev for technical investigation); reference an open Spike on the same unknown instead of duplicating it. When comment authority is given, compose one advisory summary and hand it to Publisher through the [Publisher writes preset](publisher-writes-preset.md). Never create the Spike, change a status or select items.

## Result and recovery

Return `proposal` (or `no_material_unknown`), `comment_ref` (Publisher receipt, else null) and `invalid[]` to the immediate caller. Creating the proposed Spike is the caller's separate decision through Backlog Curator on `po-backlog-delegate-publisher-issue-create`.

## Checks

- Positive: a filled card for `discovery-arch-spike-propose` (For one item, name any material architecture unknown and propose a Spike question with its evidence target, optionally as one advisory comment through Publisher) loads `architect.spike-propose`
- Exclusion: a card for `discovery-arch-story-comment` loads `architect.advisory-story-preset`, not this module
