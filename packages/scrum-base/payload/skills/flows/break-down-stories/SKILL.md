---
name: break-down-stories
description: Core Flow that picks admitted Stories waiting for a technical breakdown from the launching profile variant's board configuration, sends them with a filled Technical Breakdown card to Senior Developer and moves a Story to Technical Breakdown / Done only after the returned plan, Dev Tasks and criterion coverage read back.
---

Entry: Senior Developer

# Break Down Stories

Core Flow. Standard: Flow standard. Layout follows the Flow exemplar [Refine Backlog](../refine-backlog/SKILL.md).

## Purpose and trigger

**Outcome.** Every Story this pass picks up ends either with an accepted implementation plan, linked Dev Tasks and a coverage map that gives each parent acceptance criterion an owning task, or with an explicit open state (uncovered scope, question cards awaiting their answers, a partial or failed result) that names the decision owner and keeps the resume point. Delivery only receives Stories whose breakdown was checked, not merely claimed.

**Division of work.** This Flow decides *which* Stories are broken down; the entry Skill decides *how*. The Flow owns selection (filter, priority order, limit), the queue claim, the filled ticket, return acceptance, the source completion decision and the launch configuration. Technical Breakdown, owned by Senior Developer, performs only the breakdown and checks input integrity. Its catalog ID is the one recorded for it; the Skill keeps that ID.

**Trigger.** A manual request through the installed profile's Gardener, or the configured scheduler trigger of the launching profile variant. An empty selection ends the pass with no effects. Each trigger reads the board again; only claims and the saved checkpoint carry over.

**Non-goals.** No implementation, no QA work, no move to `Delivery / Ready` (the selected profile's routing Flow does that), no direct writes by this Flow.

## Inputs and participants

### Context selection

**Profile selection binding.** Selection, eligibility, claim and completion states are a binding the launching profile variant declares. The stage values in this section are the process-neutral default, used only when no profile declares a binding. A variant may replace the selection (for example `process/…` labels, Status or a named item), the claim and the completion state, provided it keeps this Flow's integrity checks: the exact item, no duplicates, a claim recorded before dispatch and read-back of every write. A process profile never has to use a Cadence stage (the Project "Flow" field). A declared binding that is missing or unverified blocks selection; it is never guessed.

| Context | Rule |
| --- | --- |
| Issue set | Declared only by the launching profile variant: filter, priority order and eligibility. Eligible means the declared eligibility state (default `Technical Breakdown / Ready`), acceptance criteria present and a refinement basis recorded. No duplicates. |
| Claim | The Flow claims each selected Story and confirms the declared claim state (default `In Progress`) before it dispatches. The claim belongs to the caller, not the Skill. |
| Limit | Per-pass and active limits come from the variant or the deployment. What does not fit waits for the next pass. |
| Prior work | Stories claimed by another run, or already broken down, are skipped. The Skill re-checks integrity only and hands back an unsuitable Story untouched as `invalid_input:<reason>`. |
| Profile | The launching variant's profile. It decides the output shape (Dev Tasks only, or Dev Tasks plus a parent Technical Breakdown comment), never what the Skill selects. |
| Checkpoint | A saved breakdown checkpoint, including one held on question cards (`waiting_on_cards[]`), is resumed rather than restarted. |

### Participants

| Participant | Role in this Flow | Skill and ticket |
| --- | --- | --- |
| Senior Developer | Receives the filled card and the Stories; runs the entry Skill | Technical Breakdown · card |
| Senior Developer (inside the entry Skill) | Produces the engineering plan per Story | Engineering plan · ticket |
| Senior Developer (inside the entry Skill) | Composes the Dev Tasks for an accepted plan and hands them to Publisher | Persist engineering plan · ticket |
| Publisher | Writes the Dev Tasks and the parent comment that Senior Developer composed, returns receipts ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)) | Called by Senior Developer, never by this Flow |
| Product Owner · Question card and the installed process Gardener's question card | Receive the question cards Senior Developer files for decisions beyond its authority; the card callback resumes the same breakdown checkpoint once | Question card |

The Senior Developer Assistant and the Technical Breakdown Skill are authored separately; this Flow links their issues only.

## Steps and handoffs

```mermaid
flowchart LR
  T[Trigger] --> S[Select and claim]
  S -->|empty| E[End pass]
  S --> D[Fill card, send with Stories to Senior Developer]
  D --> B[Skill: plan, Dev Tasks, parent comment]
  B --> A{Return acceptance}
  A -->|plan, tasks and coverage read back| OK[Technical Breakdown / Done]
  A -->|uncovered part or question card sent| HOLD[Keep checkpoint waiting on the cards]
  A -->|invalid_input| DROP[Release claim]
  HOLD -->|every card answered: resume once| B
```

| Step | Actor / Skill | Inputs | Outputs | Next condition |
| --- | --- | --- | --- | --- |
| 1 Select | This Flow | Variant board configuration, existing claims, saved checkpoint | Ordered Story set, claims confirmed `In Progress` | Empty set ends the pass; otherwise step 2. |
| 2 Fill and send | This Flow → Senior Developer | Card filled from the preset below, Stories attached | Acknowledgement only | Dispatch binding verified; otherwise blocked. |
| 3 Break down | Senior Developer runs | The card | Per-Story plan, Dev Task links, parent comment link, coverage | Inside the Skill: integrity check, then plan and persistence through Publisher. |
| 4 Accept the return | This Flow | OUT of the breakdown card, receipts | Done / held / `invalid_input:<reason>` per Story, checkpoint | See completion. |

