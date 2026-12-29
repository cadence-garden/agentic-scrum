# Process Meeting Notes · input and output tickets

Skill: [SKILL.md](SKILL.md) · Receiver: Meeting Action Processor

<!-- Installed copy of the card. Change the source card first, then re-sync this file. -->

**This is the card for — callers take this template, fill it, attach the reviewed Notes issue with its approved actions, and send card + inputs to Meeting Action Processor. An incomplete card is returned unexecuted with a reason.**

Reusable API contract for Process approved Meeting Notes actions, owned by Meeting Action Processor. **Definition only: executor and dispatch bindings require verification before execution.**

## What this ticket is for

Execute the actions a human approved in one reviewed Meeting Notes document and return verified links, withheld actions and outstanding scope.

**Participants:** Process Meeting Notes Flow (one profile variant), Meeting Action Processor or Product Owner → Meeting Action Processor.

### Human-readable request · caller fills

| Question | Information to provide |
| --- | --- |
| What is needed, and why? | Which reviewed Notes need their approved actions executed, and the outcome expected |
| What work does this concern? | The Notes and revision, each approved action with its assignee and destination. Use descriptive links. |
| What may be done? | The approved operations and destinations, and meaningful limits in ordinary language |
| What answer is expected? | Verified links per action, Notes return links, withheld actions and outstanding scope |
| Who receives the answer? | Named caller and return location; who decides Meeting Notes / Done |

### Human-readable reply · receiver fills

| Question | Information to provide |
| --- | --- |
| What happened? | Result, skipped work, block or failure in one clear sentence |
| What is ready? | Concrete outputs with descriptive evidence links; a plan or draft is not presented as done |
| What remains unresolved? | Missing information, withheld or blocked items and any partial effects |
| Who does what next? | Named owner and next action, distinguishing a recommendation from an action already taken |

Every filled request and reply keeps this readable summary visible above its collapsed agent block. Explain the useful result first; identifiers and machine fields alone do not satisfy the ticket. The summary and structured fields describe the same scope and outcome; conflicting versions block acceptance until reconciled.

<details><summary><strong>Agent contract</strong> (input/output, validation and callback; <a href="">template</a>)</summary>

Semantic pair: `process-approved-meeting-notes-actions.input.v1` / `process-approved-meeting-notes-actions.output.v1`. Flow and Assistant presets supply instance context; this contract defines the required fields.

## Shared request envelope

Inherit the complete request template and callback template, and the loop contract when a loop is declared; this document adds the Skill-specific fields below, not a replacement protocol.

| Field group | Caller supplies before dispatch |
| --- | --- |
| Invocation identity | Stable request ID, upstream request ID or null, operation/run/step and actual source issue; retries preserve identity |
| Caller and target | Initiator kind `Flow\|Assistant`, initiator reference, target Skill, exact Skill/contract revisions, receiving Assistant and verified dispatch binding |
| Preset | Caller-owned preset reference/revision; fixed values and supplied instance values must satisfy this contract |
| Scope and bounds | Allowed inputs/effects, expected OUT, positive finite budget, attempt cap and used count, fallback owner; no implied authority |
| Return | Reply required, immediate return destination, callback correlation and outcome-specific allowed continuation |
| Urgency | Value 1–10 or unknown with source/reason; urgency does not grant permission |

The caller completes mandatory fields; the receiving Assistant validates them before dependent effects. An unresolved required value returns blocked with the precise missing input. Filled runtime instances belong to their actual source/run, not as children of this reusable contract.

## Callback routing

| Returned outcome | Required content | Permitted continuation |
| --- | --- | --- |
| Accepted | Complete typed OUT, checked evidence and readback, request/revision correlation and remaining gaps | Caller checks its OUT and follows only the predeclared authorized continuation |
| Partial / blocked | Missing or stale fields, unmet gates, completed items and receipts, pending owner and wake condition | Preserve the checkpoint; continue only independent authorized work |
| Failed / unexpected | Observed error, known and uncertain effects, safe checkpoint and next owner | Reconcile actual state before any separately permitted retry; no automatic escalation |

Receipt, acknowledgement, acceptance and executed continuation are separate. Duplicate replies reuse the saved disposition and do not repeat effects.

### Skill-specific input fields

| Field | Type / requirement |
| --- | --- |
| `notes` | Required reviewed Notes reference and exact revision; transcript references |
| `actions[]` | Required ordered list: stable `action_id`, action text, `kind` (`agenda\|comment\|document_change\|spike`), review state `approved` (the meeting action plan helper's `reviewStates`), item and plan digests, assignee, destination and approval evidence (reviewer, or the confirmed policy for an auto-approval). Withheld dispositions are listed separately, never executed |
| `context` | Affected areas with a brief reason, known facts, agreed constraints and research directions per research question |
| `profile` | Selected process profile and its declared routing mode; calendar/agenda exception configuration when the profile requires one |
| `bindings` | Verified write capability per operation: agenda placement through Publisher publication-execute with its ticket; linked-issue comment and Notes return links through Publisher ([Patterns 13 · Write through the Publisher](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)) (the owning Assistant composes the content); document change through the document Skill with its ticket and the Spike route (Spike Coordinator → the Spike create Skill with its ticket) |
| `prior_effects` | Existing destination state and receipts per `action_id`, or verified absence |
| `checkpoint_ref` | Existing checkpoint or null for a new request; preserve the original request identity on resume |

A changed action text, scope, destination or authority invalidates its earlier approval. Notes synthesis grants no execution. A Publisher receipt alone does not authorize a source status change.

### Caller presets

| Caller case | Fixed/prefilled values | Values supplied for each invocation |
| --- | --- | --- |
| Discovery · Process Meeting Notes through its installed profile variants (each variant links this Flow and binds its profile) | Initiator Flow (the resolved variant); target; receiving owner; profile of that variant | Reviewed Notes revision, approved actions, destinations, queue evidence and claim, finite bounds, callback and checkpoint |
| Meeting Action Processor | Initiator Assistant; target; receiving owner | One approved action with its Notes identity, approval evidence, destination, bounds and immediate return; no queue claim |
| Product Owner | Initiator Assistant; target; approval owner | Same as above; verify the executor binding before use |
| Manual one-time request (provenance: owner → Gardener → receiving Assistant) | Initiator Assistant (the Assistant that received the user's request); target | One approved action, the user's request as provenance, authority, bounds and the single return destination |

Profile variants are alternative bindings of one Flow family, not separate parallel callers. A manual request creates no third initiator kind, public command or schedule. These are defined cases, not observed dispatches; unknown required bindings return blocked.

## Output ticket · Action results

| Field | Type / completion condition |
| --- | --- |
| `outcome` | `accepted\|partial\|blocked\|failed`, with request/upstream correlation and exact input/contract revisions |
| `results[]` | Per `action_id`: `created\|reused\|blocked\|failed`, destination link, receipt reference and readback |
| `spikes[]` | Per research question: Spike link, Objectives link, `created\|reused`, Spike Refinement / Ready readback |
| `notes_links` | Saved Notes return-link update and its readback, or the save gap |
| `withheld[]` | Actions not executed, with disposition and decision owner |
| `outstanding` | Remaining work, next owner and resume condition; the caller decides Meeting Notes / Done |

</details>

**Exemplar:** Refinement · Ticket contracts (card exemplar; the Skill exemplar is Skill · discovery-meeting-refinement-hold, label `cadence-exemplar`). Before using this card, read the exemplar and for newer rules.
