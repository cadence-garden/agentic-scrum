---
name: discovery-spike-backlog-spike-create
description: Create or reuse exactly one Spike for an approved research question, post its Investigation Objectives and link it back to its source; never starts the investigation.
---

# Create approved Spike

Owner: Spike Coordinator · Ticket: [ticket.md](ticket.md)

Standard: Skill · Issue standard

## Purpose

An approved research question needs exactly one Spike that someone can investigate. This Skill reuses a matching Spike or has one created, makes sure its Investigation Objectives and the link back to the source Notes action exist, and returns all three links. It frames; it never starts an investigation, which runs only through Refine Spikes.

**Executor.** Spike Coordinator. Product Owner keeps product policy and final acceptance.

## Who calls it

No Flow calls this Skill directly; Process Meeting Notes reaches it through the Processor. A manual request arrives through the Gardener at one of these Assistants and is recorded as provenance.

| Caller and preset | When | Returns to |
| --- | --- | --- |
| Meeting Action Processor running, `notes-approved-spike-v1` | An approved research question in reviewed Notes | The checkpoint |
| Product Owner, `po-spike-create-request-v1` | The approval owner asks for one Spike, with approval evidence | Product Owner |
| Spike Coordinator, `spike-create-direct-v1` | A direct bounded request for one approved question | The requester |

## Requirements

**Card:** [ticket.md](ticket.md). Fill it, attach the source Notes issue and send card + inputs to Spike Coordinator. An incomplete card returns unexecuted with the reason.

| Field | Required content |
| --- | --- |
| `source_action` | Source Notes identity and revision, stable `action_id`, approval evidence |
| `question` | The approved question and the decision it affects |
| `areas[]` | Affected areas with reasons, known facts, agreed constraints |
| `profile_route` | The answering route from the selected profile's addition |
| `destination` | Repository, project and initial fields (`Spike Refinement / Ready`) |
| `dedupe` | Stable key and the matching-Spike lookup result |
| `bindings` | Verified creation route (Backlog Curator → its create Skill on its ticket) and the Publisher route for the handoff |
| Return and bounds | Immediate return, correlation, finite bounds, attempt cap, fallback owner |

One approved question per call; this Skill checks integrity only and returns a bad card untouched as `invalid_input:<reason>`.

## Procedure

1. **Check approval and look for a match.** Without approval evidence return `blocked`. A Spike matching the dedupe key is reused; never create a second one.
2. **Shape** through [Shape approved Spike](../discovery-spike-backlog-body-shape/SKILL.md) (same owner, `notes-spike-shape-v1`) unless an accepted shaped body is supplied. A rejection returns with its reasons.
3. **Have it created** when no match exists: fill `notes-spike-create-v1` and send the accepted payload, destination, `Spike Refinement / Ready` fields and dedupe key to Backlog Curator, which runs [Create authorized issue](../../backlog-curator/po-backlog-delegate-publisher-issue-create/SKILL.md) and hands the write to Publisher. Read back type and fields. An unsupported capability returns the prepared payload and the gap.
4. **Post the handoff** through [Post Spike handoff](../discovery-spike-meeting-handoff-post/SKILL.md) (same owner, `notes-spike-handoff-v1`): the Objectives comment and the source return link.
5. **Return** Spike, Objectives and source links, or the exact blocker.

| Handoff | Owner → Skill | Contract and preset | When |
| --- | --- | --- | --- |
| Shape body | Spike Coordinator| `notes-spike-shape-v1` | Unless an accepted body is supplied |
| Create issue | Backlog Curator| `notes-spike-create-v1` | No matching Spike |
| Post handoff | Spike Coordinator| `notes-spike-handoff-v1` | After creation or reuse |

Every write goes through Publisher ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)); Spike Coordinator composes the content and never writes to the tool itself.

```mermaid
flowchart TD
  A["Create card received"] --> B{"Approved and complete?"}
  B -->|No| X["blocked: missing evidence"]
  B -->|Yes| C{"Matching Spike exists?"}
  C -->|Yes| H["Reuse it"]
  C -->|No| D["Shape body (same owner)"]
  D --> E["Backlog Curator creates via Publisher"]
  E --> F{"Created and read back?"}
  F -->|No| Y["Prepared payload and capability gap"]
  F -->|Yes| H
  H --> G["Post Objectives and source link (same owner)"]
  G --> Z["Return Spike, Objectives and source links"]
```

## Effects and completion (OUT)

| Field | Content |
| --- | --- |
| `outcome` | `created`, `reused`, `blocked`, `failed` or `invalid_input:<reason>`, with correlation and revisions |
| `spike` | Spike reference and URL, read back as Spike type at `Spike Refinement / Ready` |
| `objectives_link` | Objectives comment link, or the gap |
| `source_link` | Return link on the source Notes action, or the gap |
| `gaps` | Unsupported capability, missing information, next owner |

Effects only through Backlog Curator and Publisher. No investigation, status change beyond the initial fields, or promotion.

## Recovery

- Reconcile by dedupe key and `action_id` before any retry; an uncertain creation is read back before anything is repeated.
- A late callback never causes a second Spike, comment or link.
- A missing binding blocks only the dependent step; the prepared payload is returned, never shown as saved.

## Metadata

| Setting | Value |
| --- | --- |
| `agent` | spike-coordinator |
| compute | drafting |
| Limits | One question or Spike per call; the ticket supplies bounds, attempts and fallback owner |
| Readiness | Authored contract only; Publisher's general issue-create binding is not verified |

Worked example: Notes → Spike.
