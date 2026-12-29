---
name: discovery-backlog-questions-resolve
description: Answer the open question cards escalated to the person for the one to five issues delivered in a filled Answer Questions ticket, with the operator present. Show each card at the level the top Gardener recorded, hand every answer to that Gardener as a reply to the open card, render the recorded answers in one answers comment per issue through Publisher, and return the cards still open.
---

Owner: Refinement Coordinator

# Answer Questions

Owners below the person (refinement, technical breakdown, a Spike) file their open
questions as question cards
A card
climbs the owner chain; only the top Gardener escalates it to the person and records
`human_escalation` on it. This session answers exactly those cards with the operator,
so each asker's held work resumes by itself. **This Skill only runs the answering
session.** The caller already chose which issues to review.

**Executor.** [Refinement Coordinator](../../../agents/refinement-coordinator/core.md)
It never
answers for another domain owner and never makes the final product decision, which
stays with the Product Owner.

## Requirements

**Card:** [Answer Questions ticket](ticket.md).
The caller fills it, attaches the issues and sends both to the Refinement Coordinator.
A card with a required field missing comes back unexecuted, naming the field.

**Required fields:** `issue_set` (one to five issues) · `question_cards[]` (card
input, below) · `process_profile` · `return_destination` · `provenance` · `origin`
· `session` (operator present) · `permitted_effects`.

**Card ledger binding.** Cards are read by item through the process binding
`bindings.card_ledger`: the read-only query of the Gardener's assignment ledger that
returns the open cards whose `human_escalation.item` is the issue. This Skill has no
other card source. While the binding does not resolve, a card-input call returns
`blocked` with the gap `bindings.card_ledger` and writes nothing (refuse closed).

**Card input and v1.** `question_cards[]` is required: per issue, the card
`request_id`s a process variant supplies, or `[]` to read every open card escalated
for the issue. The free-text `questions` field is the deprecated v1 input: a ticket
with only `questions` runs the v1 path of the [ticket](ticket.md), and a session never
mixes them: a ticket carrying both comes back unexecuted naming `question_cards`.
From the release that retires v1, `questions` is refused.

## Invocation cases

Documented cases, not proof of a live dispatch. Two entry kinds, Flow and Assistant;
a manual request reaches an Assistant through the Gardener and is recorded as
provenance.

| Caller | When | Who forms the issue set | Preset · return |
| --- | --- | --- | --- |
| Flow Answer Questions through one installed profile variant | The Flow's trigger or a manual run | The Flow's board configuration (items with open cards escalated to the person), or named issues for a manual run; at most five | `answer-questions.flow.178.entry.v1` · back to the Flow checkpoint |
| Refinement Coordinator (owner) | A direct request for one issue or question session, including a manual one | The Coordinator, from the request | *Answer Questions · direct request* · back to the immediate caller |
| Product Owner | Escalated cards block a product decision | The Product Owner, at most five, with their `question_cards[]` | `po-questions-request-v1`, delivered to the Coordinator · back |
| Spike Coordinator | A Spike's questions were escalated to the person | One Spike with its investigator comment links | `spike-question-handoff-v1` · answers go to the lead Product Owner |

## Procedure

1. **Check input integrity, nothing more.** Each issue exists, can be read, is open
   and is not claimed by another run; at most five, no duplicates. A failing issue
   goes back untouched as `invalid_input:<reason>` (`closed`, `duplicate`,
   `over_limit`, `claimed`). No label check, board filter, order or refill runs here.
   In `status` mode Publisher moves each admitted issue to `Questions / In Progress`
   when its own work starts.
2. **Read the cards.** Per issue, read through `bindings.card_ledger` the open cards
   whose `human_escalation.item` is the issue; with supplied `request_id`s keep only
   those. A supplied card that is closed, has no `human_escalation` or was escalated
   for another item is refused by name (`card_closed`, `no_human_escalation`,
   `other_item`). A card without `human_escalation` (a failed Publisher readback, a
   yellow card under a label-only binding, or decision mode `autonomous`) is never
   listed. The issue body and thread are read only as context for an answer, never
   as the question list: a question that exists only in a comment is not picked up;
   its owner files it as a card. An issue with no listed card is skipped with no
   writes (`status` mode: back to `Questions / Ready`).
