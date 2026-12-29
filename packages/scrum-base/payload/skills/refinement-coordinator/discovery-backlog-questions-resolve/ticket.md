# Answer Questions · Communication Ticket

Skill: [Answer Questions](SKILL.md) · Owner: Refinement Coordinator

The card for [Answer Questions](SKILL.md). The caller fills it, attaches the issues
whose escalated question cards need answers and sends both to the
[Refinement Coordinator](../../../agents/refinement-coordinator/core.md). Definition
only; the executor binding, the card ledger binding, the board adapter and the
operator-present gate still need verification.

## Readable request · caller fills

| Question | Answer to give |
| --- | --- |
| What is needed and why? | Which decision or stage waits on the answers |
| Which work? | The one to five issues, linked, with their question cards (or `[]` to read them by item) |
| What may be done? | Answers comment; status or label writes as the profile declares; answer handoffs to the top Gardener |
| What answer is expected? | Each card answered, pending, still open or refused, at its recorded level |
| Who gets the answer? | The asker, through the card and the top Gardener; the caller gets the card states |

## Readable reply · Coordinator fills

| Question | Answer to give |
| --- | --- |
| What happened? | Answered, held, skipped or blocked, in one sentence |
| What is ready? | Answers comment links and the cards whose answers the top Gardener recorded |
| What is still open? | Each open or pending card with its level; refused cards; partial effects |
| Who acts next? | The top Gardener, which relays recorded answers down each card's chain |

## Request fields (from Request)

Stable request ID and upstream ID, operation, run and step; initiator kind `Flow` or
`Assistant` and reference; target with exact Skill and contract revisions;
receiver; applied source revisions; preset reference and revision; scope,
finite bounds, attempt cap and fallback owner; return destination and correlation;
urgency with its reason (never a permission); checkpoint, pending owner and wake
event. A retry keeps the same identity.

## IN · Skill fields

| Field | Requirement |
| --- | --- |
| `issue_set` | Required: one to five repository-qualified issues with current revisions, no duplicates, formed by the caller |
| `question_cards[]` | Required (v2): per issue, the card `request_id`s (question card) a process variant supplies, or `[]` to read every open card whose `human_escalation.item` is the issue through `bindings.card_ledger`. Only the `request_id` is sent; level, area, origin and checkpoint are read from the card, never copied |
| `process_profile` | Required: installed profile and binding revision; drives the write mode (`status`, or `label` with the gate label name) and binds `bindings.card_ledger`, never selection |
| `return_destination` | Required: immediate caller, callback correlation, allowed continuation |
| `provenance` | Required: initiator kind and reference; a manual request records the owner's request through the Gardener |
| `origin` | Required per issue: original session, issue type, originating Flow or Assistant, domain and stage; each card's own `origin.session` is where its asker resumes |
| `questions` | Deprecated v1 input: known open questions with stable IDs, source links and respondents. Never together with `question_cards[]`; refused from the release that retires v1 |
| `session` | Required: operator present for the interactive part, who may answer, current review evidence |
| `routing` | Only for a card that needs an `area` hop: the Question Router on card names who answers it |
| `permitted_effects` | Required: answers comment, per-item status (`status` mode) or gate-label removal (`label` mode; never a gate label that is also the profile's attention mark), all through Publisher; answer handoffs to the top Gardener; finite bounds. Never the attention mark |
| `return_context` | The profile's return binding for the caller; askers resume from their own cards |
| `checkpoint_ref` | Existing checkpoint, or null for a new request |

**The only validation is input integrity:** each issue exists, is readable, open
and unclaimed; at most five, no duplicates. A failing issue comes back untouched as
`invalid_input:<reason>`. Selection, order, batch default and refill belong to the
caller. A ticket with neither `question_cards[]` nor `questions` comes back
unexecuted naming `question_cards`; a ticket with both comes back unexecuted naming
`question_cards` (a session never mixes v1 and v2 input). With `question_cards[]` and
an unresolved `bindings.card_ledger`, the call returns `blocked` with that gap and
writes nothing.

**v1 path (deprecated).** A ticket with only `questions` runs the earlier session on
those questions: answers in the respondent's words in the answers comment, open
questions returned with their owners to be filed as cards. It hands nothing to the
top Gardener and writes no attention mark. It is refused from the release that retires
v1.

### Caller presets

| Preset | Fixed values | Per call |
| --- | --- | --- |
| `answer-questions.flow.178.entry.v1` (through one profile variant) | Initiator Flow (the variant); target; receiver; the variant's profile | Issue set from the board configuration (at most five), `question_cards[]` (the variant's card IDs, or `[]`), session, checkpoint, effects, bounds, callback |
| *Answer Questions · direct request* | Initiator Assistant; target; receiver | One issue or session with its `question_cards[]`, context, scope, bounds and immediate return |
| `po-questions-request-v1` | Initiator Assistant; target; receiver | Chosen issues (at most five) with their `question_cards[]`, the decision needed, profile, return |
| `spike-question-handoff-v1` | Initiator Assistant; target; receiver | The Spike with its `question_cards[]`, investigator comment links, lead Product Owner, Spike Promotion checkpoint |

## OUT · Skill fields

| Field | Content |
| --- | --- |
| `outcome` | `accepted`, `partial`, `blocked`, `failed` or `cancelled`, with correlation and exact revisions |
| `items[]` | Per issue: `answered`, `held`, `skipped` or `invalid_input:<reason>` |
| `items[].cards[]` | Per listed or supplied card: `request_id`, the level shown (`human_escalation.mark`), and `answered` with the recorded `answer.revision`, `pending` (handed over, not yet recorded), `open` or `refused:<reason>` (`card_closed`, `no_human_escalation`, `other_item`) |
| `items[].status_write` | `status` mode: `Questions / In Progress`, then `Questions / Done` or held in `In Progress`; Publisher receipt. `label` mode: none. Never an attention mark |
| `handoffs[]` | Per answer given: card `request_id`, the top Gardener it was handed to, decided by the person, basis, reversible, `how_to_undo`, and the Gardener's acknowledgement |
| `unnecessary_escalations[]` | The `request_id`s of cards an owner below could have settled, for the top Gardener |
| `publication` | Answers comment receipt (it renders only recorded answers) and, in `label` mode, the label receipt; reviewed, unchanged, skipped and not-reached counts |
| `return` | Original session and issue type and the continuation asked of the caller; people in its text by tracker handle only, no role label |
| `outstanding` | Remaining issues of this set, next owner, resume condition |

## Callback (from Callback)

| Outcome | Must contain | Caller may then |
| --- | --- | --- |
| Accepted | Full OUT, read-back evidence, correlation | Check OUT; run only its declared continuation |
| Partial or blocked | Missing input, binding gap or unmet gate, finished work, pending owner, wake condition | Keep the checkpoint; continue only independent work |
| Failed or cancelled | Observed error, known and uncertain effects, safe continuation | Reconcile before any permitted retry; no automatic escalation |

A missing response never satisfies a required join. Results are deduplicated by
request identity and source revision.

