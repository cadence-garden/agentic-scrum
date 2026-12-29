# Scrum GitHub labels and fields
Use the prescribed presets for the selected repository and board. Confirm scope,
actual identities and write authority separately; package installation proves none
of them. Board views and presentation belong to the composing process package.

## Canonical labels
[Label preset](../../../.cadence/scrum/presets/github-label-preset.json) defines six
mandatory labels with exact colors and recorded descriptions:
`area/meeting-notes`, `area/spec`, `process/needs-attention`,
`process/ready-for-dev`, `process/ready-for-planning`, `process/ready-for-refinement`.
Hex case is equivalent; random colors or invented descriptions are not accepted.
`process/needs-attention` is the label form of the attention gate, used only where the
binding sets no Attention field. `area/meeting-notes` is kept for a deployment that
represents Meeting Notes as Doc rather than as its own type.
Every system label has a meaningful description in this preset. Apply the same
description in each repository; an empty description is metadata drift. Document
area labels describe content categories, while Work type carries classification.
Attention requires human review before automation progresses, and readiness labels
retain their distinct adopted workflow gates. Complete descriptions without
changing the approved reference colors or interpreting a label as work completion.
The readiness gates remain distinct; preserve `process/ready-for-dev` until the
consumer explicitly adopts planning-readiness bindings.

Rename the recorded `meeting-notes` or `process/meeting-notes` intake alias in place
to `area/meeting-notes`, preserving label identity and assignments. A collision with
an existing canonical label is unresolved; do not create duplicates or discard
memberships. Inspect all pages and keep failed/denied reads distinct from absence.
Preserve unrelated custom labels. Default-label cleanup requires separately explicit
scope and usage inspection; unfamiliar labels are not automatically defaults.
Verify every repository independently, including exact metadata and retained identity.
A matching rerun writes nothing; lost/partial responses require state reconciliation.

## Canonical fields
The composing package's Work type preset
defines the Single Select field `Work type`, filter key `work-type` and options
Doc, Spike, Epic, Story, Chore, Task, Bug, Meeting Notes, Transcript with exact
order/colors/descriptions.
Bind real field/option IDs. Existing Type/Kind aliases require an explicit binding;
incompatible or duplicate classifications remain conflicts. Preserve compatible
field and option IDs while reconciling the canonical metadata. Unknown custom
options require a decision, not deletion.

The profile's `user_story` has `plco_class: story`, so the recorded `User Story`
option synonym may normalize to `Story` while retaining its existing option ID.
A Story and User Story collision, or an unknown meaning such as Feature, remains
a conflict requiring a scoped decision.

The composing package's board preset defines canonical Status options and SP as
NUMBER. Field positions and any timebox calendar are separate checkpoints. Native repository Issue Types do not replace this board
classification. Do not duplicate Work type as labels. A type-label fallback needs
proved classification-capability absence and an explicitly approved mapping;
failed or inaccessible reads do not establish absence.

Item classification requires separately authorized writes and verified board
membership/value. Remove redundant type labels only after every affected board
binding/filter is verified or migrated, not after one board value is saved.
Preserve unrelated fields, options and project-item state. Use the selected
[tracker contract](cadence-resource:@cadence-garden/assistant-base:schemas/tracker.schema.yaml)
and [view execution contract](cadence-resource:@cadence-garden/assistant-base:docs/platform/project-views.md).

## Selected execution references
Use the [label executor](../../../scripts/scrum/github-label-preset.cjs) (field and
Work type executors come with the composing package's board preset)
for the approved operation, with actual source/bindings, scoped authority and readback.
