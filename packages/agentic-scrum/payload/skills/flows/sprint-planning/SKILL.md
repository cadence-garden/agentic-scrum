---
name: plan-sprint-scrum
description: >-
  Sprint Planning Coordinator plans the next sprint from the ordered candidates the
  caller delivers on the Sprint planning commit card: takes the team velocity, finds or
  creates the next sprint, fits the candidates through the Sprint backlog plan card,
  gets the Product Owner's product decision and one confirmation, then applies and
  reads back the plan through Publisher.
---

# Plan the next sprint

## Metadata

| Field | Value |
|-------|-------|
| `level` | L2 |
| `compute` | judgment |
| `status` | active |
| `orchestrator` | product-owner |
| `executor` | Sprint Planning Coordinator; the Product Owner hosts its steps until the `sprint-planning-coordinator` role is registered, and reports Skill `plan-sprint-scrum` while hosting its steps |
| `activities` | delivery |
| `upstream` | the caller's ordered candidates (Scrum: issues labelled `process/ready-for-planning` in the configured Backlog view) |
| `downstream` | `break-down-stories-scrum` and `implement-stories-scrum` for planned issues |

Skill id `delivery-sprint-planning-commit`, installed as `plan-sprint-scrum`. Card:
[Sprint planning commit · Ticket contracts](ticket.md). Executor: Sprint Planning
Coordinator (`sprint-planning-coordinator`), the sprint-facing part of the Product Owner
that the Scrum layer adds. The Product Owner keeps the product decision on the plan; the
operator gives the one confirmation through the Gardener; Publisher performs every write.

**Executor registration.** No `sprint-planning-coordinator` role is registered in this package yet. Until it is, the Product Owner receives the card and performs
the coordinator's steps below, exactly as written; nothing else changes.

## Who gives what to whom

| Who | Gives | To |
| --- | --- | --- |
| Caller: Plan Sprint · Scrum, Scrum Master or Product Owner (a manual request through the Gardener is recorded as provenance) | The filled card with the ordered candidates it formed, the planning window and the velocity source | Sprint Planning Coordinator |
| Sprint Planning Coordinator | The fit-check card `plan-sprint-selection-v1` with the delivered candidates, remaining capacity and next-sprint items | Itself, running [Sprint backlog plan](../../product/plan-sprint/SKILL.md) ([card](../../product/plan-sprint/ticket.md)); it returns a proposal and writes nothing |
| Sprint Planning Coordinator | The plan table, once | The Product Owner for the product decision and the operator through the Gardener for an explicit yes, on the same checkpoint |
| Sprint Planning Coordinator | One question card per unanswered question on a held issue | The Product Owner · Question card |
| Sprint Planning Coordinator | Every confirmed write, each carrying the operator's yes | Publisher, the sole writer, as publication requests |
| Publisher | A learn request when the garden has no bound milestone capability | The Gardener, which supplies the garden's iteration binding |
| Sprint Planning Coordinator | The card's output ticket: planned, held and skipped issues, points against velocity, receipts, checkpoint | The immediate caller |

## Load for this invocation

Require the installed selected Plant API. Use the caller's confirmed `selectedContext`
containing `consumer` and its selected profile, semantic contexts and project additions:

```js
const {consumer, profile = 'legacy', contexts = [], projectContexts = [],
  projectAdditions = []} = selectedContext;
plant.assertDirectContext({profile});
const planningContext = plant.resolveContext({consumer, profile, contexts,
  projectContexts, projectAdditions, capabilityId: 'plan-sprint-scrum'});
```

An omitted profile retains legacy compatibility; never omit or replace a profile
already selected by the caller. For contextual planning, select every applicable
semantic context before its operation, including `execution`, `bindings` and
`tracker` for planning intake and any additional contexts required by later effects.
Preserve wrapper-owned `projectContexts` and confirmed `projectAdditions`; wrapper
IDs only scope additions and do not select shared modules. Missing API support,
unknown contexts, missing required sources or integrity failures stop the dependent
action; do not retry with a legacy profile or generate substitutes.

Load all returned descriptors, including the complete selected
[Product Owner interface](cadence-resource:@cadence-garden/agentic-scrum/scrum-base:agents/product-owner/interface.md),
[deployment bindings](cadence-resource:@cadence-garden/assistant-base:instructions/deployment-bindings.md),
[tracker item types](cadence-resource:@cadence-garden/assistant-base:instructions/tracker-item-types.md),
[tracker needs-attention](cadence-resource:@cadence-garden/assistant-base:instructions/tracker-needs-attention.md) and the
actual selected PO binding's `sprint_planning` section. Existing scoped consumer
additions apply last; no generated PO wrapper or empty configuration is required.
Missing planning bindings stop the dependent action. Use [the plan and comment layouts](templates.md).
[Sprint backlog plan](../../product/plan-sprint/SKILL.md) owns the selection rules in step 4.

