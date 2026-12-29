---
name: break-down-stories-scrum
description: Scrum variant of Break Down Stories that forms the set of current-sprint issues assigned to the operator with no Dev task yet, sends it to the Senior Developer and returns one linked Dev task link per issue; started manually by the owner.
status: active
---

Issue: Break Down Stories · Scrum · Parent: Break Down Stories (skills/flows/break-down-stories) · Entry: Senior Developer

# Break Down Stories · Scrum

Profile wrapper of `Delivery · Break Down Stories` (agreed path `skills/flows/break-down-stories`). The parent keeps claims, the breakdown ticket preset, return acceptance, completion and recovery; this file adds only the Scrum issue set, output shape and manual launch. Selecting this binding starts no other Flow. Standard: Flow standard.

## Purpose and trigger

**Outcome.** Every selected issue gets exactly one linked Development Task with a first, approximate implementation plan, and the pass reports the task link (or the observed skip).

**Trigger.** A manual request from the owner through the Gardener. No start-system caller, no schedule. An empty set ends the pass; the next request reads eligibility again.

## Scrum context selection

| Context | Scrum rule |
| --- | --- |
| Board | Classic Scrum board: Sprint iteration, Status and `process/…` labels. No Cadence stage (Project "Flow" field) is read or required. |
| Issue set | Open issues in the current Sprint (configured iteration, `@current`), assigned to `@me`, at Status `Sprint Backlog` (the deployment's in-sprint status), without `process/needs-attention`, that have no matching `Dev:` child at the initial lookup. A parent with any match is not selected and receives no writes. |
| Named items | "Run on ITEM-41": the owner's named issues narrow the set to exactly those, in the given order. Each named issue still passes every check above (current Sprint, `@me`, `Sprint Backlog`, no gate label, no `Dev:` child); one that fails is reported with the failed check and gets no writes. |
| Formed by | This variant. The Skill receives only this set and re-checks integrity only. |
| Unbound | No Sprint iteration binding, no current Sprint, no `Sprint Backlog` status option, an unconfirmed `@me` identity or an unbound `process/needs-attention` label: the pass stops with `blocked: unbound:<name>` before any claim or write. |
| Core binding | This table is Scrum's declaration under the Core profile selection binding (Core 0.2.11 or later) of Break Down Stories: `Technical Breakdown / Ready` and `/ Done` are only the process-neutral default. The claim is this run's checkpoint, the Status stays `Sprint Backlog`, and no completion stage is written. |
| Current sprint | As committed by Plan Sprint · Scrum; this variant only reads it. |
| Limits | Max new per pass: set by this variant's deployment; max active across passes: deployment setting. |

## Participants (delta vs parent)

| Participant | Scrum role |
| --- | --- |
| Senior Developer (agents/senior-developer/) | Entry. Runs `delivery-technical-breakdown` on the delivered set. |
| Publisher ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)) | Creates and links the Development Task the Senior Developer composes and returns receipts; this variant writes nothing itself. |

The Scrum Master is not a participant of this variant.

## Steps

The parent steps apply unchanged. Scrum adds:

| Step | Scrum delta |
| --- | --- |
| Select | Read the current Sprint, keep issues assigned to `@me` at `Sprint Backlog` without `process/needs-attention`, drop every issue that already has a matching `Dev:` child; or take the named issues and run the same checks. |
| Fill and send | Fill card Technical Breakdown · Ticket contracts from the parent preset with the values below, attach the issues and send card + issues to the Senior Developer. |
| Return | Accept one task link per issue, or the observed skip result. No stage is written: the linked `Dev:` task read back is the Scrum breakdown result, and the Story stays at `Sprint Backlog`. No questions comment is posted: each question beyond Senior Developer's authority is filed as a question card (Core question cards for open questions) and the return lists their `request_id`s in `question_cards[]` (may be empty; card Technical Breakdown · Ticket contracts authorizes no questions comment). A held breakdown is routed through [Scrum routing](../../../docs/scrum/additions/backlog-curator.md#scrum-routing): no label, the card IDs on the routing receipt; it resumes once from its checkpoint when every waited card has an answer. This variant never writes `process/needs-attention`. |

## Ticket preset values this variant sets

Schema: Technical Breakdown · Ticket contracts; preset owned by the parent: `break-down-stories.flow.183.entry.v1`.

| Field | Scrum value |
| --- | --- |
| Initiator | Kind `Flow`; initiator Break Down Stories · Scrum |
| Profile | `Scrum` |
| Recipient / target | Senior Developer / Skill `delivery-technical-breakdown` |
| Input | The issue set formed above |
| Expected output | Per issue: one linked Development Task titled `Dev: <descriptive task name>`, status To Do, assigned within the existing `@me` scope, holding an approximate step-by-step plan with its requirements and refinement basis; `question_cards[]` (may be empty) |
| Return route | This variant's checkpoint |

## Completion

An issue is broken down when the readback shows one linked `Dev:` task in To Do with its plan, and the returned task link matches it. A skipped parent shows no writes. No Status or stage move follows ([Scrum routing](../../../docs/scrum/additions/backlog-curator.md#scrum-routing)): [Implement Stories · Scrum](../implement-stories-scrum/SKILL.md) selects the Story by its linked `Dev:` task on a later request; this variant does not start it.

## Recovery (delta)

- **A `Dev:` child appears after the initial lookup:** do not create a second task; record the skip.
- **Task created but not linked or not read back:** keep the checkpoint and finish the link on the next request; never create a duplicate.

## Launch configuration (manual)

| Setting | Value |
| --- | --- |
| Start | Started by the owner through the Gardener; each run resumes its saved checkpoint. Scrum registers no start-system caller, no schedule and no interval. |
| Identity | Deployment id, profile `Scrum`, Break Down Stories · Scrum |
| Skills | `delivery-technical-breakdown` |
| Limits | Per-pass and active limits from the deployment. |

## Known gaps

- `@me` is the operator identity of the deployment; the binding of that identity is a deployment setting.
- No executed request or result is claimed for this variant.

