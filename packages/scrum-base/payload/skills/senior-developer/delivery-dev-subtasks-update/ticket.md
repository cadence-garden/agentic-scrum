# Persist engineering plan · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: Senior Developer

The card a caller fills to save one accepted plan task as one Dev Task, or to apply one explicitly targeted edit, through Publisher ([Patterns 13 · Write through the Publisher](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)), with readback against the accepted plan. Attach the accepted plan and send card + inputs to Senior Developer. An incomplete card comes back unexecuted with the reason. **Definition only:** executor and dispatch bindings must be verified before a real run.

Participants: Senior Developer, either running [Technical Breakdown](../delivery-technical-breakdown/SKILL.md) or on an explicit work-record operation; a manual request reaches it through the Gardener and is kept as `provenance`.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | Which accepted plan task must be saved as which work record |
| Which work does it concern? | Parent issue, exact record identity or creation discriminator, the accepted content |
| What may be done? | Create one record, or edit one existing record only with explicit targeted authority |
| What answer is expected? | Actual record link and full readback, or partial and uncertain effects |
| Who receives the answer? | Named caller; normally the suspended checkpoint, which then posts the parent comment |

## Reply · Senior Developer fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Created, reused, skipped, blocked or failed, in one sentence |
| What is ready? | The saved record with evidence links; a prepared Task is never shown as saved |
| What is unresolved? | Missing information, readback differences, partial or uncertain effects |
| Who acts next? | Named owner and next action; a recommendation is kept apart from an action taken |

The readable part stays above the agent block and must describe the same scope and outcome as the fields; a conflict blocks acceptance.

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `delivery-dev-subtasks-update.input.v1` / `delivery-dev-subtasks-update.output.v1`.

### Request envelope (Request)

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID or null, operation/run/step, actual source issue; a retry keeps the identity |
| Caller and target | Initiator kind and reference, target Skill, exact Skill and contract revisions, receiver, verified dispatch binding |
| Preset | The caller's preset reference and revision |
| Scope and bounds | Allowed effects, expected OUT, positive finite budget, attempt cap and used count, fallback owner; no implied authority |
| Return | Reply required, immediate destination, callback correlation, allowed continuation per outcome |
| Urgency | 1–10 or unknown with source; urgency never grants permission |

An unresolved required value returns `blocked` naming it.

### Skill fields

| Field | Requirement |
| --- | --- |
| `record` | Required exact identity, or authorized creation discriminator and dedupe key |
| `content` | Required accepted plan bytes and digest: In scope, Out of scope, Parent acceptance criteria covered, targets |
| `metadata` | Declared type, title `Dev: <name>`, owner/assignee, parent relation (native sub-issue) and initial state |
| `authority` | `create` or `targeted_edit`; an ordinary rerun never edits an existing record |
| `publisher_binding` | Publisher route (Senior Developer composes the Dev Task) and guard evidence: identity, ownership, eligible state |
| `prior_effects` | Existing matching record and saved receipts, or verified absence |

Duplicates are never created; a record owned by someone else is never taken over, and its state is never reset to get past a guard. Uncertain writes are settled through complete reads before a retry.

### Caller presets

| Preset (owner) | Fixed values | Per call |
| --- | --- | --- |
| `breakdown-record-v1`, selected | Initiator Assistant, target, same owner, upstream request | Accepted content and digest, record identity or discriminator, metadata, Publisher route |
| `breakdown-record-v1` for an explicit work-record operation | Initiator Assistant, target | One record, accepted content, authority, immediate return |

Inside Story delivery this helper serves only explicit work-record operations. An unknown required binding returns `blocked`.

### Callback (Callback)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted (`created`, `reused`, `skipped`) | Record link, readback, correlation, remaining gaps | Caller checks the OUT and follows only its declared continuation |
| Partial / blocked | Missing or stale fields, readback differences, receipts, pending owner, wake condition | Keep the checkpoint; continue only independent authorized work |
| Failed / unexpected | Observed error, known and uncertain effects, safe checkpoint, next owner | Reconcile actual state before any separately permitted retry; no automatic escalation |

A duplicate reply reuses the saved disposition and repeats no write.

### Output fields

| Field | Content |
| --- | --- |
| `outcome` | `created`, `reused`, `skipped`, `partial`, `blocked` or `failed` |
| `record_link` | Actual record URL and identity |
| `readback` | Saved body, every target and declared metadata compared with the accepted content; a gap means an incomplete handoff |
| `uncertain_effects` | Known and uncertain effects with the reconciliation evidence |

</details>
