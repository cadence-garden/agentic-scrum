Ticket: `discovery-po-backlog-item-classify` card · Skill: `discovery-po-backlog-item-classify` ([SKILL.md](SKILL.md))

# Classify a Scrum backlog item · Communication Ticket

Issue: `discovery-po-backlog-item-classify` card · Receiver: Backlog Curator (agents/backlog-curator/)

The card a caller fills to get a read-only, evidenced classification of one described need under the Scrum policy. Send the filled card with the need or meeting extract and its sources to Backlog Curator. An incomplete card comes back unexecuted with the reason. **Definition only:** no runtime readiness or new authority is established here.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | The need to classify and why it matters |
| Which work does it concern? | The need or extract, its sources and any existing item, as descriptive links |
| What may be done? | Read-only classification within the stated limits |
| What answer is expected? | A type or reject/defer disposition with a one-line rationale and evidence |
| Who receives the answer? | Named caller and return location |

## Reply · Backlog Curator fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Result, block or failure in one sentence |
| What is ready? | The classification and its evidence links |
| What is unresolved? | Missing decisions or evidence |
| Who acts next? | Named owner and next action; a recommendation is not an executed change |

The readable part stays above the agent block and must describe the same scope and outcome as the fields; a conflict blocks acceptance.

<details><summary><strong>Agent contract</strong></summary>

Inherits the complete Request standard and Callback standard envelopes; the fields below add to them.

| Field | Requirement |
| --- | --- |
| `request_id`, `upstream_request_id` | Stable identity and original request, or explicit null for a root request; a replay keeps the identity |
| `initiator` | Exactly one Flow or Assistant, with reference and revision |
| `recipient`, `target_skill` | Backlog Curator; Skill `discovery-po-backlog-item-classify`; pinned Skill and contract revisions |
| `preset_ref` | The caller's preset and revision; the caller supplies the instance values |
| `operation_input` | Need or authorized meeting extract; intended outcome and scope, uncertainty, optional type hint; confirmed Scrum profile and the current declared type and eligibility policy; affected areas; existing item or duplicate identity, or explicit none; source revisions and completeness limits |
| `sources` | Exact references, revisions and completeness limits |
| `authority`, `bounds` | Allowed (read-only) effects, finite budget, attempt ceiling, runtime binding, fallback owner; an unknown required value blocks |
| `callback` | Immediate destination, original caller, expected result fields, continuation per outcome |
| `outcome` | `complete`, `partial`, `blocked` or `failed`, backed by observed evidence; acknowledgement is not acceptance |
| `operation_output` | Declared type or reject/defer/unbound disposition; one-line rationale; evidence and revisions; scope and uncertainty; duplicate or parent context where evidenced; technical intent for a Chore or technical Task; missing decisions and next owner; no tracker writes or status changes |
| `recovery` | Partial effects, checkpoint, missing inputs, next owner, wake condition; denied effects and holds stay as they are |

The owner validates IN, revisions and authority before work and checks OUT against evidence before returning. Delayed or duplicate replies reuse the saved disposition. Normal and authorized Emergency requests share the envelope; urgency grants no authority.

### Caller presets

Each caller owns and fills its preset; this card keeps a one-line reference.

| Preset (owner) | Reference |
| --- | --- |
| `notes-classification-scrum-v1` (Meeting Coordinator) | Held in Meeting Coordinator · Scrum addition; only for a proposed backlog action at Notes `discovery-meeting-notes-process` |
| `po-curation-request-v1` (Product Owner) | Held in [Product Owner · Scrum addition](../../../docs/scrum/additions/product-owner.md) |
| `manual-classification-v1` (Backlog Curator) | Held in [Backlog Curator · Scrum addition](../../../docs/scrum/additions/backlog-curator.md) |
| Flow preset | None configured; an unconfigured Flow preset blocks dispatch |

### Caller restrictions

For Notes the frozen Scrum selection holds, there is no automatic Bug proposal and no issue creation. Operational work is not rejected only for lacking a repository change. An unknown profile or taxonomy blocks the dependent call with no substitute. Replaying an unchanged request and evidence reuses the saved result.

</details>

**Maintenance.** Native parent `discovery-po-backlog-item-classify`; receiver Backlog Curator; standards Base issue standard, Request standard, Skill standard, Callback standard; card exemplar Refinement · Ticket contracts. A change to this contract requires checking the Skill and every caller preset above.
