# Update authorized issue · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: Backlog Curator

The card a caller fills to have one exact change applied to one existing issue. Send the filled card with the issue reference to Backlog Curator. An incomplete card comes back unexecuted with the reason. **Definition only:** the executor binding and Publisher's write path must be verified before a real run.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | Plain request and intended outcome |
| Which work does it concern? | The issue, its current revision and the exact change (title, body section, field or link), as descriptive links |
| What may be done? | Only the authorized change, with its approval or inherited authority |
| What answer is expected? | The saved revision with read-back, or the precise gap |
| Who receives the answer? | Named caller, return location and the next decision it expects |

## Reply · Backlog Curator fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Result, skip, block or failure in one sentence |
| What is ready? | The saved change with evidence links; a prepared payload is never shown as saved |
| What is unresolved? | Missing information, a newer revision, partial effects |
| Who acts next? | Named owner and next action; a recommendation is kept apart from an action taken |

The readable part stays above the agent block and must describe the same scope and outcome as the fields; a conflict blocks acceptance.

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `issue-update.input.v1` / `issue-update.output.v1`.

### Request envelope (Request)

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID or null, operation/run/step, actual source issue; a retry keeps the identity |
| Caller and target | Initiator kind and reference, target Skill, exact Skill and contract revisions, receiver, verified dispatch binding |
| Preset | The caller's preset reference and revision |
| Scope and bounds | The single authorized change, expected OUT, finite budget, attempt cap, fallback owner |
| Return | Reply required, immediate destination, callback correlation, allowed continuation per outcome |
| Recovery | Checkpoint, pending owner, wake event |

### Skill fields

| Field | Requirement |
| --- | --- |
| `target_issue` | Repository-qualified issue and its logical type (Story, Task, Bug, Epic, Spike or another configured type) |
| `expected_revision` | `updated_at` or body digest; a newer remote revision returns `blocked: revision_conflict` |
| `change` | Title, full body or named section, field values, or one relationship link (parent/sub-issue, blocking) |
| `source_skill` | Originating Skill and step, for example step 3 (revise) |
| `authority` | Approval reference or inherited fingerprint covering exactly this change; urgency never widens it |
| `write_binding` | Publisher; Publisher picks its own path. A missing binding returns the prepared payload as a gap |
| `checkpoint_ref` | Existing checkpoint or null; resume keeps the original identity |

### Caller presets

| Preset (owner) | Fixed values | Per call |
| --- | --- | --- |
| `po-refine-issue-update-v1` (Product Owner) | Initiator Product Owner, target the update Skill, receiver Backlog Curator | Refined item and revision, body change from the resolution, PO authority, return at the PO resolution checkpoint |
| `promotion-update-issue-v1` (Backlog Curator) | Same owner | One approved update or link with expected revision, return at the promotion checkpoint |
| `curator-direct-update-v1` | Same owner | Existing issue, expected revision, exact change and authority (manual requests as provenance), bounds, immediate return |
| `qa-issue-update-v1` (QA) | Initiator QA | Exact change and expected revision from the QA Skills, return to QA |

### Callback (Callback)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted (`updated`, `already-matching`) | Saved revision, read-back, correlation, remaining gaps | Caller checks the OUT and follows only its declared continuation |
| Blocked | Missing or stale fields, revision conflict or unsupported write, partial results, pending owner, wake condition | Supply the named evidence; no dependent effects |
| Failed / uncertain | Observed error, effects that happened, safe checkpoint, next owner | Reconcile actual state before any separately permitted retry |

### Output fields

| Field | Content |
| --- | --- |
| `outcome` | `updated`, `already-matching`, `blocked`, `failed` or `uncertain`, with reason; a missing or invalid input returns `blocked` with the precise missing input |
| `target_issue`, `saved_revision` | The issue and its revision after the write, or null |
| `readback` | Byte-exact for bodies, by value for fields and links |
| `write_receipt` | The Publisher receipt, or the capability gap with the prepared payload |
| `checkpoint_ref` | Saved continuation for an uncertain or partial write |

A duplicate reply reuses the saved disposition and repeats no effect.

</details>
