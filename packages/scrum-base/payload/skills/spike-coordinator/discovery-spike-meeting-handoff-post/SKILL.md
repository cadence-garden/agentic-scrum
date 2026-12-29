---
name: discovery-spike-meeting-handoff-post
description: Compose the Investigation Objectives comment for a created Spike and the return link on its source Notes, hand both to Publisher and return both links with read-back.
---

# Post Spike handoff

Owner: Spike Coordinator · Ticket: [ticket.md](ticket.md)

Standard: Skill · Issue standard

## Purpose

A new or reused Spike must carry its Investigation Objectives and be traceable from the Notes action that asked for it. This Skill composes exactly two comments, the Objectives on the Spike and the return link on the source Notes, reuses either one when it already exists, and returns both links with read-back. It writes only through Publisher.

**Executor.** Spike Coordinator. Product Owner keeps product policy and final acceptance.

## Who calls it

No Flow calls this Skill directly. A manual request reaches Spike Coordinator through the Gardener and is recorded as provenance.

| Caller and preset | When | Returns to |
| --- | --- | --- |
| Spike Coordinator running [Create approved Spike](../discovery-spike-backlog-spike-create/SKILL.md), `notes-spike-handoff-v1` | After the Spike is created or reused | The suspended creation checkpoint |
| Manual request (provenance) | One Spike and its source, on the owner's request | The requesting Assistant |

## Requirements

**Card:** [ticket.md](ticket.md). Fill it, attach the Spike and the source Notes and send card + inputs to Spike Coordinator. An incomplete card returns unexecuted with the reason.

| Field | Required content |
| --- | --- |
| `spike` | Spike reference and revision |
| `objectives` | Investigation Objectives payload and its digest |
| `source_action` | Source Notes identity and revision, `action_id` |
| `publication_binding` | The verified Publisher route for both comments |
| `dedupe` | Existing Objectives comment or source link, or verified absence |
| Return and bounds | Immediate return, correlation, finite bounds, attempt cap, fallback owner |

One Spike per call; integrity only; a bad card returns untouched as `invalid_input:<reason>`.

## Procedure

1. **Check** that the Spike, the Objectives payload and the source action exist at the supplied revisions.
2. **Reconcile.** Find an existing Objectives comment and source link (by dedupe marker); reuse what exists.
3. **Compose and hand over.** For each missing item compose the exact bytes: the Objectives comment for the Spike (pointing to the body, adding only executor or decision information) and the return-link comment on the source Notes (Spike link and `action_id`). Both comments name people by their looked-up tracker handle only (`@handle`), never with a role label such as `(Product Owner)`, `, Product Owner` or `lead Product Owner @handle`; a role may stay only in internal routing fields; an unknown decision owner is written as the ownership gap. Hand each to Publisher ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)) with digest, dedupe marker, authority and a live revision guard. Publisher selects and runs the write and returns the link with byte-exact read-back.
4. **Return** both links with read-back, or the exact gap.

| Item | Owner | Preset | When |
| --- | --- | --- | --- |
| Objectives comment on the Spike | Publisher; Spike Coordinator composes | Writes (Spike handoff · Publisher route) | No existing comment |
| Return-link comment on the source Notes | Publisher; Spike Coordinator composes | Writes (Spike handoff · Publisher route) | Source link missing |

```mermaid
flowchart TD
  A["Handoff card received"] --> B{"Spike, Objectives and source valid?"}
  B -->|No| X["blocked: missing input"]
  B -->|Yes| C{"Comment and link already exist?"}
  C -->|Yes| R["Reuse them"]
  C -->|No| D["Compose; Publisher writes the missing ones"]
  D --> R
  R --> Z["Return both links with read-back"]
```

## Effects and completion (OUT)

| Field | Content |
| --- | --- |
| `outcome` | `posted`, `reused`, `blocked`, `failed` or `invalid_input:<reason>`, with correlation |
| `objectives_link` | Objectives comment link with read-back |
| `source_link` | Source Notes return link with read-back |
| `gaps` | Missing binding or uncertain effect, next owner |

At most two comments, both through Publisher; no body, title or status change.

## Recovery

- Never post twice: an uncertain write is read back through Publisher before any retry.
- Without a Publisher binding return the composed bytes and the unsupported-capability gap; no link is invented.

## Metadata

| Setting | Value |
| --- | --- |
| `agent` | spike-coordinator |
| compute | mechanical |
| Limits | One Spike per call; the ticket supplies bounds, attempts and fallback owner |
| Readiness | Authored contract only; the Publisher comment binding is not exercised for this Skill |

