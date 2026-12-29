# Architect: Epic refinement review (`discovery-arch-epic-review`, disabled)

## Trigger and prerequisites

Operations: `discovery-arch-epic-review`.
Skill `discovery-arch-epic-review`, ticket `architect-epic-refinement-review-card` ([local ticket](../../../skills/architect/discovery-arch-epic-review/ticket.md)). **Inactive.** No caller is active: the Refinement Coordinator case `refine-arch-review-v1` is disabled, and the direct preset `arch-epic-review-direct-v1` and manual requests are dormant.

## Behavior

Kept as a definition for re-enablement only. Return any ticket for this Skill untouched as `invalid_input:kind_disabled`; post no comment and send nothing to Publisher or Backlog Curator. The [Skill definition](../../../skills/architect/discovery-arch-epic-review/SKILL.md) describes the mandatory disposition (`contributed`, `not_applicable`, `blocked`) and steps that apply only after the owner re-enables Architect in refinement and the Skill is activated; until then they are never executed.

## Result and recovery

`invalid_input:kind_disabled` with the Request ID and the reason (Architect inactive) to the immediate caller; no effects.

## Checks

- Positive: a filled card for `discovery-arch-epic-review` (Advisory, comment-only architecture review of one Epic) loads `architect.epic-review`
- Exclusion: a card for `discovery-arch-story-comment` loads `architect.advisory-story-preset`, not this module
