# Process Gardener: Caller-owned presets for docs-agent-maintain

## Trigger and prerequisites

Operations: `docs-agent-maintain`.
Selected while docs-agent-maintain runs, or on a direct or manual request through the Gardener.

## Behavior

- `docs-agent-maintain-direct-v1`: initiator kind `Assistant`, initiator and receiving owner this Assistant, target `docs-agent-maintain` on card `docs-agent-maintain-card`; per call the selected roles, registries, interval, optional context, scope and bounds; a manual request is recorded as `provenance`.
- `docs-agent-role-step-v1`: fills the admitted role entry's own card (for example `dev-docs-maintain` on `role-docs-maintain-card`) with that role's registry, interval, optional context and its share of the bounds, and sends it to the entry's owner.
- `docs-agent-po-v1`: for the Product Owner role, fills card `role-docs-maintain-card` for `po-docs-maintain` (Skill `role-docs-maintain`) and sends it to Documentation Maintainer.

## Result and recovery

One filled card per role, recorded with its Request ID before dispatch; each entry's result returns unchanged to the running docs-agent-maintain step.

## Checks

- Positive: docs-agent-maintain sending one admitted role its card loads `process-gardener.docs-agent-presets`
- Exclusion: a greeting or a route to another owner loads no preset module
