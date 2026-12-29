---
name: discovery-backlog-spike-promote
description: Carry the accepted Resolution of one source Spike into the backlog; Backlog Curator executes and verifies each human-approved create, update, link and documentation action, then completes the Spike only when every action is verified.
---

# Promote Spikes

Owner: Backlog Curator · Ticket: [ticket.md](ticket.md)

Standard: Skill · Issue standard

## Purpose

A Spike ends with an accepted lead PO Resolution and a human-approved action plan. This Skill turns that plan into real backlog artifacts for one source Spike: it reconciles what already exists, routes every approved action to the Skill that owns it, verifies each result and only then marks the Spike complete. It returns a verified link per action, or the exact actions still outstanding and who holds them.

It starts at an accepted Resolution. It never reopens findings, never runs research, never ranks, selects an iteration or reorders unrelated items, and never delivers, merges or releases. Investigation and the Resolution belong to Refine Spikes and the lead PO.

**Executor.** Backlog Curator. Product Owner keeps Resolution acceptance; the human gate covers the actual plan at its exact revision.

## Who calls it

The input is always one source Spike. The caller chooses it; this Skill does no selection, filtering, ordering or scheduling. A manual request reaches an Assistant through the Gardener and is recorded as provenance.

| Caller and preset | When | Returns to |
| --- | --- | --- |
| Flow Promote Spikes, through exactly one installed profile variant, using the Flow's caller-owned preset | A pass over the Spikes queued for promotion; the Flow supplies queue evidence and its claim | The same Flow checkpoint |
| Backlog Curator, *Promote Spikes · direct request* | A direct bounded request for one Spike; no queue claim | The requester |
| Product Owner, `po-promote-request-v1` (pending in Product Owner) | The approval owner asks for one accepted Resolution to be carried out | Product Owner |
| Spike Coordinator, `accepted-resolution-promote-v1` | Hand-off after a Resolution is accepted | The Spike Coordinator checkpoint |

## IN

One filled [ticket.md](ticket.md):

| Field | Required content |
| --- | --- |
| `source` | The source Spike, its research and full discussion, the accepted Resolution permalink and revision, and the map of existing artifacts |
| `approval` | Revision or digest of the concrete action plan and the matching human approval; accepted findings alone approve no new change |
| `actions[]` | Per action: stable `action_id`, intent (`create`, `update`, `link`, `skip`, `defer`), exact payload, destination, parent and dependency endpoints, read-back criteria. An explicitly empty list is valid |
| `profile` | The selected installed process profile and binding revision |
| `bindings` | The owner handoffs listed below, Dev-authored technical payloads where needed, review and attention constraints, recovery receipts |
| `checkpoint_ref` | An existing checkpoint, or null for a new request |
| Return and bounds | Immediate return, callback correlation; finite overall and per-action bounds, attempt cap, fallback owner |

## Steps

1. **Check the request and the approval.** The Spike exists, is readable and open; the card is complete; action IDs are unique; no other run holds the Spike. Otherwise return it untouched as `invalid_input:<reason>`. Re-read the Spike and the Resolution at the supplied revision and admit only the actions the matching human approval covers. An ambiguous action, or one without a destination, goes back to the lead PO.
2. **Reconcile earlier effects.** For each `action_id` read linked work and saved receipts. Reuse confirmed artifacts and continue only what is missing.
3. **Plan the hierarchy before the gate.** Ask the selected profile's grouping Skill (named, with its card, in the profile's addition to Backlog Curator) through preset `promote-hierarchy-plan-v1`. Its foundation assessment, any required foundation Chores and every prerequisite → dependent `blocks` edge go into the plan shown at the human gate. An action the current approval does not cover waits for approval before any write. This step writes nothing and ranks nothing.
4. **Prepare locally.** Prepare every action from the Resolution with the work-item structure and the matching exemplar (Epic, Story, Spike, Task). Order them by dependency.
5. **Route each action to its owner** (table below), in dependency order, recording each action key and the returned link.
6. **Verify.** Read back each new child at `Refinement / Ready`, each document and each directed relationship against its approved action.
7. **Complete the source.** Only when every agreed action has a verified outcome (an explicitly empty list also completes), move the Spike to `Spike Promotion / Done` through the selected profile's status Skill and read it back. Return the OUT. Any later transition of the source belongs to a separate routing flow.

