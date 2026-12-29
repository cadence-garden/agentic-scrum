---
name: delivery-planner-story-estimate
description: Propose an estimate for the one Story or subtask delivered in a filled Story estimate ticket. Story Points on 1, 2, 3, 5, 8 only for a confirmed functional User Story, a relative effort note for a subtask, no SP for any other type, always with recorded assumptions. Advisory only; no field is written.
---

Owner: Implementation Planner

# Story estimate

Takes the single Story or subtask handed over in the [Story estimate ticket](ticket.md)
and returns a proposed size together with the assumptions behind it, so the owner can
revisit the number when scope moves. **This Skill only proposes.** The caller already
chose the item; nothing here selects work, writes an estimate field, clears one,
changes a status or creates an issue.

**Executor.** Implementation Planner
runs this procedure as an advisory sub-assistant of
Senior Developer.
The estimate of record is the attributed Dev estimate from the Senior Developer, which
the Product Owner preserves; this proposal never replaces it.

## Requirements

**Card:** [Story estimate ticket](ticket.md).
The caller fills it, attaches the Story or subtask and its scope evidence and sends
both to the Implementation Planner. A card with a required field missing comes back
unexecuted, naming the field.

**Required fields:** `item_ref` · `scope_evidence` · `return_destination` · `provenance`.

## Invocation cases

Documented cases, not proof of a live dispatch. There are two entry kinds, Flow and
Assistant; no Flow calls this Skill. A manual request from the owner travels through
the Gardener to the Implementation Planner, which forms the input, becomes the
initiator and records the request as provenance.

| Caller | When | Context supplied | Preset · return |
| --- | --- | --- | --- |
| Implementation Planner (owner) | A Senior Developer assignment, or a manual request routed by the Gardener | One Story or subtask with its scope evidence, optional comment authority, bounds, provenance | `story-estimate-direct-v1` · back to the immediate caller |

## Procedure

1. **Check input integrity, nothing more.** The card is complete; the item exists, can
   be read, is a Story or a subtask and has scope evidence; no other run holds it. A
   failing item goes back untouched as `invalid_input:<reason>`.
2. **Read the item** and, when the scope needs it, its comments.
3. **Estimate.** Use the estimation policy and planning rules that the selected
   profile's addition names:
   - **Story:** only a confirmed functional User Story gets a Story Point proposal on
     the 1, 2, 3, 5, 8 scale. A Bug, Chore, Spike, Epic, Task, Doc, a nonfunctional or
     technical Story, or a type that is unknown or contradictory gets **no SP** (not
     zero) and the outcome `no_sp:<type>`;
   - **Subtask:** a relative effort note measured against the parent Story's
     estimate; never SP;
   - record the assumptions, the evidence that was used (criteria, refinement, plan)
     and the largest uncertainty; a proposal of 8 SP is flagged "split before
     admission";
   - the result is a proposal only. This Skill writes and clears no field. QA and the
     Designer do not size in SP.
4. **Optional advisory comment.** Only when the card grants comment authority: the
   Planner writes one summary comment and hands it to Publisher. An earlier advisory
   comment for the same request is reconciled first, never duplicated.
5. **Return** the proposal and any comment link to the caller.

### Owner handoffs

| Action | Receiving owner → Skill | Contract and preset | Step |
| --- | --- | --- | --- |
| Advisory summary comment (optional) | Publisher | [Patterns 13 · Write through the Publisher](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md); the Planner composes, Publisher writes and returns the receipt (the Planner's Publisher route) | 4, only with comment authority |
| Issue creation (never here) | Backlog Curator | — | Only by the caller, outside this Skill |

The Planner never fills a CRUD card and never writes to a tracker directly.

## IN

| Field | Requirement |
| --- | --- |
| Item | Required: one repository-qualified Story or subtask with its current revision |
| Scope evidence | Required: scope and the evidence available (criteria, refinement, plan) |
| Comment authority | Optional: permission for one advisory comment through Publisher |
| Bounds | Required: finite budget, attempt cap and fallback owner |
| Return destination | Required: immediate caller and callback correlation |
| Provenance | Required: initiator and, for a manual request, the owner's request routed through the Gardener |

The [ticket](ticket.md) defines every field exactly.

## OUT

- `outcome`: `advised`, `no_sp:<type>`, `blocked` or `invalid_input:<reason>`;
- `estimate`: the proposal with its unit (SP or relative effort), or null with the
  reason;
- `assumptions[]`: the assumptions, evidence used and main uncertainty, plus the split
  flag when it applies;
- `comment_ref`: the advisory comment link, or null.

No status change and no field write.

## Workflow

```mermaid
flowchart TD
  A["Planner receives the card: one Story or subtask and its evidence"] --> B{"Card complete and item valid?"}
  B -->|No| X["Return untouched: invalid_input with reason"]
  B -->|Yes| C["Read the item and, if needed, its comments"]
  C --> T{"Confirmed functional User Story?"}
  T -->|Yes| S["Propose SP on 1, 2, 3, 5, 8 with assumptions"]
  T -->|"Subtask"| R["Relative effort note against the parent"]
  T -->|"Other or unclear type"| N["no_sp with the type"]
  S --> E{"Comment authority on the card?"}
  R --> E
  N --> E
  E -->|Yes| F["Compose one summary; Publisher writes it"]
  E -->|No| Z["Return the proposal"]
  F --> Z
```

## Stops and recovery

- A missing required field stops the call; nothing is read further or written.
- A missing scope, authority, binding or finite limit returns `blocked` with the exact
  gap.
- An unclear or conflicting type never gets a guessed SP; it returns `no_sp:<type>`.
- Without a verified Publisher binding the drafted comment comes back as a gap; no
  write is simulated.
- A retry keeps the same request identity and reconciles an existing comment first.

## Compute and limits

| Setting | Contract |
| --- | --- |
| Executor | Implementation Planner; advisory, comment-only |
| compute | implementation |
| Batch | One Story or subtask per card |
| Scope and budget | From the ticket: bounds, comment authority, attempt cap and fallback owner |
| Readiness | Steps defined; the catalog still marks the entry `planned`; no evaluation yet |

