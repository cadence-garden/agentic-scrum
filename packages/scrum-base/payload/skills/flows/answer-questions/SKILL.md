---
name: answer-questions
description: Core Flow that selects up to five issues whose open question cards were escalated to the person, from the launching profile variant's board configuration, and has the Refinement Coordinator run a human-present answering session that hands each answer to the escalating top Gardener, accepting only attributable answers with publication readback.
---

Entry: Refinement Coordinator

# Answer Questions

Standard: Flow standard. Exemplar: [Refine Backlog](../refine-backlog/SKILL.md).

## Purpose and trigger

**Outcome.** Issues whose open question cards (filed by Refine Backlog, Technical Breakdown or a Spike session) the top Gardener escalated to the person get those cards answered: each answer names who answered and on what evidence and is handed to that Gardener as a reply to the open card. The Gardener records it and relays it down the card's chain, so each asker resumes from its own checkpoint; this Flow starts no resume itself.

**Division of work.** This Flow picks the issues; the Skill runs the session. The Flow owns selection, claims, the filled ticket, return acceptance, the completion decision and the launch configuration. The Skill [Answer Questions session](../../refinement-coordinator/discovery-backlog-questions-resolve/SKILL.md) answers and validates input integrity only. The Flow itself never writes item statuses.

**Trigger.** A manual request through the installed profile's Gardener, or the variant's configured trigger ("question ready; human session when required"). Exactly one installed profile variant is resolved per invocation; inheritance creates no extra invocation. The session is human-present and needs an operator. An empty selection ends the pass.

**Non-goals.** No automatic escalation, no start of a downstream Flow, no body, title or unrelated label writes. No attention mark is set, changed or cleared (only the top Gardener requests it through Publisher), and no answer is recorded on a card or relayed by this Flow. A Spike answer never replaces an accepted Refine Spikes Resolution.

## Inputs and participants

### Context selection

**Profile selection binding.** Selection, eligibility, claim and completion states are a binding the launching profile variant declares. The stage values in this section are the process-neutral default, used only when no profile declares a binding. A variant may replace the selection (for example `process/…` labels, Status or a named item), the claim and the completion state, provided it keeps this Flow's integrity checks: the exact item, no duplicates, a claim recorded before dispatch and read-back of every write. A process profile never has to use a Cadence stage (the Project "Flow" field). A declared binding that is missing or unverified blocks selection; it is never guessed.

| Context | Rule |
| --- | --- |
| Issue set | Declared by the launching variant (source, filter or gate, priority order), for example `process/…` labels or Status; default the `Questions / Ready` board state. One to five issues with at least one open card escalated to the person (`human_escalation.item` is the issue), read through `bindings.card_ledger`, or with the card IDs the variant supplies. A question that exists only in a comment does not qualify an issue. The originating issue type is recorded; each card's `origin.session` is where its asker resumes. |
| Manual run | Named issues narrow the set to exactly those, in the given order (at most five). |
| Limit | Five per run; skipped slots are not refilled; the rest waits. |
| Prior work | Items claimed by another run are skipped; claims and the saved checkpoint are reconciled first. |
| Cards | Per issue, `question_cards[]`: the variant's card `request_id`s, or `[]` for every open card escalated for the issue. Level, area, origin and checkpoint are read from the card. An unresolved `bindings.card_ledger` blocks dispatch with that gap. |
| Respondents | Only for a card that needs an `area` hop, through [discovery-open-questions-route](../../question-router/discovery-open-questions-route/SKILL.md) · [ticket](../../question-router/discovery-open-questions-route/ticket.md); the Coordinator fills that ticket. |
| Human gate | A human-present operator confirms the published branch. Evidence-first automatic answering needs its own verified adapter and is not established. |
| Profile | The launching variant's profile; it also declares the completion write (a status move or a gate-label removal). A gate label that is also the profile's attention mark is never removed here: only the top Gardener clears it, through Publisher. |

### Participants

| Participant | Role in this Flow | Skill and ticket |
| --- | --- | --- |
| Refinement Coordinator | Receives the ticket and runs the session | [SKILL.md](../../refinement-coordinator/discovery-backlog-questions-resolve/SKILL.md) · [ticket](../../refinement-coordinator/discovery-backlog-questions-resolve/ticket.md) |
| Top Gardener (the one that escalated each card) | Receives each answer as a reply to the open card, records it as the card `answer` and relays it down `chain[]`; requests and clears the attention mark through Publisher | Card reply; |
| Question Router | Names who answers a card that needs an `area` hop, or the ownership gap; never answers | [discovery-open-questions-route](../../question-router/discovery-open-questions-route/SKILL.md) · [ticket](../../question-router/discovery-open-questions-route/ticket.md) (caller preset `questions-respondent-route-v1`) |
| Operator (human) | Present during the session; confirms what is published | Human gate |
| Respondents (domain owners, Product Owner for product decisions) | Give the answers; the Coordinator never answers for another owner or makes final Product Owner decisions | Routed per question |
| Publisher | Writes the answers comment (a rendering of the recorded answers) and the completion write; returns receipts ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)) | Called by the Coordinator |

## Steps and handoffs

```mermaid
flowchart LR
  T[Trigger] --> S[Select and claim up to 5]
  S -->|empty| E[End pass]
  S --> D[Fill ticket, send to Refinement Coordinator]
  D --> Q[Session: read escalated cards, answer with the operator]
  Q --> G[Hand each answer to the top Gardener as a card reply]
  G --> P[Publisher: answers comment renders recorded answers + completion write]
  P --> A{Return acceptance}
  A -->|answered + readback| OK[Record answered]
  A -->|held / blocked| H[Keep open and pending cards + wake event]
```

