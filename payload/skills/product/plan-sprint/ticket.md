Card: Sprint backlog plan · Ticket contracts · Skill: Sprint backlog plan `delivery-po-sprint-backlog-plan` ([SKILL.md](SKILL.md))

# Sprint backlog plan · input and output tickets

Receiver: Sprint Planning Coordinator (`sprint-planning-coordinator`), which runs the Skill itself. Until the coordinator's role is registered, the Product Owner receives the card and performs its steps. Callers take this card, fill it, attach the ordered candidate issues, the remaining capacity and the next sprint's existing items, and send card + inputs to Sprint Planning Coordinator. An incomplete card is returned unexecuted with a reason. Read-only: the Skill writes nothing. **Definition only:** no runtime dispatch, schedule or activation is established here.

## What this card is for

Turn the ordered candidates delivered in this card into a **sprint admission proposal**: planned items with running point totals, held items with their open questions and, once the caller files them, `question_cards[]`, skipped items with reasons, unused capacity and the first Story that did not fit. The caller forms and orders the candidate set; the Skill applies the planning rules only.

**Participants:** Sprint Planning Coordinator executing [Sprint planning commit](../../flows/sprint-planning/SKILL.md) for Plan Sprint · Scrum. A manual request reaches the Skill through the Gardener and an Assistant, which fills this card and becomes the initiator (recorded as provenance).

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | A short plain-language request and its intended outcome |
| Which work does it concern? | The ordered candidates (descriptive links, no duplicates) with type, Story Points, labels, blocking dependencies and complete thread; remaining capacity and its basis; the next sprint's existing items; process profile |
| What may be done? | Read only. No status, label, assignment, sprint or comment writes; the caller confirms and applies |
| What answer is expected? | Planned items in order with points and running total; held items with open questions; skipped items with reasons; unused points; first Story that did not fit |
| Who receives the answer? | Named caller and return location; expected next decision |

## Reply · Sprint Planning Coordinator fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Result, skipped work, block or failure in one sentence |
| What is ready? | The proposal with descriptive evidence links; a plan is never shown as completed work |
| What is unresolved? | Missing information, unanswered questions and gaps |
| Who acts next? | Named owner and next action; a recommendation is distinguished from an action taken |

The readable part stays above the agent block and must describe the same scope and outcome as the fields; a conflict blocks acceptance.

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `sprint-backlog-plan.input.v1` / `sprint-backlog-plan.output.v1`.

### Request envelope (Request standard)

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID or null, operation/run/step, actual source issue; a retry keeps the identity |
| Caller and target | Initiator kind `Flow` or `Assistant` and reference, target Skill `delivery-po-sprint-backlog-plan`, exact Skill and card revisions, receiver Sprint Planning Coordinator |
| Preset | The caller's preset reference and revision |
| Scope and bounds | Read only, expected OUT, finite budget, attempt cap, fallback owner |
| Return | Reply required, immediate destination, callback correlation, allowed continuation per outcome |
| Recovery | Checkpoint, pending owner, wake event |

### Skill fields

| Field | Requirement |
| --- | --- |
| `candidates` | Required: ordered issue references with current revisions, no duplicates; each with type, Story Points (or null), labels, blocking dependencies and complete thread. Formed and ordered by the caller (Scrum: Backlog view, open, not in a sprint, labelled `process/ready-for-planning`, backlog order) |
| `capacity` | Required: remaining points and their basis (configured velocity source, median of the last finished sprints or operator override); a missing value blocks, and the caller asks for it |
| `next_sprint_items` | Required: existing commitments and interrupted placements of the next sprint (may be empty, stated explicitly) |
| `dependency_projection` | Optional: the complete directed dependency projection; otherwise the Skill reads it. Unreadable or unsupported dependencies are a gap, not absence |
| `process_profile` | Required: profile and binding revision; decides plannable types and whether Bugs and Chores consume points |
| `return_destination` | Required: immediate caller, callback correlation and allowed continuation |
| `provenance` | Required: initiator kind (`Flow` or `Assistant`) and reference; for a manual request, the owner's request routed through the Gardener |
| `bounds` | Required: finite budget, attempt cap and fallback owner |

Input integrity is the only validation: each candidate exists, is readable and open; no duplicates; each has a type; capacity and profile are supplied; no other planning run has claimed the set. An invalid item returns untouched as `invalid_input:<reason>` (`invalid_input:closed`, `invalid_input:duplicate`, `invalid_input:unreadable`); valid items continue. Selection, filters, labels used for selection, the pool's order, schedules and resume windows are the caller's and are not fields of this card.

### Caller presets

| Preset (owner) | Fixed values | Supplied per invocation |
| --- | --- | --- |
| `plan-sprint-selection-v1`, alias `po-plan-sprint-fit-check-v1` (Sprint Planning Coordinator) | Initiator Assistant Sprint Planning Coordinator; target `delivery-po-sprint-backlog-plan`; receiver Sprint Planning Coordinator (same owner); profile of the run | The delivered candidates in order, capacity and basis, next-sprint items, bounds and the return to the Sprint planning commit checkpoint |
| `sprint-plan-direct-v1` (proposed) | Initiator Assistant Sprint Planning Coordinator; target `delivery-po-sprint-backlog-plan` | Proposed by this card and not yet declared by Sprint Planning Coordinator, so a card carrying it is returned unexecuted |

A manual request is not a separate caller: it reaches the owner through the Gardener and is recorded as `provenance` in that Assistant's preset; the call returns once to that Assistant.

### Callback (Callback standard)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted | Complete OUT, checked evidence, correlation, remaining gaps | Caller checks the OUT and follows only its declared continuation |
| Blocked | Missing or stale fields, unmet prerequisites, partial results, pending owner, wake condition | Supply the named evidence; no dependent effects |
| Failed / unexpected | Observed error, safe checkpoint, next owner | Reconcile before any separately permitted retry |

A duplicate reply reuses the saved disposition.

### Output fields

| Field | Content |
| --- | --- |
| `planned` | Issue reference, type, points and running total, in plan order; prerequisites placed before their dependents |
| `held` | Issue reference with its unanswered questions; the caller files one question card per question, reports `QUESTION_SENT` and holds the item at its checkpoint; `held[].question_cards[]` then lists each filed card's `request_id` (IDs only). No questions comment of the caller's own and no label; `process/needs-attention` only on the top Gardener's red escalation, through `scrum-route-v1` |
| `skipped` | Issue reference with reason: `under_review`, `type_not_plannable`, `unestimated_story`, `blocked_by:<ref>` or `after_stop` |
| `unused_points` | Remaining capacity after the selection |
| `first_not_fitting` | The first Story whose points exceeded the remaining capacity; the selection stops there |
| `gaps` | Unreadable dependencies or threads, named explicitly |
| `invalid` | `invalid_input:<reason>` items returned untouched |

The proposal is a recommendation and writes nothing. Confirmation, the held items' question cards and all placements belong to the caller (Sprint planning commit) through Publisher. The [coordinator contract](../../../scripts/scrum/sprint-planning-coordinator.cjs) checks these fields.

</details>

**Maintenance.** Native parent: Sprint backlog plan. Owning Assistant: Sprint Planning Coordinator. Calling Skill: Sprint planning commit. Standards: Base issue standard, Request standard, Callback standard, Skill standard; card exemplar Refinement · Ticket contracts. A change to this card requires checking the Skill and every caller preset above.
