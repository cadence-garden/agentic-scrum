---
name: refine-backlog
description: Core Flow that selects up to five backlog items from the launching profile variant's board configuration, delegates their refinement to the Refinement Coordinator and accepts an item as refined only when every expected contributor has returned an explicit disposition and Product Owner has resolved it.
---

Entry: Refinement Coordinator

# Refine Backlog

Flow exemplar of this package (label `cadence-exemplar`). Standard: Flow standard.

## Purpose and trigger

**Outcome.** Each selected backlog item leaves the pass either refined (a complete contributor disposition set, a Product Owner resolution and QA scenarios) or explicitly `incomplete` with the pending contributor named, so planning only ever sees items that were actually discussed by everyone who had to be asked.

**Division of work.** The Flow decides *which* items are refined; the entry Skill decides *how*. This Flow owns selection (filter, priority order, limit), claims, the filled ticket, return acceptance, the completion decision and the launch configuration. The Skill [discovery-meeting-refinement-hold](../../refinement-coordinator/discovery-meeting-refinement-hold/SKILL.md) only refines what it receives and re-checks input integrity.

**Trigger.** A manual request (through the Gardener of the installed profile) or the configured scheduler trigger of the launching profile variant. An empty selection ends the pass without effects. Every trigger re-reads the board; nothing carries over except claims and the saved checkpoint.

**Non-goals.** No iteration selection, no planning, no Delivery start, no status writes by the Flow itself, no Architect review (disabled in refinement until the Architect role is described).

## Inputs and participants

### Context selection

**Profile selection binding.** Selection, eligibility, claim and completion states are a binding the launching profile variant declares. The stage values in this section are the process-neutral default, used only when no profile declares a binding. A variant may replace the selection (for example `process/…` labels, Status or a named item), the claim and the completion state, provided it keeps this Flow's integrity checks: the exact item, no duplicates, a claim recorded before dispatch and read-back of every write. A process profile never has to use a Cadence stage (the Project "Flow" field). A declared binding that is missing or unverified blocks selection; it is never guessed.

| Context | Rule |
| --- | --- |
| Issue set | Declared by the launching profile variant (source, filter, priority order). One to five issues, no duplicates. |
| Limit | Five per run, equal to the Skill's per-call limit. The rest waits for the next trigger; skipped slots are not refilled. |
| Prior work | Items claimed by another run are not selected. Items returned earlier as `invalid_input:<reason>` are dropped or re-selected on a later run. |
| Expected contributors | For every item: Dev and QA always, then Product Owner resolution once the contributor set is complete. The Flow declares this list; the Coordinator fills each contributor's own ticket. |
| Profile | The launching variant's profile; question routing follows [discovery-open-questions-route](../../question-router/discovery-open-questions-route/SKILL.md). |
| QA scenario context | The existing QA refinement comment and its revision, or null with a reason. |

### Participants

| Participant | Role in this Flow | Skill and ticket |
| --- | --- | --- |
| Refinement Coordinator | Receives the filled ticket and runs the entry Skill | [discovery-meeting-refinement-hold](../../refinement-coordinator/discovery-meeting-refinement-hold/SKILL.md) · [ticket](../../refinement-coordinator/discovery-meeting-refinement-hold/ticket.md) |
| Refinement Coordinator (same owner, inside the entry Skill) | Sends each contributor its ticket, collects dispositions, deduplicates questions, writes the facilitation summary | [discovery-po-meeting-refinement-facilitate](../../refinement-coordinator/discovery-po-meeting-refinement-facilitate/SKILL.md) · [ticket](../../refinement-coordinator/discovery-po-meeting-refinement-facilitate/ticket.md) |
| Senior Developer | Dev contribution per item | discovery-dev-refinement-comment · ticket |
| QA | QA contribution and scenarios per item | discovery-qa-refinement-comment · ticket |
| Product Owner | Resolves each complete item: accept, revise or defer; holds final product acceptance | [discovery-po-meeting-refinement-resolve](../../product-owner/discovery-po-meeting-refinement-resolve/SKILL.md) · [ticket](../../product-owner/discovery-po-meeting-refinement-resolve/ticket.md) |
| Question Router | Names the respondent and opportunity for open questions raised in the round | [discovery-open-questions-route](../../question-router/discovery-open-questions-route/SKILL.md) · [ticket](../../question-router/discovery-open-questions-route/ticket.md) |
| Publisher | Performs every write the Skills compose (comments, status) and returns receipts ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)) | Called by the owning Assistants, never by this Flow |
| Architect | Disabled in refinement | discovery-arch-epic-review · ticket (not invited) |

## Steps and handoffs

```mermaid
flowchart LR
  T[Trigger] --> S[Select and claim up to 5]
  S -->|empty| E[End pass]
  S --> D[Fill ticket, send to Refinement Coordinator]
  D --> R[Entry Skill: Dev, QA, then PO per item]
  R --> A{Return acceptance}
  A -->|complete set + PO resolution| OK[Record refined]
  A -->|missing disposition| INC[Record incomplete + pending contributor]
  A -->|invalid_input| DROP[Release claim, re-select later]
```

