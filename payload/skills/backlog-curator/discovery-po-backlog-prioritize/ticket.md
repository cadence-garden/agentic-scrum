Ticket: `discovery-po-backlog-prioritize` card · Skill: `discovery-po-backlog-prioritize` ([SKILL.md](SKILL.md))

# Prioritize a Scrum backlog · Communication Ticket

Issue: `discovery-po-backlog-prioritize` card · Receiver: Backlog Curator (agents/backlog-curator/)

The card a caller fills to have the candidates it chose ranked under the Product Owner's priority policy. Send the filled card with the candidates and signals to Backlog Curator. An incomplete card comes back unexecuted with the reason. **Definition only:** no runtime dispatch, schedule or activation is established here.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | A short request and the outcome it serves |
| Which work does it concern? | The candidates (no duplicates), the declared policy and decisions, signals, dependency and readiness evidence; profile Scrum |
| What may be done? | Ordering only; optionally one dependency-order comment on a named Epic, through Publisher |
| What answer is expected? | An ordered table with a reason per row and the dependency order |
| Who receives the answer? | Named caller, return location and the next decision it expects |

## Reply · Backlog Curator fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Result, skip, block or failure in one sentence |
| What is ready? | The ranking with evidence links; a recommendation is never shown as a decision |
| What is unresolved? | Missing signals, unreadable dependencies, partial effects |
| Who acts next? | Named owner and next action |

The readable part stays above the agent block and must describe the same scope and outcome as the fields; a conflict blocks acceptance.

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `backlog-prioritize.input.v1` / `backlog-prioritize.output.v1`.

### Request envelope (Request standard)

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID or null, operation/run/step, actual source issue; a retry keeps the identity |
| Caller and target | Initiator kind `Flow` or `Assistant` and reference, target Skill `discovery-po-backlog-prioritize`, exact Skill and contract revisions, receiver Backlog Curator, verified dispatch binding |
| Preset | The caller's preset reference and revision |
| Scope and bounds | Ordering (plus the optional comment), expected OUT, finite budget, attempt cap, fallback owner |
| Return | Reply required, immediate destination, callback correlation, allowed continuation per outcome |
| Urgency | 1-10 or unknown with its reason; urgency grants no permission |
| Recovery | Checkpoint, pending owner, wake event |

### Skill fields

| Field | Requirement |
| --- | --- |
| `candidates` | Required: issue references with revisions, no duplicates; scope formed by the caller |
| `priority_policy` | Required: the PO's declared decisions and rubric, with revision |
| `priority_signals` | Required: Spike, meeting-note or PO-comment signals, or explicit none |
| `dependency_evidence` | Optional: dependency and readiness evidence, including routing evidence from `discovery-open-questions-route` |
| `comment_authority` | Optional: the Epic for one dependency-order comment; absent means no comment |
| `process_profile` | Required: Scrum |
| `return_destination` | Required: immediate caller, correlation, allowed continuation |
| `provenance` | Required: initiator kind and reference; a manual request arrives through the Gardener |
| `bounds` | Required: finite budget, attempt cap, fallback owner |

Input integrity is the only validation: each candidate exists, is readable and open, appears once and is not claimed by another ranking run; the policy is present; profile is Scrum. Invalid items return untouched as `invalid_input:<reason>` (`closed`, `duplicate`, `no_policy`). Selection, filters and the pool's own order are the caller's.

### Caller presets

Each caller owns and fills its preset; this card keeps a one-line reference.

| Preset (owner) | Reference |
| --- | --- |
| `plan-sprint-prioritize-v1` (Sprint Planning Coordinator) | Held by Sprint Planning Coordinator; optional, ranks before Sprint planning commit (card Sprint planning commit · Ticket contracts), which does no ranking |
| `prioritize-direct-v1` (Backlog Curator) | Held in [Backlog Curator · Scrum addition](../../../docs/scrum/additions/backlog-curator.md) |
| `po-curation-request-v1` (Product Owner) | Held in [Product Owner · Scrum addition](../../../docs/scrum/additions/product-owner.md) |

`promote-prioritize-v1` is not adopted: promotion never prioritizes. A manual request is recorded as `provenance` in the receiving Assistant's preset.

### Callback (Callback standard)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted | Complete OUT, checked evidence, correlation, remaining gaps | Caller checks the OUT and follows only its declared continuation |
| Blocked | Missing or stale fields, partial results, pending owner, wake condition | Supply the evidence; no dependent effects |
| Failed / unexpected | Observed error, partial effects (including an uncertain comment), safe checkpoint, next owner | Reconcile before any separately permitted retry |

### Output fields

| Field | Content |
| --- | --- |
| `ranked[]` | Issue, rank, rationale and applied policy rule, in priority order |
| `dependency_order` | Documented dependency sequence |
| `comment_receipt` | Publisher's receipt for the authorized comment, else null |
| `gaps[]` | Missing signals or unreadable dependencies |
| `invalid[]` | Items returned untouched with their reason |

The order is a recommendation; status changes and board Order writes belong to the caller. A duplicate reply reuses the saved disposition.

</details>

**Maintenance.** Native parent `discovery-po-backlog-prioritize`; receiver Backlog Curator; write route Publisher; standards Base issue standard, Request standard, Skill standard, Callback standard; card exemplar Refinement · Ticket contracts. A change to this contract requires checking the Skill and every caller preset above.
