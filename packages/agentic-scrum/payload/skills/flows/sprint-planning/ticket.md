Card: Sprint planning commit · Ticket contracts · Skill: Sprint planning commit `delivery-sprint-planning-commit`, installed as `plan-sprint-scrum` ([SKILL.md](SKILL.md))

# Sprint planning commit · input and output tickets

Receiver: Sprint Planning Coordinator (`sprint-planning-coordinator`). Callers take this card, fill it, attach the ordered candidate issues they formed and the target sprint or planning window, and send card + inputs to Sprint Planning Coordinator. An incomplete card is returned unexecuted with a reason. **Definition only:** no runtime dispatch, schedule or activation is established here. Until the coordinator's role is registered, the Product Owner receives the card and performs its steps (see [SKILL.md](SKILL.md)).

## What this card is for

Plan the next sprint from the candidates the caller delivers: fit them into velocity in the delivered order, get the Product Owner's product decision and one human confirmation, then have Publisher apply the plan and read it back. Selecting the candidate pool and its order is the caller's.

**Participants:** Plan Sprint · Scrum, Scrum Master (planning routine) or Product Owner → Sprint Planning Coordinator, which executes the Skill; the Product Owner keeps the product decision on the plan. Publisher performs every write. A manual request goes owner → Gardener → Product Owner or Scrum Master, which fills this card and becomes the initiator (recorded as `provenance`); there is no third entry kind.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | Which sprint is being planned and why now (no plan for the next planned sprint, or a manual request) |
| Which issues? | The ordered candidates the caller formed (Scrum: backlog items labelled `process/ready-for-planning` in backlog order), with descriptive links |
| What may be done? | Plan, confirm once, then have Publisher write the sprint link, status, assignee and label removal, create the sprint when the plan says so, and file question cards for held issues |
| What answer is expected? | Planned, held and skipped issues; points against velocity; unused capacity; held issues' question cards; Publisher receipts |
| Who receives the answer? | Named caller and return location |

## Reply · Sprint Planning Coordinator fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Plan applied, declined, partial or blocked, in one sentence |
| What is ready? | Issues read back in the sprint, with links |
| What is unresolved? | Held issues with their question cards (`QUESTION_SENT`), skipped issues with reasons, incomplete writes, a pending Publisher learn request |
| Who acts next? | Scrum declares no router and hands off by its declared stage labels; held issues resume when every question card is answered |

The readable part stays above the agent block and must describe the same scope and outcome as the fields; a conflict blocks acceptance.

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `sprint-planning-commit.input.v1` / `sprint-planning-commit.output.v1`.

### Request envelope (Request standard)

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID or null, operation/run/step, actual source issue; a retry keeps the identity |
| Caller and target | Initiator kind `Flow` or `Assistant` and reference, target Skill Sprint planning commit, exact Skill and card revisions, receiver Sprint Planning Coordinator |
| Preset | The caller's preset reference and revision |
| Scope and bounds | Allowed inputs and effects, expected OUT, finite budget, attempt cap, fallback owner |
| Return | Reply required, immediate destination, callback correlation, allowed continuation per outcome |
| Urgency | 1-10 or unknown with its reason; urgency grants no permission |
| Recovery | Checkpoint reference or null; pending owner and wake event on resume |

### Skill fields

| Field | Requirement |
| --- | --- |
| `candidate_set` | Required: ordered issue references with revisions, formed by the caller, no duplicates; the caller states its own limit |
| `process_profile` | Required: profile and binding revision |
| `planning_window` | Required: target sprint, or "create next" with the calendar's dates |
| `velocity_source` | Required: configured value or source, `median-last-n` with n (default five), or operator override |
| `confirmation_route` | Required: who gives the single human confirmation and how it returns (through the Gardener) |
| `provenance` | Required: initiator kind (`Flow` or `Assistant`) and reference; for a manual request, the owner's request routed through the Gardener |
| `return_destination` | Required: immediate caller, callback correlation and allowed continuation |
| `bounds` | Required: write authority (exercised only through Publisher), finite budget, attempt cap and fallback owner |