| Step | Actor / Skill | Inputs | Outputs | Next condition |
| --- | --- | --- | --- | --- |
| 1 Select | This Flow | Board configuration of the launching variant, existing claims, saved checkpoint | Ordered issue set (0 to 5), claims | Empty set: end. Otherwise step 2. |
| 2 Fill and send | This Flow → Refinement Coordinator | Ticket filled from the preset below, the issues attached | Acknowledgement (not completion) | Dispatch binding verified; otherwise blocked. |
| 3 Refine | Coordinator runs [discovery-meeting-refinement-hold](../../refinement-coordinator/discovery-meeting-refinement-hold/SKILL.md) | The ticket | Per-item results | Inside the Skill: integrity check, then step 3a to 3c per admitted item. |
| 3a Facilitate | Coordinator runs [discovery-po-meeting-refinement-facilitate](../../refinement-coordinator/discovery-po-meeting-refinement-facilitate/SKILL.md) | Admitted item, expected contributor list | One disposition per contributor, facilitation summary | Dev before QA; PO only after a complete set. |
| 3b Contribute | Dev, QA | Their own tickets | `contributed`, `not_applicable` or `blocked`; QA scenarios | Silence within the bound becomes `missing_response`. |
| 3c Resolve | Product Owner runs [discovery-po-meeting-refinement-resolve](../../product-owner/discovery-po-meeting-refinement-resolve/SKILL.md) | Ticket, complete disposition set | Accept, revise or defer with the resolution summary | Only with a complete set. |
| 4 Accept the return | This Flow | Output | Refined / `incomplete` / `invalid_input:<reason>` per item, checkpoint | See acceptance. |

The contributor branches join per item: the join needs an explicit disposition from every expected contributor. `not_applicable` carries a short reason; `blocked` names the missing input; an absent answer is `missing_response` and never satisfies the join.

### Ticket preset filled by this Flow

Schema: Refinement · Ticket contracts (inherits Request and Callback).

| Field | Value |
| --- | --- |
| Identity | Preset `refinement.flow.172.entry.v1`; initiator kind `Flow`, initiator the launching variant of this Flow; stable request ID kept across retries. |
| Recipient / target | Refinement Coordinator / Skill; Skill and contract revisions pinned. |
| Input selection | The selected issue set, the launching variant's profile and the return destination; current bodies, fields and comments optional. |
| Prior work | Operation, checkpoint and claims of this Flow. |
| Scope and authority | Requested outcome, permitted contributions, allowed publication destinations and finite bounds. Nothing beyond that is implied. |
| Contribution context | Expected contributors per item with their Skills and tickets (table above), in the order Dev, QA, PO. |
| QA scenario context | Existing QA comment and revision, or null with a reason. |
| Return route | Original caller, correlation, exact callback destination and allowed continuation, fixed before dispatch. |
| Expected output | Per-item decision, evidence, `question_cards[]`, QA scenarios, `contributions[]` with one disposition per expected contributor, checkpoint. |

## Outputs

- Per item: decision and resolution summary, contributor dispositions, `question_cards[]` (the `request_id` of each question card the Coordinator filed on the Product Owner · Question card for a question still open at a hold; never a free-text question list), the QA scenarios with source references and coverage gaps. A held item resumes once when every card it waits on has an answer. A questions comment is written only under the profile's `questions_comment: render`, as a rendering of those cards.
- For refined items the facilitator's completion write (the profile's completion state, default `Refinement / Done`, read back) through Publisher, with receipt.
- The Flow's own record: checkpoint, released or kept claims, and the list of `incomplete` items with the pending contributor.
- Text others read (contribution and resolution comments, the resolution summary and the return text) names people by tracker handle only, never with a role label; a role may stay only in internal routing fields.

The QA refinement comment is retained as the scenario source for verification after implementation.

## Completion and verification

An item counts as refined only when all of these hold, verified from the returned output and receipts:

1. Every expected contributor returned `contributed`, `not_applicable` (with reason) or `blocked` (with the missing input); none is `missing_response`.
2. Product Owner resolved the item after that complete set.
3. The facilitation summary exists and the readback shows the declared completion state (default `Refinement / Done`). A missing or failed status binding is recorded as a partial outcome, not as Done.
4. The return correlates with the request ID, Skill and contract revisions sent.

An item with any missing disposition stays in refinement as `incomplete`, with the pending contributor named in the checkpoint. The issue's open/closed state and any separate human review gate are untouched. Readiness of this definition is not proof of live execution.

## Recovery

- **Duplicate delivery or retry.** Reconcile against the saved operation and result; reuse the request identity. A receipt acknowledgement is not completion.
- **Missing context or unverified dispatch binding.** Block only the affected dispatch and report the gap; do not simulate.
- **Invalid item.** The Skill returns it untouched as `invalid_input:<reason>`; release the claim.
- **Partial result.** Keep claims and checkpoint; the next trigger re-reads the board and continues without repeating posted contributions.
- **Cancellation.** Stop before the next dispatch; keep what was posted and record the stop point.

## Launch configuration

| Setting | Binding |
| --- | --- |
| Start | Through the installed profile's variant: by its start system only when that profile registers the variant; otherwise a manual request through that profile's Gardener. Variants reference this Flow, never the reverse. |
| Family registration | `register: false`; this Flow is the canonical family. |
| Target | Refinement Coordinator with Skill and the preset above. |
| Schedule | Interval is a deployment setting held by the variant; none is introduced here. |
| Limits | Five issues per run; claims and checkpoint preserved; no duplicate effects. |

## Known gaps

- The pinned runtime source still selects inside the Skill; this Flow's board configuration is the catalog rule. Verify source adoption and owner routing before claiming runtime operation.
- Live registration, target and callback of the scheduled task are configuration references only.

## Metadata

| Setting | Value |
| --- | --- |
| compute | mechanical |

