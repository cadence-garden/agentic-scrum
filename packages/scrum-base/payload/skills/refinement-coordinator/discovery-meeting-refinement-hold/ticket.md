# Refinement · Communication Ticket

Skill: [discovery-meeting-refinement-hold](SKILL.md) · Owner: Refinement Coordinator

The card for the [Refinement Skill](SKILL.md). The caller fills it, attaches the
issues to refine and sends both to the
[Refinement Coordinator](../../../agents/refinement-coordinator/core.md). The Skill owns
this template; each caller owns its preset. This is a definition, not a live binding.

## Readable request · caller fills

| Question | Answer to give |
| --- | --- |
| What is needed and why? | A short request and its intended outcome |
| Which work? | The one to five issues the caller chose, the process profile and the allowed scope, as links |
| What may be done? | Allowed work and limits in plain words |
| What answer is expected? | Per-issue results, open questions, the QA scenarios and the next owner |
| Who gets the answer? | The caller, the return place and the next decision expected |

## Readable reply · Coordinator fills

| Question | Answer to give |
| --- | --- |
| What happened? | Result, skipped work, block or failure in one sentence |
| What is ready? | Outputs with evidence links; a plan is never shown as done work |
| What is still open? | Missing input, open questions, partial effects |
| Who acts next? | Named owner and action; a recommendation is kept apart from an action taken |

The readable part stays above the collapsed agent block of a filled card. If it and
the structured fields disagree, acceptance waits until they are reconciled.

## Request fields (from Request)

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID or null, operation, run and step; a retry keeps the same identity |
| Caller and target | Initiator kind `Flow` or `Assistant`, initiator reference, target Skill with exact Skill and contract revisions, receiving Assistant and the verified dispatch binding |
| Sources | Source links with the exact revisions applied |
| Preset | The caller's preset reference and revision |
| Scope and bounds | Allowed inputs and effects, expected OUT, finite budget, attempt cap, fallback owner |
| Return | Reply required, immediate destination, callback correlation, continuation allowed per outcome |
| Urgency | 1–10 or unknown with its reason; urgency never grants permission |
| Branches and recovery | Required branches, what happens when one is missing, checkpoint, pending owner, wake event |

## IN · Skill fields

| Field | Requirement |
| --- | --- |
| `issue_set` | Required: one to five repository-qualified issues with current revisions, no duplicates, formed by the caller |
| `process_profile` | Required: installed profile and exact binding revision; context and question routing only. Its `questions_comment` option is `render` or `none` (default `none`) |
| `return_destination` | Required: immediate caller, callback correlation, allowed continuation |
| `provenance` | Required: initiator kind and reference; a manual request records the owner's request routed through the Gardener |
| `issue_snapshots` | Optional: current fields, bodies and comments; otherwise the Skill reads them |
| `requested_scope` | Required: outcome or questions, allowed contributions and publication targets |
| `acceptance_sources` | Required: product outcome and available criteria; for a definition item (Skill, Flow, Assistant, ticket, Doc) the governing standard and its exemplar |
| `contribution_bindings` | Required: Dev, QA and Product Owner routes with allowed effects; Architect disabled in refinement |
| `checkpoint_ref` | An existing checkpoint, or null for a new request |
| `qa_plan_context` | Existing plan and revision, or null with the reason |

**The only validation is input integrity:** each issue exists, is readable, open,
has content and is unclaimed; at most five, no duplicates. A failing issue comes back
untouched as `invalid_input:<reason>`. Selection, labels used to select, order,
bookmarks and schedules belong to the caller and are not fields here.

### Caller presets

| Preset | Fixed values | Per call |
| --- | --- | --- |
| `refinement.flow.172.entry.v1` (Refine Backlog and its profile variants) | Initiator Flow (the variant); target; receiver; the variant's profile | Issue set from the Flow's board configuration (at most five), scope, destinations, bounds, return to the Flow |
| *Refine selected work · direct request* | Initiator Assistant; target; receiver | The set the Coordinator formed from the request, profile, permissions, bounds, provenance, return |
| `po-refine-request-v1` | Initiator Assistant; target; receiver | Items the Product Owner chose (at most five), profile, permissions, bounds, return |
| `tree-stage-refinement-v1` (a composing process's tree run (its own preset)) | Initiator: the tree run's Assistant; upstream request from the profile owner Assistant; target; receiver | Node set from that owner Assistant, split by into calls of at most five; provenance, profile, status authority, bounds, return to that tree run |

A manual request is not another caller kind: it reaches one of these Assistants
through the Gardener and is recorded as `provenance`.

## OUT · Skill fields

| Field | Content |
| --- | --- |
| `items[]` | One result per delivered issue, in input order |
| `items[].issue_ref`, `source_revision` | The issue assessed and its revision |
| `items[].disposition` | `refined`, `blocked`, `partial`, `incomplete` (pending contributor named) or `invalid_input:<reason>` |
| `items[].contributions[]` | Per expected contributor: `role`, `skill`, `ticket`, `disposition` (`contributed`, `not_applicable`, `blocked`, `missing_response`), link or reason |
| `items[].po_resolution` | Product Owner decision, or the Coordinator's accept/revise/defer recommendation; never from an incomplete set |
| `items[].decisions_ref` | Saved decisions and contributions, or null with reason |
| `items[].criteria_dependencies` | Verified criteria and dependencies, or gaps |
| `items[].question_cards[]` | The `request_id` of each question card filed on the Product Owner's question card for a question still open at the hold (the question card's reference shape); empty only after checking. Level, area, origin and checkpoint are read from the card. No free-text question list is accepted |
| `items[].qa_plan_ref`, `qa_plan_revision` | QA's refinement comment and revision, or null with the open obligation |
| `items[].estimate` | Eligible Dev estimate, or null with reason |
| `items[].next_action` | Recommended next step and owner, kept apart from transitions already made |
| `items[].status_write` | `Refinement / In Progress` at start, `Refinement / Done` on a recorded decision, or held; Publisher receipt (pair items: Status only) |
| `checkpoint_ref`, `remaining_work` | Continuation for unfinished issues of this set only; a hold records `waiting_on_cards[]` |
| `questions_comment` | Under `render` only: the comment link and readback; it lists exactly the `request_id`s in `items[].question_cards[]`. Under `none`: no comment |
| `delivered_count`, `processed_count`, `invalid_count` | Reconciled counts |

## Callback (from Callback)

| Outcome | Must contain | Caller may then |
| --- | --- | --- |
| Accepted | Full OUT, checked evidence, request and revision correlation, remaining gaps | Check OUT and run only the continuation it declared |
| Blocked | Missing or stale fields or prerequisites, partial results, pending owner, wake condition | Supply the named input; no dependent effects |
| Failed | Observed error, partial effects, safe checkpoint, next owner | Reconcile real state before any permitted retry |
| `QUESTION_SENT` (non-terminal) | The `request_id` of a question card filed at a hold; the request stays open | Wait on the card, never on a terminal callback |

The receiver fills the result and never invents a route. Receipt, acknowledgement,
acceptance and the executed continuation are separate facts. A duplicate reply
reuses the saved result and repeats no effect.

