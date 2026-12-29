---
name: po-backlog-delegate-publisher-issue-create
description: Create one new backlog item, or reuse the matching one, from a single authorized request on the Create authorized issue ticket; Backlog Curator checks the request, reconciles duplicates, freezes the payload and hands it to Publisher, then verifies the read-back.
---

# Create authorized issue

Owner: Backlog Curator · Ticket: [ticket.md](ticket.md)

Standard: Skill · Issue standard

## Purpose

Turn one authorized creation request into exactly one backlog item and return its verified identity, or return the frozen payload and the precise reason nothing was saved. The caller has already decided what to create, which type it is and who approved it. This Skill only checks that the request is whole, looks for an item that already satisfies it, fixes the exact bytes to write and passes them to Publisher ([Patterns 13 · Write through the Publisher](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)). It never classifies, ranks, picks an Epic, schedules or edits an existing item; edits and relationship links on existing items belong to [Update authorized issue](../po-backlog-delegate-publisher-issue-update/SKILL.md).

**Executor.** Backlog Curator. Product Owner keeps product policy and final acceptance.

## Who calls it

Only Assistants call this Skill; a Flow reaches it through the Assistant Skill it runs. A manual request from the owner goes through the Gardener to an Assistant, which becomes the initiator and records the request as provenance.

| `request_kind` | Caller and its preset | Allowed type | Authority the caller attaches | Returns to |
| --- | --- | --- | --- | --- |
| `research-task` | Spike Coordinator running, preset *Optional research Task creation* | Task | Delegated authority of the running investigation | The checkpoint |
| `approved-spike` | Spike Coordinator running, preset `notes-spike-create-v1` | Spike | Human approval recorded in the Notes action | The checkpoint |
| `promotion-child` | Backlog Curator running [Promote Spikes](../discovery-backlog-spike-promote/SKILL.md), preset `promotion-create-issue-v1` | Epic, Story, Task or Spike, as in the approved row | Digest of the human-approved plan revision | The suspended checkpoint |
| `qa-bug` | QA running the bug-creation Skill, preset `qa-bug-create-v1` | Bug only | Parent authority for the defect, or the reporter's confirmation captured by that Skill | QA at its checkpoint |
| `qa-subtask` | QA running the sub-task Skill (planned), preset `qa-subtask-create-v1` | Task under the source Story | The agreed QA preparation scope from its card | QA at its checkpoint |
| `direct` | Backlog Curator for a direct or manual request, preset `curator-direct-create-v1` | Any configured backlog type except Bug, already classified by the selected profile's classifier | The requester's approval of the exact frozen plan | The requester, through Backlog Curator |
| `arch-followup` (**disabled**) | Architect running | Spike or Task | None accepted while the Architect is disabled in refinement | `invalid_input:kind_disabled`, request untouched |