## Entry: the caller forms the candidate set

The caller, not the coordinator, decides which issues are candidates and in which order,
then fills the [card](ticket.md) with its preset and sends card + inputs to Sprint Planning
Coordinator:

- **Plan Sprint · Scrum**, this Flow's own entry (`plan-sprint.flow.182.entry.v1`), and the **Product Owner**
  (`po-plan-sprint-direct-v1`) read the configured `sprint_planning.backlog_view` in its own
  order (top = highest priority) through `board.list_items`. Candidates are open issues not in
  any sprint that carry `process/ready-for-planning`, with their labels, type, Story Points,
  assignee, blocking dependencies and complete comment thread. A missing view binding or
  unverified ordering stops before the card is sent; never substitute another order. If
  `process/ready-for-planning` or `process/needs-attention` is not bound in the deployment
  (`labels.allowed`) or absent from the repository, stop with `blocked: unbound:<label>`.
  No Cadence stage (Project "Flow" field) is read or required.
- **Named items.** When the operator names issues ("plan ITEM-41 and ITEM-42"), only those are
  candidates, in the given order; each still passes every check of steps 4 and 6, and one that
  fails is reported with the failed check.
- **Scrum Master** (`sm-plan-sprint-request-v1`) sends the candidates it forms when the next
  planned sprint lacks a plan.

## 1. Validate the card

Validate the card's required fields and the input integrity of each candidate, and nothing
else: it exists, is readable and open, appears once, has assessable content and is not
claimed by another planning run; the set is within the caller's stated limit. An incomplete
card is returned unexecuted with the reason. An invalid candidate is returned untouched as
`invalid_input:<reason>`; the rest continue in the delivered order. The coordinator never
reads a backlog view, never adds or reorders candidates and never decides which issues are
planning-ready.

## 2. Resolve the sprints

Through the project's iteration binding resolve the current sprint and the next one,
from the configured calendar. The next sprint exists: plan into it. It does not
exist: plan against "to be created: {title} {start}–{end}" from the calendar; the
creation is part of the plan and happens only after the confirmation (step 5) and is applied in step 6.
When Publisher reports no bound `taxonomy.ensure_milestones`, stop with Publisher's learn
request; the Gardener supplies the garden's iteration binding and Publisher retries. No
role adds the sprint itself. Read the next sprint's current items and their Story Points.

**Finish an interrupted plan first.** The ready label is removed last (step 6), so an
item in the next sprint that still carries `process/ready-for-planning` is left from an
interrupted apply. It is **completion** work, separate from admitting new candidates:
list it with its exact missing writes (status, assignee, label removal) and never plan
it again. An item in the sprint without the label is complete or placed by a person and
is never touched; one that carries the gate label is reported and left until a person
clears it.

## 3. Take the velocity

Use the card's `velocity_source`: the velocity the project already keeps when
`sprint_planning.velocity.source` names one (a configured number, a document or a report),
or the median of Story Points done in the last finished sprints (`window`, default five),
counting only issues Done within each sprint, read through `item.list` filtered by each
finished sprint. Fewer finished sprints than the window: use the median of the ones
available and state the count. Show the value with its basis: which sprints and their
points, or the source. The operator may override it for this plan. Too little history
(no finished sprint with points) is a gap: ask for a number.

Remaining capacity = velocity minus the points already in the next sprint; completion
items are in the sprint, so their points count here once. No capacity admits no new
candidates but never discards completion work. With no capacity and nothing to
complete, report the sprint as full and stop before any write.

## 4. Fit check, by card

Fill the [Sprint backlog plan card](../../product/plan-sprint/ticket.md) with the preset
`plan-sprint-selection-v1`: the delivered candidates in the delivered order, the remaining
capacity and its basis, the next sprint's items, the profile, bounds and the return to this
checkpoint. Run [Sprint backlog plan](../../product/plan-sprint/SKILL.md) on it: skip rules,
the open-questions check, dependencies and filling the remaining capacity, stopping at the
first Story that does not fit. The returned proposal is the plan: planned issues with running
totals, skipped issues with reasons, held issues with their open questions, unused points and
current-sprint leftovers to report. The fit check writes nothing.

## 5. Confirm once

