---
name: po-backlog-delegate-publisher-issue-update
description: Apply one exact, authorized change to one existing issue (title, body or named section, field values, or one parent or blocking link) from the Update authorized issue ticket; Backlog Curator checks the revision, freezes the change, hands it to Publisher and verifies the saved revision.
---

# Update authorized issue

Owner: Backlog Curator · Ticket: [ticket.md](ticket.md)

Standard: Skill · Issue standard

## Purpose

Carry one change that someone else has already decided and approved onto one existing issue, and prove it landed. The caller states what the change means, its exact bytes and the authority behind it. This Skill checks that the issue is still at the revision the change was prepared against, fixes the payload, gives it to Publisher ([Patterns 13 · Write through the Publisher](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)) and reads the result back. It never decides what to change and never creates an item; new items belong to [Create authorized issue](../po-backlog-delegate-publisher-issue-create/SKILL.md). Create and update stay separate.

**Executor.** Backlog Curator. Product Owner keeps product policy and final acceptance.

## Who calls it

Only Assistants call this Skill. Flow reaches it only inside [Promote Spikes](../discovery-backlog-spike-promote/SKILL.md). A manual request from the owner reaches an Assistant through the Gardener and is recorded as provenance.

| Caller and preset | When | Change it sends | Returns to |
| --- | --- | --- | --- |
| Backlog Curator running, `promotion-update-issue-v1` | An approved update or relationship action of an accepted Spike Resolution | One update or link with its expected revision | The suspended checkpoint |
| Backlog Curator, `curator-direct-update-v1` | A direct bounded request, including a manual one routed by the Gardener | One exact change, its authority and bounds | The requester, through Backlog Curator |
| Product Owner running the PO resolution Skill, `po-refine-issue-update-v1` | The revise path of the PO resolution | The body change recorded in the resolution | Product Owner at its checkpoint |
| QA, `qa-issue-update-v1` | Fold-back from a QA Skill, Story link from the bug-creation Skill, test-plan section from the test-plan Skill | Exact change and expected revision | QA |

## IN

One filled [ticket.md](ticket.md) for one change to one issue:

| Field | Required content |
| --- | --- |
| `target_issue` | Repository-qualified reference and its logical type |
| `expected_revision` | `updated_at` or body digest the change was prepared against |
| `change` | Exactly one of: title, full body or a named body section, field values, or one relationship link (parent/sub-issue or blocking) |
| `source_skill` | The originating Skill and step |
| `authority` | Approval or inherited fingerprint covering exactly this change |
| Return and bounds | Immediate caller, callback correlation, allowed continuation; finite budget and attempt cap |

## Steps

1. **Check the request.** The issue exists, is readable and open; the card is complete; the change is exact and the authority covers exactly it; no other run holds the issue. Otherwise return the request untouched as `invalid_input:<reason>`.
2. **Check the revision.** Read the issue. If the remote revision is newer than `expected_revision`, return `blocked: revision_conflict` with the observed revision. If the issue already shows the change, return `already-matching`.
3. **Freeze.** Fix the exact bytes (title, body or section, field values, or the one link) and their digest.
4. **Hand to Publisher.** Pass the frozen payload, digest, `expected_revision`, authority and bounds to Publisher, which picks its own write path. When this change is one step of a larger publication (for example the PO resolution revise path), send it as a package to publication-execute on its ticket (context `prepared-publication`): the content with its revision guard as `item.update`, a status move only as a validated `item.set_status`, and profile planning fields or `Order` only when the package names them with the caller's authority. If Publisher has no binding, return the prepared payload and the gap.
5. **Verify and return.** Read back bodies byte for byte and fields or links by value, then return the OUT. On an uncertain write, reconcile before any retry.

```mermaid
flowchart TD
  A["Curator receives one filled update ticket"] --> B{"Request whole and authority covers this change?"}
  B -->|No| X["invalid_input, request untouched"]
  B -->|Yes| C{"Remote revision equals expected?"}
  C -->|Newer| Y["blocked: revision_conflict"]
  C -->|Yes| D["Freeze payload and digest"]
  D --> E{"Publisher wrote it?"}
  E -->|"No binding"| P["blocked: prepared payload and gap"]
  E -->|Yes| F{"Read-back matches?"}
  F -->|Yes| G["updated with saved revision"]
  F -->|Unknown| H["reconcile; uncertain or result"]
```

## OUT

`updated`, `already-matching`, `blocked`, `failed`, `uncertain` or `invalid_input:<reason>`, with the target issue, the saved revision, the read-back and Publisher's receipt, or the gap with the prepared payload. No saved revision is ever invented, and no follow-up action runs automatically.

## Owner handoff

| Situation | Goes to |
| --- | --- |
| Every write | Publisher; multi-step packages |
| A request to create a new item | [Create authorized issue](../po-backlog-delegate-publisher-issue-create/SKILL.md) with its [ticket](../po-backlog-delegate-publisher-issue-create/ticket.md) |
| A question of meaning, priority or acceptance | Product Owner |

## Stops and recovery

- Missing scope, authority, binding or finite limits stop this change only.
- Reconcile the remote state before any retry; a duplicate request returns the saved disposition and repeats nothing.
- On interruption keep the frozen payload and checkpoint and resume from the remote state.

## Compute and limits

| Setting | Value |
| --- | --- |
| `agent` | backlog-curator |
| compute | judgment |
| Batch | One change to one issue per call |
| Budget | Supplied by the ticket; unset limits block dispatch |
| Readiness | Authored contract only; the Publisher path has no executed run yet |