3. **Show each card at its recorded level.** The level is the top Gardener's
   `human_escalation.mark`, never set here: red when work cannot continue or the
   card carries `red_reason`; yellow only when the recommended option or stub is
   reversible and work already continues on it. A card with `red_reason` is never
   shown as yellow. Show the question, options, recommendation, `sources_checked`,
   `origin` (its `session` is where the asker resumes) and `holding`. A card an owner
   below could have settled is still shown and answered, and is listed as an
   unnecessary escalation in the return. For a card that needs an `area` hop, ask the
   Question Router
   (Skill)
   who answers it; the hop itself belongs to the top Gardener.
4. **Talk it through with the operator.** One issue at a time. Write each answer in
   the operator's or respondent's own words with its basis, whether it is reversible
   and how to undo it; a recommendation is offered only with its basis and is never
   an answer. Confirm before anything is handed over. Cards still without an answer
   stay open at their level.
5. **Hand each answer up, never down.** Re-read the card first: a card that closed
   after it was listed (answered, returned unexecuted or closed unanswered) refuses
   the handoff; nothing is relayed and the session shows it closed. Otherwise hand the
   answer to the top Gardener that escalated the card, as a reply to that open card
   (`request_id`; answer text, decided by the person, basis, reversible,
   `how_to_undo`). The Gardener records it as the card `answer` (level red, its
   `revision`) and sends it down the recorded `chain[]`. This Skill never records an
   answer on a card and never relays one: a red asker resumes its held step once
   from the card's `checkpoint_ref` without a new selection run; a yellow asker,
   already resumed, receives a replacing answer (`revision` > 1, earlier one in
   `answer_history[]`) and applies `how_to_undo` without a second resume.
6. **Render and verify.** Hand Publisher one answers comment per issue that renders
   only answers the top Gardener has recorded on the cards (`answer.revision`); an
   answer handed over but not yet recorded is shown as pending, and a replacing
   answer re-renders its card's entry in the same comment. Read it back. Then per
   issue: `status` mode, `Questions / Done` when every listed card has a recorded
   answer, otherwise held in `In Progress`; `label` mode, remove the profile's gate
   label, never a gate label that is also the profile's attention mark. The attention
   mark is never set, changed or cleared here: the top Gardener
   requests it and its clearing through Publisher, once no open card names the item.
   An uncertain write is read before any retry.
7. **Return.** Send the output ticket back with each card's `request_id`, its
   handoff state and the unnecessary escalations, so the top Gardener and the caller
   see what is still open. This Skill moves nothing onward itself.

### Owner handoffs

