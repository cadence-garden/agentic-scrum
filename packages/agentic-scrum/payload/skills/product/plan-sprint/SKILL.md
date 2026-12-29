---
name: delivery-po-sprint-backlog-plan
description: >-
  Sprint backlog plan, the fit check of sprint planning — turn the ordered candidates
  delivered on its card into a sprint admission proposal: skip rules, open-questions
  check, dependencies and velocity fill. Read-only. Context: story, bug, chore.
  Level: L3. Parent flow: plan-sprint-scrum.
---

# Sprint backlog plan — the fit check

## Metadata

| Field | Value |
|-------|-------|
| `level` | L3 |
| `compute` | judgment |
| `agent` | product-owner |
| `executor` | Sprint Planning Coordinator; the Product Owner hosts its steps until the `sprint-planning-coordinator` role is registered |
| `work_item_types` | story, bug, chore |
| `status` | active |
| `parent_flows` | plan-sprint-scrum |

Card: [Sprint backlog plan · Ticket contracts](ticket.md). Owner: Sprint Planning Coordinator,
which runs this Skill itself while it executes [Sprint planning commit](../../flows/sprint-planning/SKILL.md)
(preset `plan-sprint-selection-v1`). Until the coordinator's role is registered, the Product
Owner performs its steps. The Product Owner keeps product policy and the product decision on
the plan.

Selection only: it returns a proposal and writes nothing. It never picks the candidate pool
(backlog view, ready label), never reorders it, and leaves confirmation, question cards and
every write to the caller, which writes through Publisher.

## Inputs

What the card delivers: the ordered candidates the caller formed, each with type, Story
Points, labels, blocking dependencies and complete thread; the remaining capacity and its
basis; the next sprint's items (an explicit empty list is allowed); the process profile.

**Validate input integrity, and nothing else.** Each candidate exists, is readable and open,
appears once and has a type; capacity and profile are present; no other planning run has
claimed the set. An invalid item returns untouched as `invalid_input:<reason>`; valid items
continue.

## Plannable types

Confirmed functional Stories (with Story Points), Bugs and Chores. A nonfunctional
Story is treated like a Chore. An Epic, Spike, Task, Doc or unknown type is skipped
with its type as the reason; the ready label does not make it plannable.

## Rules, applied top down

1. **Skip** an issue already carrying the gate label: a person is reviewing it.
2. **Open questions.** Read the issue's final resolution with the same sources the
   [Answer Questions](cadence-resource:@cadence-garden/agentic-scrum/scrum-base:skills/flows/answer-questions/SKILL.md) reads: the body's open
   questions, refinement and meeting summaries, Dev investigation comments and
   questions addressed to a role, together with every later answer, including the
   Q/A session's answers comments. Questions still unanswered make the issue
   **held**: it stays in the backlog, and each unanswered question becomes one
   question card on the nearest owner's card up the planning runner's chain. Run by
   Sprint Planning Coordinator (a Product Owner sub-assistant), it files on the
   Product Owner · Question card. Run by the Product Owner itself, it decides inside
   its authority and sends a question beyond it to the installed process Gardener's
   question card (Scrum Gardener), never to its own card; a technical or
   verification question goes on as one `area` hop to Senior Developer or QA. The run
   reports `QUESTION_SENT`, holds the issue at its checkpoint with the card
   `request_id`s in `question_cards[]` (the Core reference shape) and resumes it
   once. It writes no questions comment and no label and requests none; under the
   profile's `questions_comment: render` (default `none`) one comment, written
   through Publisher, only renders exactly the filed cards' `request_id`s.
   Only the top Gardener marks `process/needs-attention`, on a red card it escalates,
   through `scrum-route-v1`. No role labels.
3. **Dependencies**, per the [directed delivery dependencies](cadence-resource:@cadence-garden/assistant-base:docs/process/provider-actions.md#directed-delivery-dependencies)
   contract: read the complete dependency projection and resolve transitive
   prerequisites. A prerequisite counts as done only when merged into the configured
   base or accepted as complete, not merely closed; parent hierarchy and prose never
   substitute for a blocking link. A prerequisite that is neither done nor already in
   the next sprint must come first: when it is itself a candidate that passes rules
   1, 2 and 4, plan it before the dependent and count it; otherwise skip the dependent
   and name the prerequisite. A prerequisite Story that does not fit is the stopping
   point. Unreadable or unsupported dependencies are a gap, not absence.
4. **Stories fill velocity.** A confirmed functional Story without Story Points is
   skipped and flagged for refinement. The first Story whose points exceed the
   remaining capacity stops the selection; never skip over it to smaller ones.
5. **Bugs and chores** carry no Story Points. Take them in their delivered order with
   the Stories, at no velocity cost, until the selection stops.

## Output

One proposal per card: planned issues in order with points and running total; held issues
with their unanswered questions for the cards and, once filed, `question_cards[]`; skipped
issues with reason codes (`under_review`, `type_not_plannable`, `unestimated_story`,
`blocked_by:<ref>`, `after_stop`); unused points; the first Story that did not fit; gaps;
invalid items. The [coordinator contract](../../../scripts/scrum/sprint-planning-coordinator.cjs)
encodes this shape.

## Checklist

- [ ] Card complete; invalid items returned untouched; the delivered order kept
- [ ] Gate-labelled issues skipped; held issues have their open questions listed for question cards, no label or comment
- [ ] Prerequisites first or the dependent skipped
- [ ] Unestimated Stories flagged; selection stopped at the first Story that does not fit
- [ ] No writes

Context routing: [delivery-po-sprint-backlog-plan](cadence-resource:@cadence-garden/agentic-scrum:docs/scrum/sprints/entry.md).
