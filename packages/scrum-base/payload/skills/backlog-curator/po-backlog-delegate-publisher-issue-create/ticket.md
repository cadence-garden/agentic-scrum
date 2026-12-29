# Create authorized issue · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: Backlog Curator

The card a caller fills to ask for one new backlog item. Send the filled card with the exact payload and its authority evidence to Backlog Curator. An incomplete card comes back unexecuted with the reason. **Definition only:** the executor binding and Publisher's create binding must be verified before a real run.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | Plain purpose and the outcome expected |
| Which work does it concern? | Request kind, source issue or finding, type of the new item, destination and parent, as descriptive links |
| What may be done? | The exact item to create and the approval or inherited authority behind it |
| What answer is expected? | The created or reused item with read-back, or the prepared payload and gap |
| Who receives the answer? | Named caller, return location and the next decision it expects |

## Reply · Backlog Curator fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Created, reused, prepared, blocked or invalid, in one sentence |
| What is ready? | The saved item with evidence links; a prepared payload is never shown as created |
| What is unresolved? | Missing information, duplicates found, partial effects |
| Who acts next? | Named owner and next action; a recommendation is kept apart from an action taken |

The readable part stays above the agent block and must describe the same scope and outcome as the fields; a conflict blocks acceptance.

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `issue-create.input.v1` / `issue-create.output.v1`.

### Request envelope (Request)

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID or null, operation/run/step, actual source issue; a retry keeps the identity |
| Caller and target | Initiator kind `Assistant`, initiator reference, target Skill, exact Skill and contract revisions, receiver, verified dispatch binding |
| Preset | The caller's preset reference and revision |
| Applied sources | Source links and the exact revisions applied |
| Scope and bounds | The one permitted create effect, expected OUT, finite time/operation budget, retry limit, cancellation route |
| Return | Reply required, immediate destination and checkpoint, callback correlation, allowed continuation |
| Urgency | 1–10 or unknown with source; urgency never widens authority |
| Recovery | Checkpoint, reconciled earlier outcomes, pending owner; a replay returns the saved result |

### Skill fields

| Field | Requirement |
| --- | --- |
| `request_kind` | `research-task`, `approved-spike`, `promotion-child`, `qa-bug`, `qa-subtask` or `direct`, matching the preset; `arch-followup` is disabled and returns `invalid_input:kind_disabled` |
| `type` | Allowed for the kind: Task; Spike; the approved row's Epic/Story/Task/Spike; Bug; Task under the source Story; any configured type except Bug |
| `title`, `body` | Exact content; body carries `<!-- cadence-dedupe:<key> -->` |
| `destination` | Repository, parent or explicit none, configured labels, assignee, System with basis, entry Flow/Status, optional Attention value (never a label) |
| `authority` | Per kind: investigation authority; Notes approval; approved plan digest; parent authority or captured confirmation; QA preparation scope; requester's approval of the frozen plan |
| `identity` | `dedupe_key`, stable request/action identity, source issue and revision |
| `authorship` | `qa-bug`: `qa_report_status: ready` with the QA report; technical content: ready Dev contribution or intent-only shell authorization |
| `provenance` | Initiator Assistant and upstream Skill or Flow; manual requests name the owner's request routed by the Gardener |

The receiver checks these fields only; classification, Epic choice, plan approval and selection stay with the caller.

### Caller presets

| Preset (owner) | Fixed values | Per call |
| --- | --- | --- |
| *Optional research Task creation* | `research-task`, `type: Task`, `source_skill: discovery-backlog-spike-refinement` | Source Spike and revision as parent, Dev-authored payload, inherited authority, dedupe identity, checkpoint |
| `notes-spike-create-v1` | `approved-spike`, `type: Spike`, entry `Spike Refinement / Ready` | Shaped payload, Notes approval, source action, dedupe key, checkpoint |
| `promotion-create-issue-v1` | `promotion-child`, same owner | Approved row type and payload, plan digest, optional hierarchy, dedupe identity, checkpoint |
| `qa-bug-create-v1` | `qa-bug`, `type: Bug` | Frozen QA payload, ready report, labels, assignee, destination, dedupe identity, authority, checkpoint |
| `qa-subtask-create-v1` | `qa-subtask`, `type: Task` | QA payload, parent Story and revision, QA assignee, dedupe identity, preparation scope, checkpoint |
| `curator-direct-create-v1` | `direct`, same owner | Classified type, payload, requester's plan approval, dedupe identity, provenance, single return |
| `arch-followup-issue-create-v1` · **disabled** | `arch-followup` | Returns `invalid_input:kind_disabled` |

### Callback (Callback)

| Outcome | Content | Continuation |
| --- | --- | --- |
| `created`, `already-matching` | Issue identity and read-back, correlation, remaining gaps | Caller checks the OUT and follows only its declared continuation |
| `prepared`, `blocked`, `invalid_input:<reason>` | Frozen payload or untouched request, the missing field, authority or binding, pending owner | Supply the named evidence; no dependent effects |
| `partial`, `uncertain` | Observed error, effects that happened, safe checkpoint, next owner | Reconcile actual state before any separately permitted retry |

### Output fields

| Field | Content |
| --- | --- |
| `outcome` | One of the outcomes above, with reason |
| `request_kind` | The admitted kind |
| `payload_digest` | Digest of the frozen payload, or null for `invalid_input` |
| `issue` | Actual number and URL, or null |
| `readback` | Body digest, Issue Type, System, Flow/Status, assignee, parent and source links, labels, Attention field when requested |
| `publisher_receipt` | Publisher's receipt, or the missing binding |
| `checkpoint_ref`, `next_action` | Reconciled uncertain effects, checkpoint and recommended next owner (for example QA for a returned Bug request) |

Receipt, acceptance and executed continuation are separate. A duplicate reply reuses the saved disposition and repeats no effect.

</details>
