# Architect: Route: Epic review requested (disabled)

## Trigger and prerequisites

Operations: `architect.epic-review.requested`.
Canonical contracts: `discovery-arch-epic-review`, `architect-epic-refinement-review-card`. **Disabled**: inactive.

## Behavior

Load nothing further and dispatch nothing.

## Result and recovery

`invalid_input:kind_disabled` with the Request ID to the immediate caller.

## Checks

- Positive: a filled card for `architect.epic-review.requested` loads `architect.epic-review-requested`
- Exclusion: a card for `discovery-arch-story-comment` loads `architect.advisory-story-preset`, not this module