Optional: `checkpoint_ref` (an interrupted plan to complete first) and `existing_commitments` (already placed issues and points; otherwise read).

Input integrity is the only validation: each candidate exists, is readable and open, appears once, has assessable content and is not claimed by another run; the set is within the caller's stated limit. An invalid candidate returns untouched as `invalid_input:<reason>`; the rest continue. Which issues are planning-ready, their order and the limit belong to the caller and are not re-decided here.

### Caller presets

Each caller owns and fills its preset; this card keeps a one-line reference.

| Preset (owner) | Fixed values | Supplied per invocation |
| --- | --- | --- |
| `plan-sprint.flow.182.entry.v1` (Plan Sprint · Scrum) | Initiator Flow; target Sprint planning commit; receiver Sprint Planning Coordinator; profile Scrum | Candidates from the Flow's board configuration, planning window, velocity source, confirmation route, bounds, return to the Flow |
| `sm-plan-sprint-request-v1` (Scrum Master) | Initiator Assistant Scrum Master; target Sprint planning commit; receiver Sprint Planning Coordinator | Candidates Scrum Master forms when the next planned sprint lacks a plan; planning window; return to Scrum Master |
| `po-plan-sprint-direct-v1` (Product Owner, held in [Product Owner · Scrum addition](../../../docs/scrum/additions/product-owner.md)) | Initiator Assistant Product Owner; target Sprint planning commit; receiver Sprint Planning Coordinator | Candidates the Product Owner chose, or a manual request through the Gardener (provenance); return to the Product Owner |

A manual request is not a separate caller: it reaches the Product Owner or Scrum Master through the Gardener and is recorded as `provenance` in that Assistant's preset; the call returns once to that Assistant.

### Callback (Callback standard)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted | Complete OUT, checked evidence, correlation, remaining gaps | Caller checks the OUT and follows only its declared continuation |
| Blocked | Missing or stale fields, unmet prerequisites or a Publisher gap (with Publisher's learn request), partial results, pending owner, wake condition | Supply the named input or binding; no dependent effects |
| Failed / unexpected | Observed error, partial effects, safe checkpoint, next owner | Reconcile actual state before any separately permitted retry |

A duplicate reply reuses the saved disposition and does not repeat effects.

### Output fields

| Field | Content |
| --- | --- |
| `planned` | Issue, type, Story Points, running total, sprint; read back in the sprint |
| `held` | Issue with unanswered questions; its `question_cards[]` (`request_id` per filed card) and `QUESTION_SENT`; no gate label and no comment of the run's own (a question cards comment only under `questions_comment: render`) |
| `skipped` | Issue with reason (the fit check's reason codes, gate label gained since the yes, `invalid_input:<reason>`) |
| `stopped_at` | First Story that did not fit and the remaining points |
| `velocity` | Value, basis and sample count, or operator override |
| `confirmation` | The Product Owner's product decision and the operator's yes / no / edits with its time; no writes without yes |
| `receipts` | Publisher receipts and readback per write; incomplete writes listed |
| `checkpoint_ref` | Saved continuation for interrupted applies and for held issues waiting on their cards |

The fit check runs on the [Sprint backlog plan card](../../product/plan-sprint/ticket.md) with the preset `plan-sprint-selection-v1`. The [coordinator contract](../../../scripts/scrum/sprint-planning-coordinator.cjs) checks these fields.

</details>

**Maintenance.** Native parent: Sprint planning commit. Receiver: Sprint Planning Coordinator. Product decision: Product Owner. Writer: Publisher, which learns a missing binding from the Gardener. Fit check: Sprint backlog plan and its card. Questions: Product Owner · Question card. Standards: Base issue standard, Request standard, Callback standard, Skill standard; card exemplar Refinement · Ticket contracts. A change to this card requires checking the Skill and every caller preset above.