### Ticket preset filled by this Flow

Schema: Technical Breakdown · Ticket contracts (inherits Request and Callback).

| Field | Value |
| --- | --- |
| Identity | Preset `break-down-stories.flow.183.entry.v1`; initiator kind `Flow`, initiator the resolved variant of this Flow. Request and upstream IDs, run and step stay stable across retries. |
| Recipient / target | Senior Developer / Skill; Flow, preset, Skill and card revisions pinned. |
| Input selection | The selected Stories, each with exact revision, acceptance criteria (IDs or quoted wording), Dev and QA refinement and material comments; repository and base targets; the variant's profile; the return destination. |
| Prior work | Existing `Dev:` children, an existing parent breakdown comment and saved receipts per Story; the pass checkpoint, including the question cards it waits on. |
| Scope and authority | `output_mode` `persist`; authority to create new Dev Tasks; edits to existing records only when granted explicitly. Nothing about implementation, QA or Delivery. |
| Bindings | Every write goes through Publisher: Dev Tasks, the parent comment composed by Senior Developer. The concrete handoff presets live with Senior Developer. A missing binding blocks only the write that needs it. `comment_binding` names only the route for the parent Technical Breakdown comment; this Flow never fills it with a questions-comment authority. |
| Bounds | Finite budget per pass and per Story, attempt cap and used count, stop condition, fallback owner. |
| Return route | Reply required to this invocation's exact destination; correlation, original return chain and checkpoint saved before the handoff. |
| Expected output | The full OUT: plans, Dev Task links with In scope / Out of scope / Parent acceptance criteria covered, parent comment link, criterion coverage, `question_cards[]`, outstanding scope. |

## Outputs

- Per Story: the accepted plan, Dev Task links with their scope sections, the parent Technical Breakdown comment link where the variant declares one, and the coverage map.
- `question_cards[]`: the `request_id` of every question card sent (may be empty), and outstanding scope with its resume condition.
- The Flow's own record: checkpoint, kept or released claims, and the source moved to its declared completion state (default `Technical Breakdown / Done`) for each verified Story.

## Completion and verification

A Story moves to its declared completion state (default `Technical Breakdown / Done`; a variant may declare no stage write) only when all of these hold, checked from the returned OUT and receipts:

1. The result correlates with the request ID, the Story revisions and the Skill and card revisions sent.
2. The Dev Task bodies and, where the variant declares it, the parent comment read back and match the accepted plan.
3. Coverage names an owning task for every parent acceptance criterion or part; nothing is left uncovered.
4. No question card in `question_cards[]` is still waiting for its answer.

Acknowledgement is recorded apart from execution and OUT acceptance. Anything less keeps the checkpoint, the outstanding scope and the decision owner, and the Story is not reported as Done. The selected profile's routing Flow later moves the Story to `Delivery / Ready`; a missing completion adapter returns blocked.

## Recovery

- **Replay or delayed callback.** Keep the request identity and reuse saved receipts; never create a second Dev Task or parent comment.
- **Missing binding or unverified dispatch.** Block only the dependent step and report the gap.
- **Invalid Story.** Returned untouched as `invalid_input:<reason>`; release its claim.
- **Question beyond Senior Developer's authority.** Senior Developer files a question card (one `area` hop on the Product Owner question card for product scope or acceptance, otherwise the installed process Gardener's card) and reports `QUESTION_SENT`; keep the breakdown checkpoint. The run resumes once from it, without reselection, when every waited card has an answer; a later replacing answer is applied through `how_to_undo` without a second resume. No questions comment is posted: the breakdown card declares no such permission, so the cards return to the caller in `question_cards[]` with no write. A Flow never grants itself a comment binding.
- **Partial result.** Keep claims and checkpoint; the next trigger continues without repeating confirmed writes.
- **Cancellation.** Stop before the next dispatch and record the stop point.

## Profile routing

Each profile variant declares its own output shape (Dev Tasks, and whether a parent Technical Breakdown comment is written), trigger and limits. Exactly one variant is resolved per invocation; variants are alternative bindings, not parallel calls. Those values live in the selected profile's variant, never in this file; each variant links this Flow.

## Launch configuration

| Setting | Binding |
| --- | --- |
| Start | Through the installed profile's variant: by its start system only when that profile registers the variant; otherwise a manual request through that profile's Gardener. Variants reference this Flow, never the reverse. |
| Family registration | `register: false`; this Flow is the canonical family. |
| Target | Senior Developer with Skill and the preset above. |
| Schedule | Each variant reads its own loop interval; variant schedules are configured paused. Nothing new is registered here. |
| Limits | Pickup and active limits from the variant or deployment, plus per-Story bounds; overlapping triggers reconcile the same request and claims. |

## Known gaps

- Senior Developer's matching Publisher handoff presets are pending its owner's update.
- The pinned runtime source still selects inside the Skill; this Flow's board configuration is the catalog rule.
- No evaluation run is pinned for this family; worked example. Readiness of this definition is not proof of live execution.
- The scheduled task and Flow chat named on the issue are configuration references; verify registration, target and callback before claiming operation.

## Metadata

| Setting | Value |
| --- | --- |
| compute | mechanical |

