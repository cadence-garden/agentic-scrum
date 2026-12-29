---
name: discovery-spike-backlog-body-shape
description: Shape one approved research question into a reviewable Spike body and separate Investigation Objectives, with decision checks; writes nothing.
---

# Shape approved Spike

Owner: Spike Coordinator · Ticket: [ticket.md](ticket.md)

Standard: Skill · Issue standard

## Purpose

Before any tracker item exists, turn one approved research question into a Spike proposal a human can review: one answerable question tied to the decision it unlocks, its sources, affected areas and known facts in the body, and the Investigation Objectives as a separate handoff that points to the body instead of repeating it. The result is a draft; nothing is created, commented or moved.

**Executor.** Spike Coordinator. Product Owner keeps product policy and final acceptance.

## Who calls it

No Flow calls this Skill directly. A manual request reaches Spike Coordinator through the Gardener and is recorded as provenance.

| Caller and preset | When | Returns to |
| --- | --- | --- |
| Spike Coordinator running [Create approved Spike](../discovery-spike-backlog-spike-create/SKILL.md), `notes-spike-shape-v1` | Every creation shapes first unless an accepted shaped body is supplied | The suspended creation checkpoint |
| Spike Coordinator, `spike-shape-direct-v1` | A direct shape request without creation (Product Owner or Gardener) | The requester |

## Requirements

**Card:** [ticket.md](ticket.md). Fill it, attach the source Notes or issue the question cites, and send card + inputs to Spike Coordinator. An incomplete card returns unexecuted with the reason.

| Field | Required content |
| --- | --- |
| `question` | The approved, answerable question and the decision it affects |
| `source` | Source Notes or issue identity, revision and transcript or comment links |
| `areas[]` | Affected areas, each with a short reason; an unclear area names the clarification needed |
| `known_facts` | Established facts, agreed constraints and research directions |
| `profile_route` | The answering route the selected profile's addition defines (domain owner, Product Owner or Gardener; a calendar route only when configured) |
| `spike_defaults` | Configured time box and artifact fields, or their explicit absence |
| Return and bounds | Immediate return, correlation, finite bounds, attempt cap, fallback owner |

The caller forms the input: one approved question per call. This Skill checks integrity only (readable, complete, not claimed by another run, within the limit); a bad card returns untouched as `invalid_input:<reason>`.

## Procedure

1. **Check the question.** It must be answerable, linked to a named decision, with sourced areas and facts. Anything missing returns `blocked` naming what is needed and who can clarify it.
2. **Apply the decision checks.** Decision linkage, bounded scope, a clear exit (Reasonable / Needs Review / Reject), the highest unknown first, the smallest useful investigation and a learning cost clearly below the cost of building the wrong thing; then any configured reject rules. A failed check returns `rejected` with the reasons.
3. **Draft the body** with the Spike template, installed as [spike-issue-template.md](spike-issue-template.md) (example): question, value and decision first; evidence needs and boundaries in one place; source and requester attribution and a Traceability section. Configured fields are information to carry, not compulsory headings. Unknown bounds stay explicit.
4. **Draft the Objectives.** Use the configured time box unless the Spike sets its own. Refer to the body; add only executor ownership, time box or decision signals the body lacks. These are product learning objectives, not a technical plan; Dev owns technical findings.

   In the body and the Objectives, name people by their looked-up tracker handle only (`@handle`), never with a role label such as `(Product Owner)`, `, Product Owner` or `lead Product Owner @handle`; a role may stay only in internal routing fields. A decision owner, requester or clarifier who is not known by handle is written as the ownership gap, not as a role.
5. **Return** the body, the Objectives and the decision checks. Never invent a quote; keep attributed links instead.

```mermaid
flowchart TD
  A["Shape card received"] --> B{"Question, source and areas complete?"}
  B -->|No| X["blocked: clarification and owner"]
  B -->|Yes| C{"Decision checks and reject rules pass?"}
  C -->|No| R["rejected with reasons"]
  C -->|Yes| D["Draft Spike body"]
  D --> E["Draft separate Investigation Objectives"]
  E --> F["Return body, Objectives and checks"]
```

## Effects and completion (OUT)

| Field | Content |
| --- | --- |
| `outcome` | `shaped`, `rejected`, `blocked` or `invalid_input:<reason>`, with correlation and revisions |
| `markdown_description` | Tracker-ready Spike body |
| `objectives` | Investigation Objectives as a separate handoff that refers to the body |
| `decision_check` | Result per check; reject reasons when rejected |
| `gaps` | Missing information and the clarification owner |

No effects: nothing is written to the tracker and no status changes.

## Recovery

- A repeated call with the same identity returns the saved result; nothing is duplicated.
- Missing scope, profile route or finite limits stop this call only; the caller keeps its checkpoint.

## Metadata

| Setting | Value |
| --- | --- |
| `agent` | spike-coordinator |
| compute | drafting |
| Limits | One question per call; the ticket supplies bounds, attempts and fallback owner; missing values block the call |
| Readiness | Authored contract only; no run evidence |

A change here requires checking ticket.md, the owner module and each caller preset.