Show the [plan table](templates.md#plan-table): velocity and basis, the next sprint
(or the one to be created) and its existing load, each planned issue with points and
the running total, the status and assignee each will get, items to complete from an
interrupted apply, each skipped or held issue with its reason, and unused points.
The same checkpoint goes to the Product Owner, whose accept or change of the plan's
priorities is recorded with the confirmation, and to the operator through the Gardener.
Wait for an explicit yes. A no ends the run with no writes.
A change by the Product Owner or edits from the operator update the plan and it is shown
again. No product decision and yes, no writes.

The plan table is the run's one question. Put everything the person decides into it:
an oversized Story to split or defer is a skipped row with its reason, and a velocity
the card or its source gives is shown with its basis, never asked again. Never ask the
person for what a card, a file or the tracker holds (issue threads, dependencies, the
sprint's items): read it, or report it as a gap the plan names. Ask separately only
what the person alone holds and the plan cannot show, such as a velocity with no source.

## 6. Apply and read back

Every write below is one publication request to Publisher, the sole writer, carrying the
operator's yes as its authority; read back Publisher's receipts. A Publisher gap
returns `blocked` and starts the Publisher learning flow, never a direct write.

First, when the plan creates the next sprint: Publisher's `taxonomy.ensure_milestones` with the
calendar's dates, then read it back.

Then completion items, then planned issues, each re-read first: an issue that has
gained the gate label since the yes is skipped and reported, and so is a completion item
a person has since removed from the sprint (never relinked) and a planned issue that is
now in a sprint without the ready label or has lost the label. Publisher writes, in this
order and only those still missing: `item.link_milestone` to the next sprint (never
for an item already in it), `item.set_status` to the in-sprint status (only from an
unset or pre-sprint status; a status a person moved elsewhere is left alone),
`item.assign` the configured account when `sprint_planning.assignee` is set (added, never
replacing existing assignees), and last `item.tag` to remove `process/ready-for-planning`. A null assignee leaves assignees as they are: the
operator's confirmed plan is the explicit direction the default-assignee rule allows.
Planned issues do not get the gate label: the operator has just reviewed them.

Per held issue: read its open planning cards through `bindings.card_ledger`; file one
question card per unanswered question that has none, on the Product Owner · Question card
as [Sprint backlog plan](../../product/plan-sprint/SKILL.md) rule 2 routes it; a technical or
verification question goes on as one `area` hop to Senior Developer or QA. Report
`QUESTION_SENT` and hold the issue at this run's checkpoint with the cards' `request_id`s in
`question_cards[]` (`waiting_on_cards[]`); it stays in the backlog and resumes once when
every waited card has an answer. Planning writes no gate label and requests none, and
writes no questions comment of its own. Only under the profile's `questions_comment:
render` (default `none`) one [question cards comment](templates.md#question-cards-comment),
written through Publisher, renders exactly the filed `request_id`s, never twice.
`process/needs-attention` appears only when the top Gardener escalates a red card,
through `scrum-route-v1`.

Read every write back. Stop at the first failed or uncertain write and report what was
applied, what failed and what was not attempted; a re-run completes it through step 2,
and a re-run after a complete apply finds nothing to do and writes nothing. The
[sprint planning contract](../../../scripts/scrum/sprint-planning-contract.cjs) and the
[coordinator contract](../../../scripts/scrum/sprint-planning-coordinator.cjs) encode
these decisions; their tests cover each interruption point, the card checks and the
single confirmation. Never move, edit or relabel anything else.

## 7. Report

Return the card's output ticket to the immediate caller: planned issues and points against
velocity, unused points, held issues with their `question_cards[]`, skipped issues with
reasons (including `invalid_input:<reason>`), Publisher receipts and the checkpoint, and
leftovers still open in the current sprint (reported, not moved). Held issues resume on
their cards' answers;
[Answer Questions](cadence-resource:@cadence-garden/agentic-scrum/scrum-base:skills/flows/answer-questions/SKILL.md)
takes the cards the top Gardener escalates to the person.

## Checklist

- [ ] Card complete; invalid candidates returned untouched; candidates planned only from the delivered set, in its order
- [ ] Velocity from the card's source, with its basis
- [ ] Next sprint found, or created through a bound capability and read back
- [ ] Fit check sent on the Sprint backlog plan card (`plan-sprint-selection-v1`)
- [ ] Held issues filed as question cards (`question_cards[]`), never labelled, and left in place
- [ ] Stopped at the first Story that does not fit; bugs and chores taken in order without points
- [ ] The Product Owner's product decision and one confirmation before any write; every write a Publisher request, read back
- [ ] One question to the person: the plan table; nothing asked that a card, file or tracker holds

## Related

| Flow or Skill | When |
|------|------|
| `discovery-backlog-questions-resolve` | Held issues' question cards escalated to the person |
| `delivery-technical-breakdown` | Planned issues assigned to the developer |
| `discovery-po-backlog-prioritize` | Optional ranking before this Skill (preset `plan-sprint-prioritize-v1`); this Skill does no ranking |

Context routing: [plan-sprint-scrum](cadence-resource:@cadence-garden/agentic-scrum:docs/scrum/sprints/entry.md).
