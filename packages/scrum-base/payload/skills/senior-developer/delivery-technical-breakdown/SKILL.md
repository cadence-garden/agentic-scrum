---
name: delivery-technical-breakdown
description: Turn a caller-delivered set of admitted Stories into an accepted, proportional implementation plan and, in persist mode, verified linked Dev Tasks plus one parent Technical Breakdown comment; executed by Senior Developer for the Break Down Stories Flow or for Senior Developer's own direct requests.
---

# Technical Breakdown

Owner: Senior Developer · Ticket: [ticket.md](ticket.md)

Standard: Skill · Issue standard

## Purpose

Break each delivered Story down, and nothing more. For every valid item this Skill produces a plan that the caller can accept: ordered steps, purpose, risks, dependencies and a mapping of each parent acceptance criterion to the work that delivers it. When the selected profile asks for `persist`, it also leaves the plan on the tracker as linked Dev Tasks and one parent **Technical Breakdown** comment that names, per criterion or part, the task that owns it. Direct planning returns the plan with no tracker and no delivery-window context.

Choosing, filtering, ordering and scheduling Stories belong to the caller (Skill boundary rule). This Skill does not implement, run QA work or move the Story to Delivery / Ready; the selected profile's routing Skill does the last one. The optional planning operation of Implementation Planner (owner) is planned and is not a step here.

**Executor.** Senior Developer owns scope resolution, the reviewed plan and reconciliation of linked Dev Tasks. A standalone callable binding for the whole operation is unverified.

## Who calls it

Two entry kinds exist, Flow and Assistant. A manual request from the owner goes through the Gardener to Senior Developer, which forms the item set and becomes the initiator; the request is kept as `provenance`, not as a third caller.

| Caller and preset | When | What it supplies | Returns to |
| --- | --- | --- | --- |
| Flow Break Down Stories, through exactly one installed profile variant; family preset | A configured-trigger pass over the `Technical Breakdown / Ready` queue | The set formed by the Flow's board configuration, criteria, refinement basis, targets, Publisher bindings, claim evidence, finite bounds, saved checkpoint; `output_mode` = `persist` | The same Flow checkpoint |
| Senior Developer, `senior-developer-breakdown-direct-v1` (presets) | A direct bounded planning or breakdown request, including a manual one | The Stories named in the request, acceptance evidence, targets, profile, `output_mode` and, for `persist`, Publisher route and authority; no queue claim | The requester, through Senior Developer |

The caller keeps its own claims, checkpoint and the decision to set Technical Breakdown / Done.

## Inputs and prerequisites

One filled [ticket.md](ticket.md) (card) with the Stories attached. Required: `items[]`, `targets`, `profile`, `output_mode`, `return_destination`, `provenance`; for `persist` also `persistence` and `comment_binding`. Optional: `prior_effects`, `checkpoint_ref`. An incomplete card is returned unexecuted with the missing field named.

Each item carries its exact revision, its acceptance criteria (ID or quoted wording) and its refinement basis (Dev/QA refinement and material comments). Writes need a Publisher route (Publisher, [Patterns 13 · Write through the Publisher](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)); Senior Developer composes all content and Publisher writes it.

## Procedure

1. **Check input integrity, and only that.** The card is complete (targets; for `persist` also identity, scope and create or edit authority), otherwise `blocked` with the missing field. Per item: it exists, is readable and open; the set has no duplicates and fits the per-call limit; it has acceptance criteria and a refinement basis; no other run claims it; no matching `Dev:` child exists. A failing item goes back untouched as `invalid_input:<reason>` (`closed`, `duplicate`, `over_limit`, `no_criteria`, `claimed`, `already_broken_down`); the others continue. No selection, board filter, ordering or eligibility rule runs here.
2. **Reconcile earlier effects.** Load the last checkpoint and, for a resumed item, the Dev Tasks and breakdown comment it recorded. Settle any uncertain write before retrying it; changing an existing record needs explicit targeted edit authority.
3. **Prepare the plan.** Send a filled [Engineering plan ticket](../delivery-dev-breakdown-plan/ticket.md) to the same owner for [Engineering plan](../delivery-dev-breakdown-plan/SKILL.md) (card, preset `breakdown-plan-v1`). It returns ordered steps, purpose, risks, dependencies, the acceptance mapping and, per proposed task, In scope, Out of scope and Parent acceptance criteria covered.
4. **Settle open scope** (see *Open questions* below). Senior Developer decides a question inside its technical authority and reports the decision; every question beyond it becomes one question card and holds only the dependent step at this checkpoint. Uncovered parts are settled the same way before the plan counts as accepted. Questions are never posted as a tracker comment: the card authorizes no questions comment (`comment_binding` covers only the parent Technical Breakdown comment), so the filed cards return to the caller in `question_cards[]` with no write.
5. **Persist Dev Tasks** (`persist` only). For each accepted task send a filled [Persist engineering plan ticket](../delivery-dev-subtasks-update/ticket.md) to [Persist engineering plan](../delivery-dev-subtasks-update/SKILL.md) (card, preset `breakdown-record-v1`), which hands the composed Task to Publisher. Compare each returned readback with the accepted plan.
6. **Post the parent comment** (`persist` only). Compose one **Technical Breakdown** comment (see below), hand it to Publisher and read the saved comment back against the verified task bodies. Without a comment binding, return the prepared text as outstanding.
7. **Return** plans, invalid items, task links, comment link, coverage, `question_cards[]` and checkpoint through the OUT. The caller decides Technical Breakdown / Done; the selected profile's routing Skill later moves the Story to Delivery / Ready.

