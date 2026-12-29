# Technical Breakdown · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: Senior Developer

The card a caller fills to have admitted Stories broken down. Attach the Stories and send card + issues to Senior Developer. An incomplete card comes back unexecuted with the reason. **Definition only:** executor and dispatch bindings must be verified before a real run.

Participants: Flow Break Down Stories (one installed profile variant) or Senior Developer itself. The caller forms the item set; the Skill checks input integrity only. A manual request reaches the Skill through the Gardener and Senior Developer, which becomes the initiator and records the request as `provenance`.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | Which admitted Stories need a breakdown, and whether a returned plan or persisted Dev Tasks are expected |
| Which work does it concern? | Each parent issue with its acceptance criteria (IDs or wording), Dev/QA refinement and material comments; repository and base targets |
| What may be done? | Plan only, or Dev Tasks and the parent comment written through Publisher (Patterns 13); editing existing records only with explicit authority |
| What answer is expected? | Accepted plan; Dev Task links with In scope / Out of scope / Parent acceptance criteria covered; parent comment link; uncovered parts and the question cards sent |
| Who receives the answer? | Named caller and return location; the caller decides Technical Breakdown / Done and the selected profile's routing Skill handles Delivery / Ready |

## Reply · Senior Developer fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Result, skipped work, block or failure in one sentence |
| What is ready? | Concrete outputs with descriptive evidence links; a plan or draft is never shown as done |
| What is unresolved? | Missing information, withheld or blocked items, partial effects |
| Who acts next? | Named owner and next action; a recommendation is kept apart from an action taken |

The readable part stays above the agent block and must describe the same scope and outcome as the fields; a conflict blocks acceptance.

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `delivery-technical-breakdown.input.v1` / `delivery-technical-breakdown.output.v1`.

### Request envelope (Request)

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID or null, operation/run/step, actual source issue; a retry keeps the identity |
| Caller and target | Initiator kind `Flow` or `Assistant` and reference, target Skill, exact Skill and contract revisions, receiver, verified dispatch binding |
| Preset | The caller's preset reference and revision |
| Scope and bounds | Allowed inputs and effects, expected OUT, positive finite budget, attempt cap and used count, fallback owner; no implied authority |
| Return | Reply required, immediate destination, callback correlation, allowed continuation per outcome |
| Urgency | 1–10 or unknown with source; urgency never grants permission |
| Loop | when a loop is declared |

The receiver checks these before any dependent effect; an unresolved required value returns `blocked` naming it. Filled instances belong to their own source and run, not to this contract.

### Skill fields

| Field | Requirement |
| --- | --- |
| `items[]` | Required. The caller's set: parent issues with exact revision, acceptance criteria (ID or quoted wording) and refinement basis; no duplicates; within the per-call limit. The Skill never selects, filters, orders or schedules |
| `targets` | Required repository/base map per item; release bases only when explicitly configured |
| `profile` | Required. The selected profile, or `direct`, with its binding revision; it fixes the output shape (for example a single `Dev:` task, or Dev Tasks plus a parent comment), never the selection |
| `output_mode` | `plan` (return only) or `persist` (Dev Tasks and parent comment) |
| `return_destination` | Required immediate caller, callback correlation and allowed continuation |
| `provenance` | Required initiator kind and reference; for a manual request, the owner's request routed through the Gardener to Senior Developer |
| `persistence` | For `persist`: work-record binding, identity or creation discriminator, type, owner, relation and initial state, create or targeted-edit authority; used through Persist engineering plan with card |
| `comment_binding` | For `persist`: the Publisher route for the one parent Technical Breakdown comment (Senior Developer composes it), or explicit absence, which returns the prepared comment as outstanding. It authorizes that comment only: never a questions comment or any other comment, and a caller cannot widen it by its own value |
| `prior_effects` | Existing Dev Tasks, existing breakdown comment and saved receipts per item, or verified absence |
| `checkpoint_ref` | Existing breakdown checkpoint (also one held on question cards, recording `waiting_on_cards[]`) or null |

**Input integrity is the only validation:** each item exists, is readable and open, is not duplicated, fits the limit, has criteria and a refinement basis, is not claimed by another run and has no matching `Dev:` child. A failing item returns untouched as `invalid_input:<reason>`; the rest continue. This ticket authorizes no implementation, QA work or Delivery transition. A question beyond Senior Developer's authority is filed as a question card and keeps the original checkpoint; the run resumes once from it when every waited card has an answer.

### Caller presets

| Preset (owner) | Fixed values | Per call |
| --- | --- | --- |
| Family breakdown preset | Initiator Flow (the resolved profile variant), target, receiver, that variant's profile, `output_mode` `persist` | Set formed by the Flow's board configuration, claim evidence, targets, Publisher bindings, finite bounds, callback and checkpoint |
| `senior-developer-breakdown-direct-v1` | Initiator Assistant, same target and receiver | Stories named in the received request (manual ones as `provenance`), acceptance evidence, targets, `output_mode` and, for `persist`, Publisher route and authority; no queue claim |

Profile variants are alternative bindings of one Flow family, not parallel callers. An unknown required binding returns `blocked`.

### Callback (Callback)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted | Complete OUT, checked evidence and readback, correlation, remaining gaps | Caller checks the OUT and follows only its declared continuation |
| Partial / blocked | Missing or stale fields, unmet gates, completed items and receipts, pending owner, wake condition | Keep the checkpoint; continue only independent authorized work |
| Failed / unexpected | Observed error, known and uncertain effects, safe checkpoint, next owner | Reconcile actual state before any separately permitted retry; no automatic escalation |
| `QUESTION_SENT` (non-terminal) | The `request_id` of a question card sent; the request stays open | Wait on the card, never on a terminal callback; independent work continues |

Receipt, acknowledgement, acceptance and executed continuation are separate. A duplicate reply reuses the saved disposition and repeats no effect.

### Output fields

| Field | Content |
| --- | --- |
| `outcome` | `accepted`, `partial`, `blocked` or `failed`, with correlation and exact input and contract revisions |
| `plans[]` | Per item: ordered steps, purpose, risks, dependencies, acceptance mapping |
| `invalid_items[]` | Items returned untouched as `invalid_input:<reason>` |
| `dev_tasks[]` | Per task: link, `created`, `reused` or `skipped`, In scope, Out of scope, Parent acceptance criteria covered, owner and state readback |
| `breakdown_comment` | Parent comment link and readback against the verified task bodies, or the prepared text and the missing writer |
| `coverage` | Per criterion or part: owning task(s), shared-PR responsibility, where the combined result is verified, uncovered parts |
| `question_cards[]` | The `request_id` of each question card sent for a question beyond Senior Developer's authority (the reference shape of the question card); may be empty. Level, area, origin and checkpoint are read from the card. No free-text `open_decisions` list is accepted |
| `outstanding` | Remaining work, next owner and resume condition; the caller decides Technical Breakdown / Done |

</details>
