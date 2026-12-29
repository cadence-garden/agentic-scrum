# Architect: Direct request presets (caller-owned)

## Trigger and prerequisites

Operations: `architect.docs-maintain.requested`, `architect.spike-propose.requested`, `architect.story-comment.requested`, `architect.epic-review.requested`.
Selected only when this Assistant initiates its own Skill on a direct request, including a manual owner request received through the Gardener (recorded as provenance, not a third initiator kind). Fixed values in every preset: initiator kind `Assistant`, initiator and receiving owner this Assistant. Supplied per call: stable request identity, exact revisions, provenance, finite bounds and the immediate return.

## Behavior

Each preset supplies instance context only; the Skill's card defines the fields. - `arch-docs-maintain-direct-v1` → `role-docs-maintain` on `role-docs-maintain-card`: registry, interval, provenance (own decision or manual request via the Gardener), bounds, return; propose-only.
- `arch-spike-propose-direct-v1` → `discovery-arch-spike-propose` on `discovery-arch-spike-propose-card`: item, thread, comment authority, provenance, bounds, return. Not a refinement route.
- `arch-story-comment-direct-v1` → `discovery-arch-story-comment` on `discovery-arch-story-comment-card`: Story, thread, authority, provenance, bounds, return. Planned; not invited by refinement.
- `arch-epic-review-direct-v1` → `discovery-arch-epic-review` on `architect-epic-refinement-review-card`: **disabled** (inactive). When re-enabled: Epic and revision, children, architecture documentation, comment scope, finite bounds, immediate return. Never filled today.

## Result and recovery

One filled card for the selected Skill, recorded with its request ID before execution, or `invalid_input:kind_disabled` for the dormant Epic preset; other callers keep their own presets at their own callsites.

## Checks

- Positive: a filled card for `architect.docs-maintain.requested` loads `architect.direct-presets`
- Exclusion: a card for `discovery-arch-story-comment` loads `architect.advisory-story-preset`, not this module
