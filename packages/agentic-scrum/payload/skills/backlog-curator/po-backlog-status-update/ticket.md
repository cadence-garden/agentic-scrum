Ticket: `po-backlog-status-update` card · Skill: `po-backlog-status-update` ([SKILL.md](SKILL.md))

# Update allowed workflow status · Communication Ticket

Issue: `po-backlog-status-update` card · Receiver: Backlog Curator (agents/backlog-curator/)

The card a caller fills to have one permitted Scrum change (one Status transition, or one `process/…` label added or removed) applied to one item and read back. Cadence framework stages are never a target. Send the filled card with the item to Backlog Curator. An incomplete card comes back unexecuted with the reason. **Definition only:** the executor and the Publisher status route must be verified before a real run.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | Which item moves to which Status, or which label is added or removed, and the step or decision that needs it |
| Which work does it concern? | The item, its type and the status the caller last read, as descriptive links |
| What may be done? | The single change and its authority, in plain words |
| What answer is expected? | The read-back Status and labels, or why it was denied or not attempted |
| Who receives the answer? | Named caller and return location |

## Reply · Backlog Curator fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Applied, already in target, denied, blocked or uncertain, in one sentence |
| What is ready? | The item link with its read-back Status and labels; a planned change is never shown as done |
| What is unresolved? | Missing permission or binding, a conflicting status, an uncertain write awaiting reconciliation |
| Who acts next? | Named owner and next action |

The readable part stays above the agent block and must describe the same scope and outcome as the fields; a conflict blocks acceptance.

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `po-backlog-status-update.input.v2` / `po-backlog-status-update.output.v2`. The v1 pair (`open_questions` copied onto the receipt) is deprecated: no new v1 call is accepted, and v1 receipts stay readable until the release that retires v1; v1 and v2 never mix on one item.

### Request envelope (Request standard)

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID or null, operation/run/step, actual source issue; a retry keeps the identity |
| Caller and target | Initiator kind `Flow` or `Assistant` and reference, target Skill `po-backlog-status-update`, exact Skill and contract revisions, receiver Backlog Curator, verified dispatch binding |
| Preset | The caller's preset reference and revision |
| Scope and bounds | One change, expected OUT, positive finite budget, attempt cap and used count, fallback owner |
| Return | Reply required, immediate destination, callback correlation, allowed continuation per outcome |
| Urgency | 1-10 or unknown with its reason; urgency grants no permission |

### Skill fields

| Field | Requirement |
| --- | --- |
| `item` | Required: reference, work item type (`spike`, `epic`, `story`, `bug`, `chore`, `task`, `meeting-notes`) and project item identity |
| `from_status` | Required: the expected current Status; a mismatch returns blocked |
| `to_status` | Required for a Status transition: the target Status option in the selected deployment mapping; never a Cadence stage. Absent for a label change |
| `label_change` | Required for a label change: `add` or `remove` and one label from the Scrum profile's declared set, bound in the deployment. Absent for a Status transition; a card with both or neither returns `invalid_input` |
| `profile` | Required: Scrum |
| `question_cards[]` | v2, only for `scrum-route-v1` with a `label_change` on `process/needs-attention`: the card `request_id`s (the Core question card reference shape) that `attention_request` names for this item. Only IDs: question, area, `sources_checked`, origin session, checkpoint, level and state stay on the card and are read from it at check time, never copied. Empty, an unknown card, a card that does not name `item`, or for an add a closed card returns `invalid_input:question_cards`. Absent otherwise |
| `attention_request` | v2, required with `question_cards[]`: the top Gardener's escalation request (mark `process/needs-attention`, level red) for an add, or its clear request for a remove (the Gardener attention authority), with its Request ID and the escalating Gardener: the Gardener's `assignment-escalate` or `assignment-clear` request `{request_id, publisher: {action: mark | clear, item, mark, question_cards}}`, whose `publisher.question_cards` is this card's `question_cards[]`. It is the authority for the label change and is checked as given, not against the card's `human_escalation`, which the top Gardener records only after this write reads back (the Gardener card callback) |
| `open_questions` | v1, deprecated: no new call carries it, because no routing row adds the label on a Flow return any more; a card carrying it returns `invalid_input:question_cards`. Receipts written earlier with `open_questions` stay readable by the v1 Answer Questions path until the release that retires v1. Never posted as a comment |
| `authority` | Required: role, permission-matrix revision, and the caller step or approval behind the move |
| `binding` | Required: Publisher ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)); Backlog Curator composes the target status with a current-value guard, Publisher picks and runs the write, read-back comes from Publisher's result; missing or unverified returns blocked |
| `checkpoint_ref` | Existing checkpoint or null; resume keeps the request identity |

