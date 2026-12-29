---
name: answer-questions-scrum
description: Scrum variant of the Core Answer Questions Flow that picks up to five open backlog issues carrying the process/needs-attention gate label in backlog priority order, has the Refinement Coordinator run the human-present answering session on the question cards named on their routing receipts, hands each answer to the top Gardener that escalated the card and hands the return to Scrum routing; runs only on the owner's manual request.
status: active
---

Issue: Answer Questions · Scrum · Parent: Answer Questions (skills/flows/answer-questions) · Entry: Refinement Coordinator · Skill: `discovery-backlog-questions-resolve` · Ticket: Answer Questions · Ticket contracts

# Answer Questions · Scrum

This variant binds the Core Flow Answer Questions (`skills/flows/answer-questions`) to the Scrum
profile. The Core Flow keeps the common procedure: claims, the ticket preset layout,
respondent routing, the session, return acceptance and recovery. This file adds only
what the Core Flow leaves to the launching variant: the issue set (source, gate and
order), the card source, the gate label's name, the return routing and how a
run starts.

## Purpose and trigger

**Outcome.** Question cards that the top Gardener escalated to the person get attributable
answers; each answer goes back to that Gardener, which records it and sends it down to
the asker, so the held run resumes once from the card's checkpoint. A card still
unanswered stays open at its level.

**Trigger.** Manual only: the owner asks the Gardener for an answering session while
an operator is present. Scrum declares no start-system caller, no schedule and no
interval. An empty selection ends the pass with no effects.

## Scrum context selection

| Rule | Scrum value |
| --- | --- |
| Board | Classic Scrum board: `process/…` labels and Status. No Cadence stage (Project "Flow" field) is read or required |
| Source | Open issues of the Scrum backlog |
| Gate | Label `process/needs-attention`, the gate label the Scrum profile declares (`.cadence/profiles/agile-scrum.yaml`). In Scrum it is also the attention mark: only the top Gardener's escalation request sets it, through [Scrum routing](../../../docs/scrum/additions/backlog-curator.md#status-permissions) (`po-backlog-status-update`, `scrum-route-v1`), and the receipt records the card IDs (`question_cards[]`) |
| Questions source | v2: the card `request_id`s (`question_cards[]`) on the issue's routing receipts that set the gate, read through `bindings.card_ledger`; or `[]` to read every open card escalated for the issue (`human_escalation.item`). Question, level, area, origin session and checkpoint are read from the card, never copied, and never from a comment. v1 (deprecated): an issue whose gate was set by a v1 receipt runs the v1 path on that receipt's `open_questions`, never mixed with v2, until the release that retires v1 |
| Order | Authorized backlog priority order as configured on the board |
| Limit | The first five eligible issues; skipped slots are not refilled in the same run |
| Eligible | At least one open card escalated to the person for the issue; each card's `origin.session` is where its asker resumes. A closed card, one without `human_escalation` or one for another item is refused by name (`discovery-backlog-questions-resolve`). The issue type is recorded for the return |
| Manual run | Named issues ("run on ITEM-41") narrow the set to exactly those, in the given order (at most five); each still passes the gate and eligibility checks, and one that fails is reported with the failed check and gets no writes |
| Unbound | `process/needs-attention` not bound in the deployment (`labels.allowed`) or absent from the repository: the pass stops with `blocked: unbound:process/needs-attention` before any claim or write. An unresolved `bindings.card_ledger` blocks the card path with that gap (refuse closed) |
| Card ledger | `bindings.card_ledger` is the Gardener's read-only assignment ledger (Gardener 0.6.1): `listOpenQuestionCards({project, escalatedItem})` (`cadence-gardener question-cards --escalated-item <item>`) for the open cards escalated for an issue, and `getQuestionCard({project, request_id})` (`cadence-gardener question-card --request-id <id>`) for one card by its ID. The deployment binds both reads through the Gardener spec; this package adds no binding file |
| Claimed elsewhere | Not selected (Core rule) |

The Skill never selects. It receives only the set this Flow formed and re-checks input
integrity.

## Participants (delta vs parent)

