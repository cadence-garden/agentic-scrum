# Story breakdown · Communication Ticket

Skill: [delivery-planner-story-breakdown](SKILL.md) · Owner: Implementation Planner

The card for the [Story breakdown Skill](SKILL.md). The caller fills it, attaches the
Story and its acceptance criteria and sends both to
Implementation Planner.
The Skill owns this template; each caller owns its preset. This is a definition, not a
live binding: the executor and dispatch bindings need verification before a run.

**Purpose.** Advice for one Story: proposed implementation subtasks, each tied to the
criteria it serves, with dependencies and order, returned for review.

**Participants.** The Implementation Planner directly; a manual request reaches it
through the Gardener and is recorded as provenance. No Flow uses this card.

## Readable request · caller fills

| Question | Answer to give |
| --- | --- |
| What is needed and why? | Which Story needs a breakdown and why now |
| Which work? | The Story link and its scope evidence |
| What may be done? | Read and advise; one advisory comment only if allowed; no status change or issue creation |
| What answer is expected? | Subtasks per criterion, dependencies and order, uncovered criteria, split flag |
| Who gets the answer? | The named caller |

## Readable reply · Planner fills

| Question | Answer to give |
| --- | --- |
| What happened? | Result, skipped work, block or failure in one sentence |
| What is ready? | The proposal with evidence links; a proposal is never shown as created work |
| What is still open? | Missing input, uncovered criteria, partial effects |
| Who acts next? | Named owner and action; a recommendation is kept apart from an action taken |

The readable part stays above the collapsed agent block of a filled card. If it and
the structured fields disagree, acceptance waits until they are reconciled.

## Request fields (from Request)

Semantic pair: `delivery-planner-story-breakdown.input.v1` / `delivery-planner-story-breakdown.output.v1`.

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID or null, operation, run and step, the real source issue; a retry keeps the same identity |
| Caller and target | Initiator kind `Flow` or `Assistant`, initiator reference, target Skill with exact Skill and contract revisions, receiving Assistant and the verified dispatch binding |
| Provenance | For a manual request: the owner's request routed through the Gardener to the initiating Assistant |
| Preset | The caller's preset reference and revision; fixed and per-call values must satisfy this contract |
| Scope and bounds | Allowed inputs and effects, expected OUT, finite budget, attempt cap and used count, fallback owner; no implied authority |
| Return | Reply required, immediate destination, callback correlation, continuation allowed per outcome |
| Urgency | 1–10 or unknown with its reason; urgency never grants permission |

The caller completes the required fields and the Planner checks them before any
effect. An unresolved required value comes back blocked, naming the missing input.
A filled card belongs to its real source and run, not to this template.

## IN · Skill fields

| Field | Requirement |
| --- | --- |
| `story_ref` | Required: one repository-qualified Story with its current revision |
| `acceptance_criteria` | Required: criteria IDs or quoted wording |
| `comment_binding` | Optional: authority for one advisory comment, composed by the Planner and handed to Publisher ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)) |
| `bounds` | Required: finite bounds and fallback owner |
| `return_destination` | Required: immediate caller and correlation |
| `provenance` | Required: initiator and the routed owner request |

**The only validation is input integrity:** exactly one Story; it exists, is readable
and has acceptance criteria; no other run holds it. Otherwise `invalid_input:<reason>`.

### Caller presets

| Preset | Fixed values | Per call |
| --- | --- | --- |
| `story-breakdown-direct-v1` | Initiator Assistant; target; same owner | Story, evidence, optional comment authority, provenance, immediate return |

These are defined cases, not observed dispatches; an unknown required binding returns
blocked. A manual request is not another caller kind: it reaches the Planner through
the Gardener, is recorded as `provenance` and returns once to the Planner.

## OUT · Skill fields

| Field | Content |
| --- | --- |
| `outcome` | `advised`, `blocked` or `invalid_input:<reason>` |
| `proposed_subtasks[]` | In order: title, purpose, served criteria, area, done check and prerequisites; for review, not created |
| `gaps[]` | Criteria no subtask serves; split flag at 8 SP (split before admission) |
| `comment_ref` | Advisory comment link, or null |

## Callback (from Callback)

| Outcome | Must contain | Caller may then |
| --- | --- | --- |
| Accepted | Full OUT, checked evidence and readback, request and revision correlation, remaining gaps | Check OUT and run only the continuation it declared |
| Partial / blocked | Missing or stale fields, unmet gates, finished items and receipts, pending owner, wake condition | Keep the checkpoint; continue only independent authorized work |
| Failed / unexpected | Observed error, known and uncertain effects, safe checkpoint, next owner | Reconcile real state before any permitted retry; no automatic escalation |

Receipt, acknowledgement, acceptance and the executed continuation are separate facts.
A duplicate reply reuses the saved result and repeats no effect. The loop contract
Loop rules apply only
when a loop is declared.