Rules that differ by kind (a kind never borrows another kind's authority):

- `research-task`: the exact source Spike is the parent; the body is the Senior Developer's research objective and Curator adds only bindings. An existing matching child Task or authorized Spike record is reused. No Epic, milestone, activity comment or proof-of-concept scope.
- `approved-spike`: the body is the shape Spike Coordinator prepared; entry fields are `Spike Refinement / Ready`; a related Epic is linked only when supplied. An open Spike on the same unknown returns `already-matching`.
- `promotion-child`: the approved plan decides parent, status and links. Only the approved hierarchy is used; a standalone Story never gets an invented Epic.
- `qa-bug`: requires `qa_report_status: ready` and the QA report kept byte-exact; labels that name another type are dropped. The Story link is made later by the bug-creation Skill through the Backlog Curator's update Skill, not here. Spike, Epic or Story payloads from QA return `invalid_input:type_not_allowed`.
- `qa-subtask`: one subtask per request, QA-authored payload kept byte-exact, QA assignee, the exact Story as native parent. An open matching QA subtask under that Story returns `already-matching`. No status change and no edit to the Story.
- `direct`: a Bug request returns `invalid_input:bug_requires_qa_report`. A changed plan needs fresh approval.
- Technical content of any kind (a technical Task or Chore, or a technical Story or Epic) needs a ready same-scope contribution from Senior Developer or an explicit intent-only shell authorization; otherwise `invalid_input:dev_contribution_missing`. This Skill never writes technical substance.

## IN

One filled [ticket.md](ticket.md) carrying exactly one request:

| Field | Required content |
| --- | --- |
| `request_kind` | One enabled kind from the table, matching the caller's preset |
| `type` | A type the kind allows |
| `title`, `body` | Exact content; the body carries the hidden marker `<!-- cadence-dedupe:<key> -->` |
| `destination` | Repository, parent or explicit none, configured type/area/gate labels, assignee, System with its basis, entry Flow/Status; optional Attention field value |
| `authority` | The evidence the kind requires |
| `authorship` | `qa-bug`: ready QA report; technical content: Dev contribution or shell authorization |
| `identity` | Stable request identity, `dedupe_key`, source issue and revision |
| `provenance` | Initiator Assistant and upstream Skill or Flow; for a manual request, the owner's request routed by the Gardener |
| Return and bounds | Immediate caller, checkpoint, callback correlation, allowed continuation; finite time/operation budget, retry limit and cancellation route |

## Steps

1. **Check the request, nothing more.** One request per ticket; the kind is enabled and matches the preset; the type fits the kind; every field the kind needs is present; source and parent issues exist, are readable and open; no other run holds the request. Any failure returns the request untouched as `invalid_input:<reason>` (for example `kind_mismatch`, `kind_disabled`, `type_not_allowed`, `missing_authority`, `bug_requires_qa_report`, `dev_contribution_missing`, `source_unreadable`, `claimed`).
2. **Reconcile.** Read the destination and parent in full (children, comments, the dedupe marker) and any earlier uncertain create of this request. A failed read blocks; it is never taken as absence. A matching item is returned as `already-matching` with its read-back and any human edits are kept. A conflicting target returns a reconciliation gap.
3. **Freeze.** Combine the caller payload with the kind's rules: type, title, body with marker, parent or explicit none, configured labels only, assignee, System and basis, entry Flow/Status, and the Attention value only if requested. Compute the digest. Add no Epic, milestone, activity comment or follow-up step the request did not carry. A new item gets no gate label that would mark it as already prepared (the two `process/ready-for-*` gate labels stay off on create); attention is the Attention field, never a label.
4. **Hand to Publisher.** Send the frozen payload as a publication request with its digest, dedupe identity, authority and bounds. Its format rules are the template for the item's type (the story template for a Story, the Bug template for a Bug) with required sections, labels and fields; any medium sits at its own `{{media:<id>}}` marker. Publisher picks its own write path and returns template violations as precise errors to fix. If Publisher has no binding for the write, return `prepared` with the payload and Publisher's gap; never switch to another writer and never invent a saved identity.
5. **Read back.** Check the actual issue identity and URL, body digest, each template section in order against the frozen body, Issue Type, System, Flow/Status, assignee, parent and source links, labels and, when requested, the Attention field. A missing endpoint or unavailable read-back gives `partial` or `uncertain` with the effects that did happen.
6. **Return.** Send the OUT to the immediate caller with the original correlation.

```mermaid
flowchart TD
  A["Curator receives one filled create ticket"] --> B{"Request whole for its kind?"}
  B -->|No| X["invalid_input with reason, request untouched"]
  B -->|Yes| C["Read destination, parent, marker and earlier attempts"]
  C --> D{"Matching item?"}
  D -->|Yes| E["already-matching with read-back"]
  D -->|No| F["Freeze payload and digest"]
  F --> G{"Publisher wrote it?"}
  G -->|"No binding"| P["prepared: payload and gap"]
  G -->|Yes| K{"Read-back complete?"}
  K -->|Yes| R["created"]
  K -->|No| U["partial or uncertain; reconcile first"]
```

## OUT

One result per request: `created`, `already-matching`, `prepared`, `partial`, `uncertain`, `blocked` or `invalid_input:<reason>`. A saved result carries the issue identity and URL, the read-back listed in step 5 and the Publisher receipt. An unsaved result carries the frozen payload and the exact gap. A candidate URL or a raw write response is not a saved result. The caller decides what happens next; this Skill closes no source, starts no refinement or delivery and touches no other issue.

## Owner handoff

| Situation | Goes to | Contract |
| --- | --- | --- |
| Every write | Publisher | Publisher's own ticket, chosen by Publisher |
| Bug request without a ready QA report | QA: file through or report only | The symptom is forwarded verbatim; Curator never drafts a Bug |
| Missing technical content on Curator's own `direct` request | Senior Developer running, preset `curator-technical-description-v1` | One new create request follows with the returned content |
| Change to an existing item | [Update authorized issue](../po-backlog-delegate-publisher-issue-update/SKILL.md) | [ticket](../po-backlog-delegate-publisher-issue-update/ticket.md) |

## Stops and recovery

- Missing scope, authority, binding or finite limits stop this request only; nothing is simulated.
- On interruption keep the frozen payload, digest and checkpoint. On resume read the remote state first and continue only the unresolved effect.
- Before any retry read the actual remote state, reuse matching effects and retry an unresolved authorized effect at most once; then return the specific gap.
- A duplicate delivery of the same request returns the saved result and repeats nothing.

## Compute and limits

| Setting | Value |
| --- | --- |
| `agent` | backlog-curator |
| compute | drafting |
| Batch | One request, one new item; several items need several tickets |
| Order | check → reconcile → freeze → Publisher → read back → return |
| Budget | Supplied by the ticket; unset limits block dispatch. One retry after reconciliation at most; no automatic escalation. |
| Readiness | Authored contract only. Publisher's general issue-create binding is not verified; until it is, the honest result is `prepared` with Publisher's gap. |