| Action | Owner → Skill | Contract and preset | When |
| --- | --- | --- | --- |
| Hierarchy and foundation plan (no writes) | Backlog Curator → the profile's grouping Skill | Its card, `promote-hierarchy-plan-v1` | Step 3, before the gate |
| New Epic, Story, Task or Spike | Backlog Curator → [Create authorized issue](../po-backlog-delegate-publisher-issue-create/SKILL.md), which hands the payload to Publisher | [ticket](../po-backlog-delegate-publisher-issue-create/ticket.md), `promotion-create-issue-v1` | Each approved create |
| Update, parent or dependency link | Backlog Curator → [Update authorized issue](../po-backlog-delegate-publisher-issue-update/SKILL.md), which hands the payload to Publisher | [ticket](../po-backlog-delegate-publisher-issue-update/ticket.md), `promotion-update-issue-v1` | Each approved update or link |
| Allowed status | Backlog Curator → the profile's status Skill | Its card, `promotion-status-v1` | New child to `Refinement / Ready`; source to `Spike Promotion / Done` |
| Documentation change | Publisher → document-persist | `promotion-document-v1` (context `document-persistence`) | Each approved document action |

Every write goes through Publisher ([Patterns 13 · Write through the Publisher](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)); Backlog Curator composes the content and never writes to the tool itself or runs another owner's Skill. A missing or unverified binding blocks only the dependent action.

```mermaid
flowchart TD
  A["Curator receives one filled promotion ticket"] --> B{"Resolution accepted and plan approved at this revision?"}
  B -->|No| X["blocked: back to lead PO, checkpoint kept"]
  B -->|Yes| C["Reconcile existing artifacts per action_id"]
  C --> H["Profile grouping Skill: hierarchy plan for the gate"]
  H --> D{"Action kind"}
  D -->|Create| P1["Create authorized issue via Publisher"]
  D -->|"Update or link"| P2["Update authorized issue via Publisher"]
  D -->|Document| P3["Publisher: document-persist"]
  P1 --> S["Profile status Skill: child to Refinement / Ready"]
  S --> V["Verify artifacts and relationships"]
  P2 --> V
  P3 --> V
  V --> W{"Every agreed action verified?"}
  W -->|No| Y["partial: remaining actions and owners"]
  W -->|Yes| Z["Profile status Skill: Spike to Spike Promotion / Done; return OUT"]
```

| Participant | Contribution |
| --- | --- |
| Product Owner | Accepts the Resolution and owns the human gate on the concrete plan |
| Backlog Curator | Runs this Skill and its own create, update and status handoffs; verifies every output |
| Publisher | Writes accepted bytes (issues, fields, links), persists documents and returns receipts |

## OUT

| Field | Content |
| --- | --- |
| `outcome` | `accepted`, `partial`, `blocked`, `failed`, `cancelled` or `invalid_input:<reason>`, with correlation and the exact input and contract revisions |
| `actions[]` | Per `action_id`: `verified`, `reused`, `pending`, `failed`, `uncertain`, `skipped` or `deferred`, with artifact link, revision and read-back |
| `relationships` | Verified parent and directed dependency endpoints, source backlinks, foundation assessment evidence |
| `completion` | Each new child read back at `Refinement / Ready`; the Spike read back at `Spike Promotion / Done`, or the named obligation still open; an explicit no-delivery outcome is allowed |
| `recovery` | Remaining action IDs, uncertain effects, holds kept, next owner, safe continuation |

The Spike is marked `Spike Promotion / Done` only after every agreed action verifies. Unfinished actions keep their checkpoints and owners.

## Stops and recovery

- No accepted Resolution, or no human approval of this plan revision: stop before any write and return to the lead PO.
- Missing scope, authority, binding or finite limits stop only the affected action; independent approved actions may continue.
- Never create a duplicate child because a callback was late: reconcile by `action_id` first. On an uncertain write, read the existing result before any retry.
- On interruption reuse confirmed children, record which expected child or relationship is missing, and complete the Spike only after the rest verifies.

## Compute and limits

| Setting | Value |
| --- | --- |
| `agent` | backlog-curator |
| compute | drafting |
| Batch | One source Spike per call; actions processed one by one inside it |
| Budget | Ticket supplies overall and per-action bounds, attempt cap and fallback owner; missing settings block the affected action |
| Readiness | Authored contract only. Publisher write bindings are declared but not exercised for this Skill; the Product Owner preset is pending; the Backlog Curator owner binding needs its own evaluation |