```mermaid
flowchart TD
  A["Senior Developer receives card with the item set"] --> B{"Card complete?"}
  B -->|No| X["blocked: missing field"]
  B -->|Yes| C{"Item passes integrity check?"}
  C -->|No| K["invalid_input:reason, item untouched"]
  C -->|"Yes / resume"| D["Engineering plan via delivery-dev-breakdown-plan"]
  D --> E{"Uncovered part or blocking question?"}
  E -->|Yes| Q["Decide inside authority, or file a question card: QUESTION_SENT; checkpoint waits on the cards"]
  Q -->|"every card answered: resume once"| D
  E -->|No| F{"output_mode persist?"}
  F -->|No| R["Return plan"]
  F -->|Yes| G["Dev Tasks via delivery-dev-subtasks-update and Publisher, read back"]
  G --> H["Parent comment via Publisher, read back"]
  H --> Z["Return plan, links, coverage; caller decides Done"]
```

### Open questions

Senior Developer runs this Skill itself and decides under the Senior assistant mindset:

- **Inside its authority** (technical plan, approach and breakdown): it decides, records the decision in the plan and reports "decided X, level, basis, can redo by <undo>". No card is filed.
- **Product scope or acceptance**: one card as an `area` hop on the Product Owner · Question card (*Where it forwards*, *Other areas* of the Senior Developer · Question card).
- **Beyond its authority otherwise** (process authority, or a decision only the person holds): one card on the installed process Gardener's question card.
- Never on Senior Developer's own card. A helper Assistant working for this breakdown asks on that card.

Each card carries `sources_checked`, options, recommendation, the held step and `checkpoint_ref`, and is reported as a non-terminal `QUESTION_SENT` with its `request_id`; the request stays open (delegation status). The checkpoint records `waiting_on_cards[]`. The run resumes once from it, without reselection, when every waited card has an answer at any level, or when `stub_if_unanswered` applies past `answer_by` (recorded); with no stub the item stays held and is reported. A later replacing answer (yellow first, then the person's) is applied through `how_to_undo`, without a second resume. A question a card can carry never ends the run with `NEEDS_CONTEXT`, and no free-text `open_decisions` list is returned.

### Dev Task scope and parent comment

Every Dev Task body states its **In scope** work, its **Out of scope** work and the **Parent acceptance criteria covered**, naming each criterion by parent ID or wording. When a task owns only part of a criterion it names the observable result it delivers and which task owns the rest. This holds even when one task covers the whole Story.

The parent comment lists every criterion or part with the actual Dev Task link and its contribution. Where several tasks or PRs share a criterion it says what each one is responsible for and where the combined result is verified, and links existing PRs when known. Uncovered parts are listed openly. The comment identity is checkpointed with the task receipts.

## Result / OUT

`outcome` = `accepted`, `partial`, `blocked` or `failed`, with request correlation and exact revisions. Per item: the plan, `dev_tasks[]` (`created`, `reused` or `skipped` with readback of scope, criteria, owner and state), `breakdown_comment` (link and readback, or prepared text and the missing writer), `coverage` and `outstanding`; plus `invalid_items[]` and `question_cards[]` (the `request_id` of each card sent, possibly empty). A plan or draft is never reported as persisted. Direct planning returns the plan and its `question_cards[]` only. A held item keeps the original checkpoint with its `waiting_on_cards[]`.

## Handoffs to other owners

| Situation | Goes to |
| --- | --- |
| Dev Task write and readback; parent comment | Publisher; a missing binding blocks the task write and leaves the comment outstanding |
| Product-scope or acceptance question | One `area` hop on the Product Owner · Question card; the card callback resumes this checkpoint once |
| Other question beyond Senior Developer's authority | The installed process Gardener's question card; the card callback resumes this checkpoint once |
| Move to Delivery / Ready | The selected profile's routing Skill, after the caller's Done decision; next Flow |

Senior Developer never executes another owner's Skill.

## Stops and recovery

- A missing required binding or setting blocks only the dependent work.
- On interruption keep verified plans and tasks, file a card for a missing decision beyond Senior Developer's authority and continue with the other items.
- Before completing an outstanding authorized write, reconcile the recorded tasks and comment; never create a duplicate Dev Task or a second breakdown comment.
- An ordinary rerun never processes a parent that already has a matching `Dev:` child: the caller does not select it, and step 1 returns it as `invalid_input:already_broken_down`.
- A duplicate request returns the saved disposition and repeats no effect.

## Compute and limits

| Setting | Value |
| --- | --- |
| `agent` | senior-developer |
| compute | judgment |
| Batch | The delivered set exactly as delivered, one item after another; one plan and its Dev Tasks per item; per-call limit from the card bounds |
| Budget | Finite bounds, permitted effects, attempt cap and fallback owner come from the ticket; unset values block the affected work |
| Readiness | Authored contract only; the pinned Assistant Base source still selects inside the Skill, so its adoption of this boundary is pending; no evaluation of this revision; actual usage unknown without receipts |

