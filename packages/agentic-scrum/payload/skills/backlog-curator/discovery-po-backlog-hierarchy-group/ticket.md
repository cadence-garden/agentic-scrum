Ticket: `discovery-po-backlog-hierarchy-group` card · Skill: `discovery-po-backlog-hierarchy-group` ([SKILL.md](SKILL.md))

# Group a Scrum backlog hierarchy · Communication Ticket

Issue: `discovery-po-backlog-hierarchy-group` card · Receiver: Backlog Curator (agents/backlog-curator/)

The card a caller fills to get a proposed Epic/Story/Chore hierarchy for Spikes it has already admitted. Send the filled card with the Spikes, their evidence and the existing hierarchy to Backlog Curator. An incomplete card comes back unexecuted with the reason. **Definition only:** no runtime dispatch, schedule or activation is established here.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | A short request and the outcome it serves |
| Which work does it concern? | The admitted Spikes with their admission, full evidence, existing hierarchy and duplicate state, relevant PO decisions; profile Scrum |
| What may be done? | Planning only: no issue, link, status, comment or resync |
| What answer is expected? | Epics, Stories with candidate AC, needed Chores, `blocks` edges, prerequisite-first order, uncertainties, non-goals |
| Who receives the answer? | Named caller, return location and the next decision it expects |

## Reply · Backlog Curator fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Result, skip, block or failure in one sentence |
| What is ready? | The plan with evidence links; a plan is never shown as created work |
| What is unresolved? | Missing reads, open technical questions, partial results |
| Who acts next? | Named owner and next action; a recommendation stays apart from an action taken |

The readable part stays above the agent block and must describe the same scope and outcome as the fields; a conflict blocks acceptance.

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `backlog-hierarchy-group.input.v1` / `backlog-hierarchy-group.output.v1`.

### Request envelope (Request standard)

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID or null, operation/run/step, actual source issue; a retry keeps the identity |
| Caller and target | Initiator kind `Flow` or `Assistant` and reference, target Skill `discovery-po-backlog-hierarchy-group`, exact Skill and contract revisions, receiver Backlog Curator, verified dispatch binding |
| Preset | The caller's preset reference and revision |
| Scope and bounds | Planning only, expected OUT, finite budget, attempt cap, fallback owner |
| Return | Reply required, immediate destination, callback correlation, allowed continuation per outcome |
| Urgency | 1-10 or unknown with its reason; urgency grants no permission |
| Recovery | Checkpoint, pending owner, wake event |

### Skill fields

| Field | Requirement |
| --- | --- |
| `spikes` | Required: Spike references with revisions and the caller's admission confirmation; the Skill never selects a queue |
| `source_evidence` | Required: findings, comments, linked documents |
| `existing_hierarchy` | Required: existing items, hierarchy and duplicate state |
| `po_decisions` | Required: relevant Product Owner decisions or explicit none |
| `project_context` | Optional: configuration, repository structure, build and test capability |
| `process_profile` | Required: Scrum; any other profile returns `invalid_input:profile` |
| `return_destination` | Required: immediate caller, correlation, allowed continuation |
| `provenance` | Required: initiator kind and reference; a manual request arrives through the Gardener |
| `bounds` | Required: finite budget, attempt cap, fallback owner |

Input integrity is the only validation: each Spike exists, is readable, is admitted and is not claimed by another planning run; evidence is present; profile is Scrum. Invalid items return untouched as `invalid_input:<reason>` (`not_admitted`, `no_evidence`, `profile`). Selection, filters and ordering of the candidate pool are the caller's and are not fields here.

### Caller presets

Each caller owns and fills its preset; this card keeps a one-line reference.

| Preset (owner) | Reference |
| --- | --- |
| `promote-hierarchy-plan-v1` (Backlog Curator) | Promote Spikes `discovery-backlog-spike-promote` step 3; held in [Backlog Curator · Scrum addition](../../../docs/scrum/additions/backlog-curator.md); returns to the `discovery-backlog-spike-promote` checkpoint |
| `hierarchy-group-direct-v1` (Backlog Curator) | Direct curation request; held in the same addition |
| `po-curation-request-v1` (Product Owner) | Held in [Product Owner · Scrum addition](../../../docs/scrum/additions/product-owner.md); returns proposals, the PO decides |

A manual request is not a separate caller: it reaches an Assistant through the Gardener and is recorded as `provenance` in that Assistant's preset.

### Callback (Callback standard)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted | Complete OUT, checked evidence, correlation, remaining gaps | Caller checks the OUT and follows only its declared continuation (its plan gate) |
| Blocked | Missing or stale fields, the named missing read, partial results, pending owner, wake condition | Supply the evidence; no dependent effects |
| Failed / unexpected | Observed error, safe checkpoint, next owner | Reconcile before any separately permitted retry |

### Output fields

| Field | Content |
| --- | --- |
| `epics[]` | Proposed Epic themes with rationale |
| `stories[]` | Story boundaries, candidate AC, Dev/QA readiness notes, existing versus new |
| `chores[]` | Needed foundation Chores with evidence (verified reuse, missing prerequisite, unreadable evidence); may be empty with evidence |
| `blocks_edges[]` | Directed prerequisite-to-dependent edges, including existing items and transitive prerequisites, separate from hierarchy |
| `order` | Prerequisite-first order with readiness and estimate assumptions |
| `uncertainties`, `non_goals` | Explicit lists |
| `invalid[]` | Items returned untouched with their reason |

A ready plan is not an approval and creates nothing. Approval, creation, dependency writes and read-back belong to the caller. A duplicate reply reuses the saved disposition.

</details>

**Maintenance.** Native parent `discovery-po-backlog-hierarchy-group`; receiver Backlog Curator; standards Base issue standard, Request standard, Skill standard, Callback standard; card exemplar Refinement · Ticket contracts. A change to this contract requires checking the Skill and every caller preset above.
