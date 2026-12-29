# Scrum GitHub board setup
Use [canonical taxonomy](cadence-resource:@cadence-garden/agentic-scrum/scrum-base:docs/scrum/platform/github-taxonomy.md) and the
[board preset](../../../.cadence/scrum/presets/github-board-preset.json), not a
suggested tab set. Record the selected source revision/section, preset selection,
actual field/type/label IDs and any explicit project override before mutations.
Required missing/conflicting mappings block dependent writes.

## Eight prescribed views
The complete ordered set is Bugs, Backlog, Spikes, Approved spikes, Epics,
Refinement, Planning, Needs attention. Preserve the preset's table layout, visible
fields, field order and exact membership predicates:

| View | Membership |
|---|---|
| Bugs | Open issue AND Bug |
| Backlog | `(is:open OR (sprint:@current OR sprint:@previous)) -work-type:Epic` |
| Spikes | All Spike items |
| Approved spikes | Spike AND Status In Progress |
| Epics | All Epic items |
| Refinement | `process/ready-for-refinement` |
| Planning | `process/ready-for-planning` |
| Needs attention | `process/needs-attention` |

Do not replace issue-open state with Todo, add status exclusions to label queues,
or infer All items/Discovery/Delivery tabs. Resolve the preset's field names to actual
identities. Mapped iteration must be named Sprint for the `sprint:` predicates;
a different name/filter needs an explicitly approved exact override. Preserve
confirmed manual overrides. An unexpected live tab is a conflict, not permission
to delete it. Verify the whole ordered tab set independently of per-view readback.

## Mandatory Backlog presentation
The effective Backlog grouping is by Sprint: current Sprint when present, previous
Sprint when present, then no-Sprint items, with no other groups. Captured empty
grouping is provenance, not the effective target or permission to disable grouping.
Use that effective target during verification and any staged replacement.
Preserve issue membership. Open items in another Sprint are an unresolved presentation
conflict; do not drop them to make grouping look correct. Report unavailable
observation/write controls as unsupported or unverified. No-Sprint/no-calendar state
is valid and does not authorize creating a calendar merely to populate display groups.

## Confirm calendar separately
For initial scheduling present start weekday, duration and first date. Proposed
defaults are Tuesday, 14 days, starting the most recent Tuesday in the user's local
calendar/timezone. Show resolved first and next dates and capture an explicit submitted
Accept defaults or conversational override before writing. Silence, timeout,
preselection and unverified blank Enter are not acceptance. Preserve an existing or
already confirmed schedule without asking again unless a change is requested.

## Staged replacement and readback
Use the selected [view execution contract](cadence-resource:@cadence-garden/assistant-base:docs/platform/project-views.md).
If the existing configuration cannot meet the prescribed set/order/presentation,
report the concrete conflict. A replacement requires explicitly approved exact scope,
replacement definitions and affected identities; preset selection alone does not
authorize retiring live views or losing custom data. Retain stable field/item identities,
issue memberships and confirmed overrides. Record durable intent before each mutation.
Apply only the admitted stages with fresh source/inventory guards; complete ordered
view/property/grouping readback is required before reporting success. Interrupted or
uncertain stages remain partial results; reconcile actual state before continuing.
Do not substitute a successful API response or synthetic source tests for verified
configuration. Unsupported ordering/grouping stays a capability gap, not a reason
to silently save a different board.

Use the selected [board executor](../../../scripts/scrum/github-board-preset.cjs)
and [staged replacement executor](../../../scripts/scrum/github-view-replacement.cjs)
for their admitted operations; unavailable prerequisites remain explicit gaps.