| Step | Actor / Skill | Inputs | Outputs | Next condition |
| --- | --- | --- | --- | --- |
| 1 Select | This Flow | Variant board configuration or named issues, claims, checkpoint | Ordered issue set (0 to 5), claims | Empty: end. Otherwise step 2. |
| 2 Fill and send | This Flow → Refinement Coordinator | Ticket filled from the preset below, with `question_cards[]`; issues attached | Acknowledgement only | Operator, card ledger, router and Publisher bindings verified; otherwise blocked. |
| 3 Read cards | Coordinator, through `bindings.card_ledger` | Issue set, `question_cards[]` | Open cards escalated for each issue, at their recorded level (`human_escalation.mark`); refused cards named | A card without `human_escalation` is never listed. An `area` hop asks Question Router who answers. |
| 4 Answer | Coordinator runs [the session Skill](../../refinement-coordinator/discovery-backlog-questions-resolve/SKILL.md) with the operator | Listed cards | Answers with respondent, basis, reversible and `how_to_undo`, each handed to the top Gardener as a reply to its open card | A card that closed after listing refuses the handoff. Unnecessary escalations listed. |
| 5 Publish | Coordinator → Publisher | One answers comment per reviewed issue rendering only recorded answers (pending otherwise); the variant's completion write for answered items | Receipts and readback | A missing completion binding returns the item blocked. |
| 6 Accept the return | This Flow | Output | Per issue `answered`, `held`, `skipped` or `invalid_input:<reason>`; per card state; checkpoint | See acceptance. |

### Ticket preset filled by this Flow

Schema: Answer Questions · Ticket contracts (inherits Request and Callback).

| Field | Value |
| --- | --- |
| Identity | Preset `answer-questions.flow.178.entry.v1`; initiator kind `Flow`, initiator the launching variant; stable request and upstream IDs and run/step, kept on retry. |
| Recipient / target | Refinement Coordinator / Skill; Flow preset, Skill and contract revisions pinned. |
| Required fields | `issue_set`, `question_cards[]`, `process_profile`, `return_destination`, `provenance`, `origin`, `session`, `permitted_effects`. |
| Prior work | The issue's open escalated cards (by `request_id`), earlier answers comments; the body and thread only as context for answers. |
| Scope and authority | One answers comment per reviewed issue and the variant-declared completion write, both through Publisher, and one answer handoff per answered card to the top Gardener. Nothing else; never the attention mark. |
| Bindings | Operator confirmation, `bindings.card_ledger`, respondent routing for `area` hops, the return-path router. An unverified binding blocks dispatch. |
| Bounds | Finite pass and active-work caps, batch of five without refill, attempt cap and used count, stop condition, fallback owner. |
| Return route | Exact immediate destination, correlation, original return chain and checkpoint saved before handoff. No default chat is invented. |
| Expected output | Per-issue result; per card its `request_id`, level shown and state (`answered` with the recorded revision, `pending`, `open` or `refused:<reason>`); answer handoffs with respondent and evidence; unnecessary escalations; publication receipts and counts. |

## Outputs

- One answers comment per reviewed issue, rendering the answers the top Gardener recorded on the cards, with respondent and evidence; answers not yet recorded shown as pending.
- The variant-declared completion write on answered items, with readback.
- Each answer handed to the top Gardener as a reply to its open card; the Gardener relays it down the card's chain and the asker resumes from the card's checkpoint, without a new selection run. This Flow starts no resume and no routing.
- Cards still open, at their recorded level, and the `request_id`s of unnecessary escalations for the top Gardener.

## Completion and verification

An issue is accepted as answered only when:

1. The returned result correlates with the request ID and the revisions sent.
2. Every answer names its respondent and evidence; no answer was given by the Coordinator on another owner's behalf.
3. Every listed card has an answer the top Gardener recorded (`answer.revision`); a card only handed over is pending, not answered.
4. The answers comment and the completion write have Publisher receipts and a matching readback.

Acknowledgement, execution and OUT acceptance are recorded separately. Partial, blocked, failed or cancelled results keep the posted answers, the unanswered questions with their owners, the checkpoint and the wake condition, and are never reported as Done. A missing response is incomplete, not success.

## Recovery

- **Retry or replay.** Keep request identity and reuse the saved result; never post a second answers comment for the same session and never hand the same answer to the top Gardener twice.
- **Uncertain delivery.** Reconcile against the issue's actual comments and fields before any permitted retry.
- **Invalid item.** Returned untouched as `invalid_input:<reason>`; release the claim.
- **Operator absent.** The session does not start; the items stay claimed for this pass only and are re-read on the next trigger.
- **Cancellation.** Keep what was published; record the stop point and remaining questions.

## Launch configuration

| Setting | Binding |
| --- | --- |
| Start | Through the installed profile's variant: by its start system only when that profile registers the variant; otherwise a manual request through that profile's Gardener. |
| Family registration | `register: false`. |
| Target | Refinement Coordinator with Skill and the preset above. |
| Schedule | Each variant declares its own trigger and interval; none is introduced here. |
| Limits | Batch of five; claims and checkpoint preserved; duplicate answers comments avoided. |

## Known gaps

- The pinned runtime source still selects by gate label inside the Skill; this Flow's board configuration is the catalog rule.
- Coordinator ownership, its Publisher route, the `bindings.card_ledger` binding and the answer handoff to the top Gardener need verification before runtime adoption.
- The issue text names the router executor both as Product Owner and as Question Router; this file follows the current owner, Question Router.
- No qualification run is recorded for this revision.

## Metadata

| Setting | Value |
| --- | --- |
| compute | mechanical |

