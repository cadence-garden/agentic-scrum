# Scrum setup requirements

Apply the entry guard ([entry](entry.md)) first.

Resolve shared project/source/runtime prerequisites through [shared setup](cadence-resource:@cadence-garden/assistant-base:TERRAFORMING.md), then configure only the requested Scrum capabilities. Project values and
access evidence stay in the consumer workspace; preserve existing user additions.

An installed selected Plant supplies shared conduct, role definitions and task
contracts directly through `resolveConduct`, `resolveRole` and `resolveContext`
with the consumer root. Do not require generated role wrappers or empty
configuration for a clean consumer. Preserve and resolve actual scoped additions
as the final layer; request only bindings needed by the selected operation.
Native host adapters are a separate explicit opt-in.

| Selected operation | Scrum requirement |
|---|---|
| Tracker-backed Scrum work | Confirm profile, scoped repository/account, logical types and lifecycle/status permissions |
| Refinement | Configured ordered refinement queue, complete discussion reads, attention gate and Dev/QA/PO contribution availability |
| Refinement estimate | Existing supported Story Points field is optional; eligible functional-Story estimate remains in comments |
| Technical Breakdown or Ship | Verified admitted-delivery selection, current-user scope, declared Dev child representation and engineering admission |
| GitHub labels and fields | [Labels/fields](platform/github-taxonomy.md) |
| Role enabling | Configure only selected roles and actual runtime dispatch; definitions do not activate roles |

Use [process requirements](../../schemas/scrum-policy.schema.yaml) as declarations,
not proof of a configured board. Verify concrete field IDs. Missing supported
provisioning requires an operator action, never invented tracker state. [Policy](policy.md), [refinement](tasks/refinement.md) and
[engineering](tasks/engineering.md) define operation-specific gates.

## Gardener execution prerequisite

Use a published `@cadence-garden/gardener` version at least `0.1.8`.
Confirm the deployed version and registry lock integrity before running Scrum tasks.

After installing the exact chosen versions, run the consumer's
`npm run gardener -- skills`, then `npm run gardener -- route "delivery-dev-story-ship"`
and `npm run gardener -- context delivery-dev-story-ship`. Verify the selected
context command succeeds and includes the applicable Scrum task policy. Apply the
[execution contract](cadence-resource:@cadence-garden/assistant-base:AGENTS.md).

For GitHub setup/reconciliation use [labels/fields](platform/github-taxonomy.md); board
views are supplied by the composing process package.
