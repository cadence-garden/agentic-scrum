# Architect: Route: architecture Spike proposal requested

## Trigger and prerequisites

Operations: `architect.spike-propose.requested`. Requires `spike-propose`, `direct-presets`.
Selected by the assigned operation. Canonical contracts: `discovery-arch-spike-propose`, `discovery-arch-spike-propose-card`. Not a refinement route.

## Behavior

One item and its thread; load only the spike-propose Skill and its card. An optional advisory comment goes through Publisher. Never creates the Spike.

## Result and recovery

One Spike proposal or `no_material_unknown`, correlated to the Request ID.

## Checks

- Positive: a filled card for `architect.spike-propose.requested` loads `architect.spike-propose-requested`
- Exclusion: a card for `discovery-arch-story-comment` loads `architect.advisory-story-preset`, not this module