| Participant | Change for Scrum |
| --- | --- |
| Refinement Coordinator (agents/refinement-coordinator/) | Same entry owner and Skill `discovery-backlog-questions-resolve`, with `process_profile` in `label` mode |
| Question Router | Unchanged; the Scrum default question route is declared in the [Product Owner · Scrum addition](../../../docs/scrum/additions/product-owner.md) |
| Product Owner · Senior Developer · Spike Coordinator | Respondents for product, technical and Spike questions. Every answer goes to the top Gardener that escalated the card, which sends it down the card's `chain[]` to the asker; a Spike answer never replaces an accepted Resolution |
| Backlog Curator | Applies the return route through [Scrum routing](../../../docs/scrum/additions/backlog-curator.md#scrum-routing) after this Flow accepts the return; it removes `process/needs-attention` only on the top Gardener's clear request (v1 receipts excepted); this Flow does not start it |
| Publisher | Writes the answers comment the Coordinator composes ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)); this Flow writes nothing itself |

## Steps

Parent steps 1 to 6 apply. Scrum changes only these points:

| Parent step | Scrum-specific behavior |
| --- | --- |
| 1 Select | Apply the selection table above; record each issue's `question_cards[]` from its routing receipts |
| 2 Fill and send | Fill the preset below; attach the set |
| 5 Publish | One answers comment per reviewed issue, rendering only answers the top Gardener recorded on the cards. Core never removes a gate label that is also the attention mark (`discovery-backlog-questions-resolve` `label` mode), and in Scrum `process/needs-attention` is both: this Flow never removes it. The top Gardener sends its clear request through Scrum routing once no linked card is open |
| 6 Accept the return | Besides the parent acceptance, check that the returned context is still `Scrum`; each card's answer was handed to the top Gardener that escalated it (the Gardener card callback); the asker resumes from the card, so no reselection follows |

## Ticket preset values this variant sets

Contract: Answer Questions ticket. Preset
`answer-questions.flow.178.entry.v1` belongs to the Core Flow family; this variant
fills it with:

| Field | Scrum value |
| --- | --- |
| Initiator | Kind `Flow`, initiator `Answer Questions · Scrum` |
| Target | Skill `discovery-backlog-questions-resolve`, receiver Refinement Coordinator |
| `issue_set` | The set selected above, one to five issues |
| `question_cards[]` | Per issue, the card `request_id`s from its routing receipts, or `[]` to read every open card escalated for it through `bindings.card_ledger`. Never together with v1 `questions` |
| `process_profile` | `Scrum` with this package's binding revision; write mode `label`, gate label `process/needs-attention`, which is also the attention mark; binds `bindings.card_ledger` |
| `permitted_effects` | One answers comment per reviewed issue through Publisher and answer handoffs to the top Gardener. No label write (the gate label is the attention mark), no status, body or title write |
| `return_destination` | This Flow's checkpoint; the return route is applied afterwards by Scrum routing |

## Completion

Parent completion applies. In Scrum an issue counts as answered when the answers
comment has a Publisher receipt and readback and every answered card was handed to the
top Gardener that escalated it. The return then follows the
[Scrum routing](../../../docs/scrum/additions/backlog-curator.md#scrum-routing)
table: the asker resumes its held step once from the card's checkpoint, and the label
is cleared through Scrum routing on the top Gardener's clear request once no linked card
is open. A v1 issue (gate set by a v1 receipt) is cleared on the v1 row and selected
again by its originating Flow.

## Recovery (delta)

- A second answers comment is never posted for the same session; an uncertain
  comment write is read back before any retry.
- A card that closed after it was listed refuses the handoff; nothing is relayed and
  the session shows it closed.
- An issue that lost the gate label between runs is not selected again.
- A return whose context is not `Scrum` is treated as blocked, not accepted.

## Launch configuration (manual)

| Setting | Scrum binding |
| --- | --- |
| Start | Started by the owner through the Gardener while an operator is present; each run resumes its saved checkpoint |
| Start system | None; Scrum declares no start-system caller |
| Schedule / interval | None |
| Family relation | Parent Answer Questions by issue and path; Core keeps no map of profile variants |
| Limits | Five issues per run; the cap on active work across runs is a deployment setting |

## Known gaps

- The cap on active work across runs has no recorded value; it stays a deployment
  setting until the owner fixes one.
- No executed request or result is claimed for this variant.