| Action | Receiving owner → Skill | Contract and preset | Step |
| --- | --- | --- | --- |
| Read open cards by item | The process binding `bindings.card_ledger` (read-only query of the Gardener's assignment ledger) | Returns the open cards whose `human_escalation.item` is the issue; no writes | 2 |
| Who answers a card that needs an `area` hop | Question Router | card · `questions-respondent-route-v1`; a stateless lookup | 3 |
| Answer to an escalated card | The top Gardener that escalated it | A reply to the open card; the Gardener records the card `answer` and relays it down `chain[]` | 5, each confirmed answer |
| Writes: answers comment; `Questions` status (`status` mode); gate-label removal (`label` mode; never a gate label that is also the attention mark) | Publisher | [Patterns 13 · Write through the Publisher](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md); the Coordinator composes, Publisher writes and returns receipts | 1 and 6 |
| Return path | The immediate caller, and the top Gardener for unnecessary escalations | Card handoff states and evidence in OUT | 7 |

### Answers comment layout

One comment per reviewed issue, the point first, updated in place when a recorded
answer changes. Empty sections are left out, except that "Still open: none" is written
when every listed card has a recorded answer.

```markdown
<!-- questions:answers:<item> -->
**Answers to open questions** · <date>

Answered
1. <question> · <recorded answer> · by @<respondent-handle> · level <level>, revision <n> · card <request_id>

Pending
1. <question> · handed over, not yet recorded · card <request_id>

Still open
1. <question> · level <level> · card <request_id>

<details><summary>Agent details</summary>

card · item and revision · session · write mode · run · card request_ids

</details>
```

The issue body and title are never edited, and nobody is assigned; a named respondent
is only a recommendation. A person is tagged by their looked-up tracker handle, the
requester included, and never shown with a role label; an unknown respondent is
written as the ownership gap, not as a role.

## IN

| Field | Requirement |
| --- | --- |
| Issue set | Required: one to five issues with current revisions, no duplicates |
| Question cards | Required: per issue, the card `request_id`s a process variant supplies, or `[]` to read every open card escalated for the issue through `bindings.card_ledger` |
| Process profile | Required: installed profile and binding revision; drives the write mode (`status` or `label`) and binds `bindings.card_ledger`, never selection |
| Return destination | Required: immediate caller, callback correlation and allowed continuation |
| Provenance | Initiator kind and reference; for a manual request, the owner's request through the Gardener |
| Origin | Original session, issue type and stage of the request; each card's own `origin` names where its asker resumes |
| Session | Operator present for the interactive part, and who may answer |
| Permitted effects and bounds | Comment, status or label writes, answer handoffs to the top Gardener, finite budget, attempt cap, fallback owner |

The [ticket](ticket.md) defines each field.

## OUT

One result per delivered issue: **answered** (every listed card has a recorded
answer; `Questions / Done` in `status` mode), **held** with its open and pending cards,
**skipped** (no listed card) or `invalid_input:<reason>`. Per card: its `request_id`,
the level shown, and `answered` (recorded revision), `pending` (handed over, not yet
recorded), `open` or `refused:<reason>`. The return to the top Gardener lists the
`request_id`s of unnecessary escalations. The answer text itself reaches the asker
only through the card.

The OUT text, including `return`, `cards[]` and the readable reply, follows the same naming: name people by their looked-up tracker handle only (`@handle`), never with a role label such as `(Product Owner)`, `, Product Owner` or `lead Product Owner @handle`; a role may stay only in internal routing fields. Write `answers go to @handle`, not `answers to lead Product Owner @handle`.

When a Spike opened the session, each card links to the investigator's comment, and
the answer, its owner and evidence are recorded on the card and rendered on the
source Spike; the answer links go to the lead Product Owner. Spike Promotion can be
selected only after every card is answered and the lead Product Owner has posted the
accepted Refine Spikes Resolution. An answer never replaces that Resolution.

## Workflow

```mermaid
flowchart TD
  A["Coordinator receives the Answer Questions card: 1 to 5 issues, question_cards, profile, return"] --> B{"Issue passes the integrity check?"}
  B -->|No| X["Return it untouched as invalid_input"]
  B -->|Yes| L{"bindings.card_ledger resolves?"}
  L -->|No| BL["blocked: gap bindings.card_ledger, no writes"]
  L -->|Yes| D["Read open cards escalated for the item"]
  D -->|none| K["Skip, no writes"]
  D -->|some| E["Show each card at its recorded level"]
  E --> F["Discuss with the operator; confirm answers"]
  F --> C{"Card still open?"}
  C -->|No| CL["Refuse the handoff; show it closed"]
  C -->|Yes| G["Hand the answer to the top Gardener as a reply to the card"]
  G --> P["Publisher: answers comment renders recorded answers; read back"]
  CL --> P
  P --> H{"Every listed card recorded?"}
  H -->|yes| DN["status mode: Questions / Done; label mode: remove gate label"]
  H -->|no| HL["Held in In Progress; no attention mark written"]
  DN --> R["Return OUT with card states and unnecessary escalations"]
  HL --> R
  K --> R
```

## Stops and recovery

- A missing required field stops the call; nothing is written. A ticket with both
  `questions` and `question_cards[]` comes back unexecuted naming `question_cards`.
- An unresolved `bindings.card_ledger` blocks the card path with that gap; nothing is
  written and no card is guessed from comments.
- Without the operator present the interactive part does not run; the issue returns
  `blocked` naming the missing session.
- A missing capability, a changed revision or an uncertain earlier effect stops only
  that issue and returns to the caller.
- When interrupted, answers already handed over stay with the top Gardener; posted
  comments stay; the remaining issues of the set are reported as not reviewed.
  Nothing outside the set is picked up.
- Before any retry re-read the cards, the thread, fields and labels; an answer already
  handed over or recorded is never handed over again.
- Without a verified Publisher binding the drafted comment returns as a gap.

## Compute and limits

| Setting | Contract |
| --- | --- |
| Executor | Refinement Coordinator; the Product Owner keeps product decisions |
| compute | judgment |
| Batch | One to five issues per call, as delivered |
| Human gate | Operator present; answers only from the operator or the real respondent |
| Scope and budget | From the card: finite bounds, allowed effects, attempts, fallback owner |
| Readiness | Authored candidate; the card ledger binding, the answer handoff to the top Gardener, `status`-mode writes and the Publisher route are declared, not yet exercised |

