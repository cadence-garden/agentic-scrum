---
name: implement-stories-scrum
description: Scrum variant of Implement Stories that selects current-sprint non-Spike items at Sprint Backlog with a linked Dev task, sends them one at a time to the Senior Developer for delivery and resumes on matching Publisher callbacks; started manually by the owner.
status: active
---

Issue: Implement Stories · Scrum · Parent: Implement Stories (skills/flows/implement-stories) · Entry: Senior Developer

# Implement Stories · Scrum

Profile wrapper of `Delivery · Implement Stories` (agreed path `skills/flows/implement-stories`). The parent keeps context selection mechanics, claims, the delivery ticket preset, return acceptance, completion and recovery; this file adds only the Scrum values. Selecting this binding starts no other Flow. Standard: Flow standard.

## Purpose and trigger

**Outcome.** Each admitted item ends with a hosted PR that the Senior Developer has verified and marked Ready for review, or with a draft PR that lists what is still outstanding, or with a successful no-op.

**Trigger.** A manual request from the owner through the Gardener. No start-system caller, no schedule. An empty selection ends the pass; the next request reads eligibility again.

## Scrum context selection

| Context | Scrum rule |
| --- | --- |
| Board | Classic Scrum board: Sprint iteration, Status and `process/…` labels. No Cadence stage (Project "Flow" field) is read or required. |
| Issue set | Open Bug, Story, Chore or another allowed non-Spike item in the current Sprint (configured iteration, `@current`), assigned to `@me`, at Status `Sprint Backlog`, without `process/needs-attention`, with one linked `Dev:` task read back (from Break Down Stories · Scrum). Spikes are never selected. Items already `In Progress` with this variant's saved checkpoint are resumed first. No eligible item is a successful no-op. |
| Named items | "Run on ITEM-41": the owner's named item is the only candidate. It still passes every check above; one that fails is reported with the failed check and gets no writes. |
| Claim | `Sprint Backlog` → `In Progress` through [po-backlog-status-update](../../backlog-curator/po-backlog-status-update/SKILL.md), read back before dispatch. Under the [sprint policy](../../../docs/scrum/sprints/policy.md) this move needs an explicit targeted request: a named item is one; for a queue pick the operator confirms the selected item first. Without that yes nothing is claimed. |
| Order | Board order; shipped sequentially: one item at a time. |
| Source of the sprint | Items enter the sprint through Plan Sprint · Scrum. A broken-down Story is selectable once its linked `Dev:` task reads back; no routing move is needed ([Scrum routing](../../../docs/scrum/additions/backlog-curator.md#scrum-routing)). This variant only reads the resulting board state. |
| Unbound | No Sprint iteration binding, no current Sprint, a missing `Sprint Backlog`, `In Progress` or `PR` status option, an unconfirmed `@me` identity or an unbound `process/needs-attention` label: the pass stops with `blocked: unbound:<name>` before any claim or write. |
| Core binding | This table is Scrum's declaration under the Core profile selection binding (Core 0.2.11 or later) of Implement Stories: `Delivery / Ready` and the `Delivery / Evaluation` checkpoint are only the process-neutral default; Scrum's evaluation checkpoint is Status `PR`. |
| Limits | Max new per pass: set by this variant's deployment; max active across passes: deployment setting. |

## Participants (delta vs parent)

| Participant | Scrum role |
| --- | --- |
| Senior Developer (agents/senior-developer/) | Entry. Runs `delivery-dev-story-ship` for every admitted item; the Skill only validates the delivered set. |
| Publisher ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)) | Publishes the draft PR and every other write the Senior Developer composes and returns receipts; this variant writes nothing itself. |

The Scrum Master is not a participant of this variant; stalled sprint handoffs are reconciled manually by the human owner in Scrum 1.0 (target: Coordinate Sprint · Scrum, not installed).

## Steps

The parent steps apply unchanged. Scrum adds:

| Step | Scrum delta |
| --- | --- |
| Select | Resume an `In Progress` checkpoint first; otherwise read the current Sprint at `Sprint Backlog` for `@me` with a linked `Dev:` task, drop Spikes, gated and claimed items, take the next item (or the named item) and claim it after the operator's yes. |
| Fill and send | Fill card Story delivery · Ticket contracts through the parent preset with the values below, attach the item and send card + item to the Senior Developer. |
| Resume | Resume the Senior Developer's per-PR checkpoint only on a Publisher callback that matches request ID, issue, repository, PR and SHA. Concurrent handoffs stay isolated; replays are reconciled, not repeated. |
| Handoff check | Before Ready for review the Senior Developer checks the hosted PR, current SHA, evidence, related issues and the full Test Plan, then reads back the PR state and SHA. A partial PR stays draft with its outstanding items. |

## Ticket preset values this variant sets

Schema: Story delivery · Ticket contracts; preset owned by the parent: `implement-stories.flow.181.entry.v1`.

| Field | Scrum value |
| --- | --- |
| Initiator | Kind `Flow`; initiator Implement Stories · Scrum |
| Profile | `Scrum` |
| Recipient / target | Senior Developer / Skill `delivery-dev-story-ship` |
| Input | The one selected item with its current revision |
| Return route | This variant's checkpoint; matched by request ID, issue, repository, PR and SHA |

## Completion

An item is delivered when the readback shows the PR Ready for review at the verified SHA and the item at Status `PR` (set by `delivery-dev-story-ship`'s internal publication). In Scrum that Status is the parent's `Delivery / Evaluation` checkpoint; no stage is written. It then goes to [Peer Review · Scrum](../peer-review-scrum/SKILL.md), which matches that same checkpoint; this variant does not start the review.

## Recovery (delta)

- **Callback does not match** the saved request, issue, repository, PR or SHA: keep waiting on the checkpoint; never resume on it.
- **Partial delivery:** the PR stays draft with its outstanding list; the next request resumes from the checkpoint.
- **Duplicate callback:** reconcile against the saved receipt; no second publication.

## Launch configuration (manual)

| Setting | Value |
| --- | --- |
| Start | Started by the owner through the Gardener; each run resumes its saved checkpoint. Scrum registers no start-system caller, no schedule and no interval. |
| Identity | Deployment id, profile `Scrum`, Implement Stories · Scrum |
| Skills | `delivery-dev-story-ship` |
| Limits | Sequential delivery; per-pass and active limits from the deployment. |

## Known gaps

- No executed request or result is claimed for this variant.

