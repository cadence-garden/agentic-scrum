---
name: discovery-spike-backlog-spike-investigate
description: Frame one approved Spike's question and hand its technical investigation to Senior Developer (refinement-spike case) on a direct request; planned / not active, routine investigation runs through Refine Spikes.
---

# Investigate Spike

Owner: Spike Coordinator · Ticket: [ticket.md](ticket.md)

Standard: Skill · Issue standard

> **Status: planned / not active.** Steps are defined, but extending Spike Coordinator does not activate this Skill. It runs only on a direct request; no Flow calls it. Routine Spike investigation runs through Refine Spikes.

## Purpose

For one approved Spike, state the question, the evidence it needs, the repository and the time box, and hand the technical investigation to Dev so the findings are Dev's own and attributable. Spike Coordinator then records progress and a Taken As recommendation (Reasonable / Needs Review / Reject) and reports whether the Spike is ready for promotion. It never does the technical analysis, never selects Spikes, never creates Epics or Stories and never promotes.

**Executor.** Spike Coordinator. Product Owner keeps product policy and final acceptance.

## Who calls it

| Caller and preset | When | Returns to |
| --- | --- | --- |
| Spike Coordinator, `spike-investigate-direct-v1` | A direct request naming one Spike, including a manual request through the Gardener (provenance) | The immediate caller |
| Flow | None | — |

## Requirements

**Card:** [ticket.md](ticket.md). Fill it, attach the Spike with its Investigation Objectives comment and send card + inputs to Spike Coordinator. An incomplete card returns unexecuted with the reason.

| Field | Required content |
| --- | --- |
| `spike_ref` | One repository-qualified Spike with its current revision |
| `objectives_ref` | The Investigation Objectives comment |
| `approval` | The Spike is in its refinement-entry status, or a recorded human approval to investigate |
| `repository`, `time_box` | Selected repository and time box for Dev |
| `dev_binding` | Senior Developer, `refinement-spike` contribution case (read-only) |
| `process_profile` | The selected profile and its binding revision; context only |
| `return_destination`, `provenance`, `bounds` | Immediate return and correlation; initiator kind and reference (manual: the owner's request via the Gardener); finite budget, attempt cap, stop condition, fallback owner |

Integrity is the only check: one Spike, readable and open, Objectives present, approval present, not claimed. Otherwise return it untouched as `invalid_input:no_objectives`, `invalid_input:not_approved`, `invalid_input:claimed` or another `invalid_input:<reason>`.

## Procedure

1. **Check integrity** as above.
2. **Load** the Spike and its Objectives comment.
3. **Hand off to Dev.** Send question, evidence needs, repository and time box to Senior Developer in its `refinement-spike` case, using the context-ordered contribution preset of Spike Coordinator (the same case Refine Spikes uses). Dev publishes what it inspected, what it found, how sure it is and the options it sees in a comment of its own; it gets no Ship, Breakdown, implementation or PoC authority. Without a Dev binding return the gap. A PoC needs a separate human decision (card).
4. **Status at start.** When the investigation starts, set Status `In Progress` on the bound board and leave the Spike's Flow unchanged. Compose this write and hand it to Publisher. On a board that has no Flow/Status fields, the `process_profile` binding supplies the equivalent transition (source values: refinement entry → in development). If that board has no binding, return `blocked` and write nothing.
5. **Comment** progress and the Taken As recommendation; technical findings stay in Dev's comment, never in the Spike body.
6. **Return.** When the Spike is at its refinement entry with Product Owner approval, report readiness for promotion; promotion itself is a separate route.

| Action | Owner | Contract | When |
| --- | --- | --- | --- |
| Dev investigation | Senior Developer, `refinement-spike` case | Contribution extension | Step 3 |
| Status and comment writes | Publisher ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)); Spike Coordinator composes | Publisher route, read-back in its result | Steps 4 and 5 |

```mermaid
flowchart TD
  A["Investigate card received"] --> B{"Integrity?"}
  B -->|Invalid| X["Return untouched: invalid_input"]
  B -->|Valid| C{"Dev refinement-spike case bound?"}
  C -->|No| G["Return gap; no simulation"]
  C -->|Yes| D["Hand off question, evidence needs, repository, time box"]
  D --> E["Start status and progress comment via Publisher"]
  E --> R["Return Taken As and promotion readiness"]
```

## Effects and completion (OUT)

| Field | Content |
| --- | --- |
| `dev_handoff` | Handoff receipt, or the missing-binding gap |
| `status_write` | Publisher receipt for the investigation-start status (board Status `In Progress`, Flow unchanged), or null |
| `progress_comment` | Publisher receipt for the progress and Taken As comment |
| `promotion_handoff` | Whether the Spike is ready for promotion with Product Owner approval |
| `invalid[]` | `invalid_input:<reason>` returned untouched |

No run has produced this output yet.

## Recovery

- Reconcile status and comments through Publisher read-back before any retry; never duplicate a comment.
- A missing Dev or Publisher binding stops only its dependent step and is reported.

## Metadata

| Setting | Value |
| --- | --- |
| `agent` | spike-coordinator |
| compute | judgment |
| Limits | One Spike per call; the ticket supplies bounds, attempts, stop condition and fallback owner |
| Readiness | Planned / not active; no Flow caller; no executed run |

