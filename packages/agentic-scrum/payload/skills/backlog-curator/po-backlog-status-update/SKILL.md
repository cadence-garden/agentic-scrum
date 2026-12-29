---
name: po-backlog-status-update
description: Check one requested Scrum workflow change (one Status transition or one process/ label added or removed) against the role permission matrix, the declared Scrum label set and the deployment mapping, and only if permitted have Backlog Curator compose the change and hand it to Publisher; return the read-back Status and labels or the exact denial or gap.
actor: backlog-curator
status: active
---

# Update allowed workflow status

Issue: `po-backlog-status-update` · Owner: Backlog Curator · Ticket: `po-backlog-status-update` card ([ticket.md](ticket.md))

Standard: Skill · Issue standard · exemplar `discovery-meeting-refinement-hold` · Scrum layer: [Backlog Curator · Scrum addition](../../../docs/scrum/additions/backlog-curator.md)

## Purpose

Move one item to one Status, or add or remove one `process/…` label, as someone else has already decided, but only if the Scrum permission rules allow it, and prove the change landed. Scrum runs on a classic Scrum board driven by `process/…` labels and Status; Cadence framework stages (the Project "Flow" field) are never a target. The caller chooses the item and the target; this Skill never does. It checks the change, has the change written through Publisher ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)) and reads it back. No other field of the item changes.

**Executor.** Backlog Curator (agents/backlog-curator/). Product Owner keeps product policy and acceptance; the PO's decision is authority evidence, never a bypass of the Curator.

## Who calls it

Two entry kinds exist, Flow and Assistant; a manual request arrives through the Gardener at an Assistant and is recorded as provenance. These are declared cases, not observed dispatches.

