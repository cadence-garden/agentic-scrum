---
name: delivery-planner-story-breakdown
description: Propose implementation subtasks for the one Story delivered in a filled Story breakdown ticket. Map every subtask to the acceptance criteria it serves, order the subtasks with their prerequisites, list uncovered criteria and flag an oversized Story. Advisory only; nothing is created.
---

Owner: Implementation Planner

# Story breakdown

Takes the single Story handed over in the [Story breakdown ticket](ticket.md) and
returns a reviewable plan: the implementation subtasks it would take, which acceptance
criterion each one serves, and the order they can run in. **This Skill only proposes.**
The caller already chose the Story; nothing here selects work, creates an issue,
changes a status or writes a field. Whether the proposed subtasks become real work
items is the caller's decision.

**Executor.** Implementation Planner
runs this procedure as an advisory sub-assistant of
Senior Developer,
which keeps delivery ownership. The Planner never runs another owner's Skill.

## Requirements

**Card:** [Story breakdown ticket](ticket.md).
The caller fills it, attaches the Story and its acceptance criteria and sends both to
the Implementation Planner. A card with a required field missing comes back
unexecuted, naming the field.

**Required fields:** `story_ref` · `acceptance_criteria` · `return_destination` · `provenance`.

## Invocation cases

Documented cases, not proof of a live dispatch. There are two entry kinds, Flow and
Assistant; no Flow calls this Skill. A manual request from the owner travels through
the Gardener to the Implementation Planner, which forms the input, becomes the
initiator and records the request as provenance.

| Caller | When | Context supplied | Preset · return |
| --- | --- | --- | --- |
| Implementation Planner (owner) | A Senior Developer assignment, or a manual request routed by the Gardener | One Story with its criteria and evidence, optional comment authority, bounds, provenance | `story-breakdown-direct-v1` · back to the immediate caller |

Technical Breakdown
mentions this Skill as an optional planned operation; it is not a step of that
procedure and that Skill does not call it.

## Procedure

1. **Check input integrity, nothing more.** The card is complete; the Story exists,
   can be read, is a Story and has acceptance criteria; no other run holds it. A
   failing item goes back untouched as `invalid_input:<reason>`.
2. **Read the Story** and, when the criteria or scope need it, its comments.
3. **Decompose.** Use the role's planning duties (split stories into tasks, find
   dependencies and order) and the planning guidance that the selected profile's
   addition names:
   - one subtask per piece of work that can be checked on its own, with a title, its
     purpose, the criteria it serves, the affected area or module when the supplied
     design or refinement names one, and the check that shows it is done;
   - every criterion is served by at least one subtask; a criterion no subtask serves
     is listed as a gap;
   - an ordered list with prerequisite edges; subtasks that can run side by side are
     marked as parallel;
   - a Story at 8 SP or more, or at the split threshold the selected profile declares,
     is flagged "split before admission"; this is advice, not a decision.

   Nothing is created. Technical Breakdown
 creates
   its own Dev Task; any other creation goes through Backlog Curator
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
| Story | Required: one repository-qualified Story with its current revision |
| Acceptance criteria | Required: criteria IDs or their quoted wording |
| Comment authority | Optional: permission for one advisory comment through Publisher |
| Bounds | Required: finite budget, attempt cap and fallback owner |
| Return destination | Required: immediate caller and callback correlation |
| Provenance | Required: initiator and, for a manual request, the owner's request routed through the Gardener |

The [ticket](ticket.md) defines every field exactly.

## OUT

- `outcome`: `advised`, `blocked` or `invalid_input:<reason>`;
- `proposed_subtasks[]`: in order, each with title, purpose, served criteria, area,
  done check and prerequisites, for review and not created;
- `gaps[]`: criteria no subtask serves and the split flag when it applies;
- `comment_ref`: the advisory comment link, or null.

No status change, no field write and no issue creation.

## Workflow

```mermaid
flowchart TD
  A["Planner receives the card: one Story and its criteria"] --> B{"Card complete and Story valid?"}
  B -->|No| X["Return untouched: invalid_input with reason"]
  B -->|Yes| C["Read the Story and, if needed, its comments"]
  C --> D["Propose subtasks per criterion, order, parallel marks, split flag"]
  D --> E{"Comment authority on the card?"}
  E -->|Yes| F["Compose one summary; Publisher writes it"]
  E -->|No| Z["Return the proposal"]
  F --> Z
```

## Stops and recovery

- A missing required field stops the call; nothing is read further or written.
- A missing scope, authority, binding or finite limit returns `blocked` with the exact
  gap.
- Without a verified Publisher binding the drafted comment comes back as a gap; no
  write is simulated.
- A retry keeps the same request identity and reconciles an existing comment first.
- Criteria, designs, estimates and receipts are never invented.

## Compute and limits

| Setting | Contract |
| --- | --- |
| Executor | Implementation Planner; advisory, comment-only |
| compute | implementation |
| Batch | One Story per card |
| Scope and budget | From the ticket: bounds, comment authority, attempt cap and fallback owner |
| Readiness | Steps defined; the catalog still marks the entry `planned`; no evaluation yet |

