# Architect: Route: architecture docs maintenance requested

## Trigger and prerequisites

Operations: `architect.docs-maintain.requested`. Requires `docs-maintain`, `direct-presets`.
Selected by the assigned operation, not by source keywords alone. Canonical contracts: `role-docs-maintain`, `role-docs-maintain-card`. Not a refinement route.

## Behavior

Load only the docs-maintain Skill and its card; an unavailable contract stops this branch. Forward `role = architect` to Documentation Maintainer → `docs-role-maintain`.

## Result and recovery

Proposals only (propose-only), correlated to the Request ID.

## Checks

- Positive: a filled card for `architect.docs-maintain.requested` loads `architect.docs-maintain-requested`
- Exclusion: a card for `discovery-arch-story-comment` loads `architect.advisory-story-preset`, not this module