| Caller and preset (owner) | When | Returns to |
| --- | --- | --- |
| Backlog Curator running Promote Spikes `discovery-backlog-spike-promote`, `promotion-status-v1` (Backlog Curator) | A verified Resolution action needs a board effect: new child gets the label `process/ready-for-refinement`; source Spike Status `In Progress` → `Done` after every action verifies (Scrum runs Promote Spikes as Core Flow with no variant file; the earlier Promote Spikes · Scrum wrapper is retired) | The suspended `discovery-backlog-spike-promote` checkpoint |
| Sprint Planning Coordinator, `po-status-request-v1` | A status change backed by the PO's product decision, outside Sprint planning commit (which sets the in-sprint status of planned issues through Publisher in its step 6) | Sprint Planning Coordinator |
| Backlog Curator, status direct request (Backlog Curator) | A direct bounded request, including a manual one from the Gardener | The immediate caller |
| Backlog Curator running [Scrum routing](../../../docs/scrum/additions/backlog-curator.md#scrum-routing), `scrum-route-v1` (Backlog Curator) | After a Scrum Flow variant accepts a return: one routing row, one item, the current Status and labels read from the board, the one Status transition or label change from the row (a row with two changes is two calls), the Flow's acceptance as authority. For `process/needs-attention` (v2): the top Gardener's escalation or clear request for the item's question cards, the Scrum execution of its Publisher mark request (the Gardener attention authority, `bindings.attention_mark`) | The Gardener request that ran the Flow, or the top Gardener that sent the request |

## IN

One filled [ticket.md](ticket.md) for one change of one item: either a Status transition (`from_status` and `to_status`) or a label change (`label_change`), never both.

| Field | Requirement |
| --- | --- |
| `item` | Item reference, work item type (Spike, Epic, Story, Bug, Chore, Task, Meeting Notes) and project item identity |
| `from_status` | The Status the caller last read; a mismatch returns blocked. Required for a Status transition and as a guard for a label change |
| `to_status` | For a Status transition: the target in the selected deployment mapping (Status field options such as `Todo`, `Sprint Backlog`, `In Progress`, `PR`, `Done`). Never a Cadence stage |
| `label_change` | For a label change: `add` or `remove` and one label from the Scrum profile's declared set (`.cadence/profiles/agile-scrum.yaml` `tags.catalog`); the label must also be bound in the deployment (`labels.allowed`) |
| `profile` | Scrum |
| `question_cards[]` | v2, only for `scrum-route-v1` on `process/needs-attention`: the card `request_id`s that `attention_request` names for this item (the Core question card reference shape). IDs only; everything else is read from the card. Absent for every other change |
| `attention_request` | v2, with `question_cards[]`: the top Gardener's escalation request (mark `process/needs-attention`) or clear request, with its Request ID |
| `open_questions` | v1, deprecated: no new call carries it (no routing row adds the label on a Flow return any more); a card carrying it returns `invalid_input:question_cards`. Earlier v1 receipts stay readable until the release that retires v1 |
| `authority` | Role, permission-matrix revision and the caller's step or approval that needs the move |
| `binding` | Publisher route; missing or unverified returns blocked |
| Return and bounds | Immediate caller, correlation, continuation; positive finite budget and attempt cap |

## Owner handoff

| Situation | Goes to |
| --- | --- |
| The permitted status write | Publisher: Curator composes the target status with a current-value guard; Publisher picks and runs the write; read back from Publisher's result. Inside a larger publication it travels as a validated `item.set_status` |
| Choosing the item or target | The caller |
| Policy questions about the transition | Product Owner |
| A denied or `invalid_input:question_cards` attention request | The top Gardener that sent it; it re-reads its open cards and sends a new request only for cards still open |

## Workflow

```mermaid
flowchart TD
  A["Curator receives one filled status card"] --> B{"Card whole and current status equals from_status?"}
  B -->|No| X["blocked or invalid_input with the actual status"]
  B -->|Yes| C{"Matrix, label set and mapping permit the change?"}
  C -->|No| D["denied; nothing written"]
  C -->|Yes| E["Compose the change; Publisher writes once"]
  E --> F{"Read-back equals target?"}
  F -->|Yes| G["applied with read-back"]
  F -->|Unknown| H["reconcile; uncertain or result"]
```

## Steps

1. **Check the card.** The item exists, is readable, is on the board and is not held by another run; the card is complete. Otherwise return it untouched as `invalid_input:<reason>`.
   **Question cards.** For a `process/needs-attention` change carrying `question_cards[]`: read each card by its `request_id` from the card ledger (`bindings.card_ledger`: Gardener `getQuestionCard`, which returns the card's state and the item it names, also before `human_escalation` is recorded); a deterministic read, no judgement. An empty list, an unknown card, a card that does not name the routed item, or for an add a closed card returns `invalid_input:question_cards` and nothing is written. A card with both `question_cards[]` and `open_questions` returns the same. The route never retries: the top Gardener re-reads its open cards and sends a new request only for cards still open.
   v1 (deprecated): a card carrying `open_questions` returns `invalid_input:question_cards` and nothing is written; questions are never posted as a comment.
2. **Read the current state.** Read the item's type, Status and labels. A Status different from `from_status` returns `blocked` with the observed value; a Status already equal to `to_status`, a label already present for `add` or already absent for `remove` returns `already_in_target`.
3. **Check permission locally.** Test role, type, from and to (or the label change), scope and any holds against the role permission matrix (Scrum Base [agent-status-permissions.md](cadence-resource:@cadence-garden/agentic-scrum/scrum-base:docs/scrum/process/agent-status-permissions.md)), the declared Scrum label set and the deployment mapping. This is a local check, not a provider call. An unknown or conflicting rule never grants permission. A target that is a Cadence stage, a label outside the declared set, a label not bound in the deployment or a Status option the board does not have returns `denied` with `unbound:<name>`.
   For `process/needs-attention` apply the [Status permissions](../../../docs/scrum/additions/backlog-curator.md#status-permissions) row first: add only on the top Gardener's escalation request with mark `process/needs-attention` and level red for a linked open card; remove only on its clear request when no card linked to the item is open (the cards named and the ledger's open cards escalated for the item, `listOpenQuestionCards`). The request is checked, never the card's `human_escalation`: a valid request is accepted although the card has none yet. A yellow request, a missing request, or a change Backlog Curator asks for on its own returns `denied`. v1 (deprecated, until the release that retires v1): an item whose label came from a v1 receipt is removed on the v1 Answer Questions row, with that receipt as authority; no v1 add exists.
4. **Stop on denial.** A denied, ambiguous or unsupported move stops before any write and returns the exact gap.
5. **Hand to Publisher once.** Compose the single Status or label change and give it to Publisher. A missing binding returns `blocked`; a write is never simulated.
6. **Read back.** Confirm the actual Status and labels through Publisher's result. On an uncertain write, reconcile first and report the partial or unknown result instead of repeating it.
7. **Return** the OUT. Add a transition comment only when the caller's contract asks for one, and then also through Publisher.

## OUT

`applied`, `already_in_target`, `denied`, `blocked`, `uncertain`, `failed` or `invalid_input:<reason>`, with the rule and mapping revision checked, the read-back Status and labels and read time, and recovery details for an uncertain or failed write. For `process/needs-attention` the routing receipt records the `question_cards[]` IDs as given, the `attention_request` Request ID, the Publisher receipt and the readback; it never stores question text, level or area. Answer Questions · Scrum reads the cards by these IDs and finds origin session and checkpoint on the card. Earlier v1 receipts that carry `open_questions` are read by the v1 Answer Questions path until the release that retires v1.

## Stops and recovery

- Missing authority, binding or limits stop this transition only.
- A duplicate request returns the saved disposition and repeats no write.
- On interruption keep the checkpoint and resume from the remote state after reconciliation.

## Metadata

| Setting | Value |
| --- | --- |
| `agent` | backlog-curator |
| Level / compute | L3 / mechanical; Curator default standard / medium under Base Assistant; actual settings unknown until a run receipt |
| Effects | One Status write or one label add/remove through Publisher (plus a requested comment) |
| Batch and budget | One change per call; finite limits come from the ticket, unset limits block dispatch |
| Readiness | The Publisher status and label routes are declared, not yet exercised for this Skill |

