# Bug investigation · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: Senior Developer

The card a caller fills to have exactly one Bug investigated read-only and receive a source-linked findings comment. Send the filled card with the Bug (and any referenced issues or PRs) to Senior Developer. An incomplete card comes back unexecuted with the reason. **Definition only:** the executor and dispatch bindings must be verified before a real run.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | Which Bug needs investigating and what the fix owner has to decide |
| Which work does it concern? | The one Bug (link), its report, referenced issues or PRs and the repositories to read |
| What may be done? | Read-only investigation and one comment on the Bug; no code, git, status or body change |
| What answer is expected? | Comment link, cause or labelled hypothesis, fix proposal and observable consequences |
| Who receives the answer? | Named caller (QA filing run or Senior Developer request) and where the result returns |

## Reply · Senior Developer fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Result, skip, block or failure in one sentence |
| What is ready? | The posted comment with evidence links; a draft is never shown as posted |
| What is unresolved? | Missing access or references, stop reason, partial effects |
| Who acts next? | Named owner and next action; a recommendation is kept apart from an action taken |

The readable part stays above the agent block and must describe the same scope and outcome as the fields; a conflict blocks acceptance.

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `delivery-dev-bug-investigate.input.v1` / `delivery-dev-bug-investigate.output.v1`.

### Request envelope (Request)

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID or null, operation/run/step, actual source issue; a retry keeps the identity |
| Caller and target | Initiator kind `Flow` or `Assistant` and reference, target Skill, exact Skill and contract revisions, receiver, verified dispatch binding |
| Provenance | For a manual request: the owner's request routed through the Gardener to the initiating Assistant |
| Preset | The caller's preset reference and revision |
| Scope and bounds | Allowed inputs and effects, expected OUT, finite budget, attempt cap and used count, fallback owner; no implied authority |
| Return | Reply required, immediate destination, callback correlation, allowed continuation per outcome |
| Urgency | 1–10 or unknown with source; urgency grants no permission |

### Skill fields

| Field | Requirement |
| --- | --- |
| `bug_ref` | Required: one repository-qualified Bug with its current revision, chosen by the caller |
| `trigger` | Required: `delivery` (selected Delivery work includes this Bug), `named-bug` (confirmed named investigation) or `assistant_request` |
| `request_comment_id` | Only for `assistant_request`: node id of the request comment; drives the done-marker |
| `referenced_issues` | Optional issues or PRs to load; their base branches are read from the items |
| `original_report_ref` | Link to the original report when available |
| `repository_bindings` | Required: default and release implementation repositories and checkouts, `bug_investigation.source_roots` |
| `comment_binding` | Required: comment authority on the Bug; Senior Developer composes the comment and hands it to Publisher |
| `bounds` | Required: time or read limit, attempt cap, fallback owner |
| `return_destination`, `provenance` | Required: immediate caller, correlation and allowed continuation; initiator and, for a manual call, the routed owner request |

**Input integrity (the only validation).** Exactly one Bug; it exists, is readable and is a Bug with a report; no other run holds it; the request comment exists for `assistant_request`. An invalid card returns untouched as `invalid_input:<reason>`. Assignee, queue and priority filters belong to the caller and are not fields here.

### Caller presets

| Preset (owner) | Fixed values | Per call |
| --- | --- | --- |
| `bug-investigate-direct-v1` (Senior Developer, published in the Request contract) | Initiator Assistant Senior Developer, target the Bug investigation Skill, same owner, `trigger: named-bug` | Named Bug, referenced items, bindings, bounds, provenance, immediate return |
| `bug-dev-investigation-v1` (QA, not yet published) | Initiator Assistant running | Filed Bug, referenced items, bindings; return to QA |
| Pending `operations-assistant-request-process` | No Skill issue yet; would fix `trigger: assistant_request` | Bug, `request_comment_id`, optional `referenced_issues` |

These are defined cases, not observed dispatches; unknown required bindings return blocked.

### Callback (Callback)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted (`investigated`) | Full OUT, comment read-back, correlation, remaining gaps | Caller checks the OUT and follows only its declared continuation |
| Partial / blocked | Stop reason, drafted comment if unpublished, missing fields or bindings, pending owner, wake condition | Keep the checkpoint; only independent authorized work continues |
| Failed / uncertain | Observed error, effects that happened, safe checkpoint, next owner | Reconcile the thread before any separately permitted retry |

### Output fields

| Field | Content |
| --- | --- |
| `outcome` | `investigated`, `partial`, `blocked` or `invalid_input:<reason>`, with correlation and revisions |
| `comment_ref` | Posted and read-back comment, or null with the drafted text as outstanding |
| `root_cause` | Explained mismatch with file:line evidence, or a labelled hypothesis |
| `evidence[]` | Area, file:line, finding; prior-fix gap when relevant |
| `recommended_fix[]` | Minimal change list (files and constants); not implemented |
| `observable_consequences[]` | User-visible behaviour (not cause) for QA's report, or empty when checked |
| `context_used`, `gaps` | Map documents and references used; missing or unreachable references |
| `stop_reason` | `cause_shown`, `access_exhausted`, `reference_missing` or `bound_reached` |

Receipt, acceptance and executed continuation are separate. A duplicate reply reuses the saved disposition and repeats no effect.

</details>