Input integrity is the only validation besides the permission check: the item exists, is readable, is on the board and is not claimed by another run. An invalid request returns untouched as `invalid_input:<reason>`. Choosing the item or target is the caller's.

### Caller presets

Each caller owns and fills its preset; this card keeps a one-line reference.

| Preset (owner) | Reference |
| --- | --- |
| `promotion-status-v1` (Backlog Curator) | Promote Spikes `discovery-backlog-spike-promote`; Scrum effects: label `process/ready-for-refinement` on a new child and Spike Status `Done`, held in [Backlog Curator · Scrum addition](../../../docs/scrum/additions/backlog-curator.md) |
| Status direct request (Backlog Curator) | Held in the same addition |
| `scrum-route-v1` (Backlog Curator) | Scrum routing (labels and Status), and in v2 the Scrum execution of the top Gardener's mark and clear requests for `process/needs-attention` (`bindings.attention_mark`); the preset, its routing rows and its Status permissions row are held in the same addition |
| `po-status-request-v1` (Sprint Planning Coordinator) | Held by Sprint Planning Coordinator; the Product Owner's decision is the authority evidence. Used for a status change outside Sprint planning commit, which itself sets the in-sprint status through Publisher in its step 6 ([Product Owner · Scrum addition](../../../docs/scrum/additions/product-owner.md)) |

A manual request is not a third initiator kind: it reaches an Assistant through the Gardener and is recorded as provenance. These are defined cases, not observed dispatches.

### Callback (Callback standard)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted (`applied`, `already_in_target`) | Read-back Status and labels, correlation, permission evidence used; the routing receipt with the carried `question_cards[]` IDs as given and the `attention_request` Request ID | Caller checks the OUT and follows only its declared continuation |
| Denied / blocked / `invalid_input:question_cards` | The denying rule or missing field or binding, unchanged status read-back, pending owner | Keep the checkpoint; no write was made. The route never retries: the top Gardener re-reads its open cards and sends a new request only for cards still open |
| Failed / uncertain | Observed error, whether the write may have applied, reconciliation result, next owner | Reconcile the actual status before any separately permitted retry |

### Output fields

| Field | Content |
| --- | --- |
| `outcome` | `applied`, `already_in_target`, `denied`, `blocked`, `uncertain`, `failed` or `invalid_input:<reason>`, with correlation and revisions |
| `validation` | Permission rule and mapping revision checked, with the decision |
| `readback` | Actual Status and labels after the attempt (or unchanged) and read time |
| `receipt` | For `process/needs-attention`: item, label change, `question_cards[]` as given, `attention_request` Request ID, Publisher receipt and readback. It never stores question text, level or area (earlier v1 receipts keep `open_questions` until the release that retires v1) |
| `recovery` | For uncertain or failed writes: reconciliation result, next owner, safe continuation |

A duplicate request reuses the saved disposition and repeats no write.

</details>

**Maintenance.** Native parent `po-backlog-status-update`; receiver Backlog Curator; write route Publisher; standards Base issue standard, Request standard, Skill standard, Callback standard; card exemplar Refinement · Ticket contracts. A change to this contract requires checking the Skill and every caller preset above.
