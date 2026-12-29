# Pre-publication verification · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: Senior Developer

The card Senior Developer fills, while running a delivery Skill, to have one exact local revision verified against its full Test Plan before publication. An incomplete card comes back unexecuted with the reason. **Definition only:** the executor and dispatch bindings must be verified before a real run.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | Which local change must be verified before publication |
| Which work does it concern? | Test Plan, working-tree fingerprint, checkout and environment, as descriptive links |
| What may be done? | Run the app and checks, capture evidence, manage owned runtime resources; no commit, publication or status change |
| What answer is expected? | Per-step results, evidence, judgments and cleanup state for that exact revision |
| Who receives the answer? | Named caller; normally the suspended Story delivery or PR Return response checkpoint |

## Reply · Senior Developer fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Passed, failed, partial or blocked, in one sentence |
| What is ready? | Step results and evidence for the named revision; partial coverage is never shown as complete |
| What is unresolved? | Product failures, external limitations, incomplete cleanup |
| Who acts next? | Named owner and next action: repair, publication gate or the blocking owner |

The readable part stays above the agent block and must describe the same scope and outcome as the fields; a conflict blocks acceptance until reconciled.

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `delivery-dev-pr-verify.input.v1` / `delivery-dev-pr-verify.output.v1`.

### Request envelope (Request)

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID or null, operation/run/step, actual source issue; a retry keeps the identity |
| Caller and target | Initiator kind `Flow` or `Assistant` (only Assistant cases are defined) and reference, target Skill, exact Skill and contract revisions, receiver, verified dispatch binding |
| Preset | The caller's preset reference and revision |
| Scope and bounds | Allowed inputs and effects, expected OUT, positive finite budget, attempt cap and used count, fallback owner |
| Return | Reply required, immediate destination, callback correlation, allowed continuation per outcome; `provenance` for a manual request |
| Urgency | 1–10 or unknown with source; urgency grants no permission |

### Skill fields

| Field | Requirement |
| --- | --- |
| `test_plan` | Full Test Plan mapped to criteria, QA scenarios and sources |
| `revision` | Working-tree fingerprint and checkout; prior lint/fix and format results |
| `environment` | Base, API or environment, verification and capture profile |
| `judge` | Evidence Judge on card; criteria word for word and raw evidence only, no diff, plan or rationale |

A product failure returns a repair handoff; an external limitation is recorded under its item and never stands in for a product failure.

### Caller presets

| Preset (owner) | Fixed values | Per call |
| --- | --- | --- |
| `delivery-verify-v1` while running [Story delivery](../delivery-dev-story-ship/SKILL.md) | Initiator Assistant, target, same owner, upstream | Test Plan, fingerprint, checkout and profile |
| `delivery-verify-v1` while running [PR Return response](../delivery-dev-pr-review-respond/SKILL.md) | Same initiator and target, upstream | Refreshed Test Plan for the corrected revision |

A manual request is not a separate caller: it reaches Senior Developer through the Gardener and is recorded as `provenance`. No Flow calls this helper. Unknown required bindings return blocked.

### Callback (Callback)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted (`passed`, or `partial` with external limits only) | Complete OUT, correlation, remaining gaps | Caller applies its publication gate |
| Failed / blocked | Product failure with the repair handoff, or the missing precondition, pending owner, wake condition | Caller repairs and requests a full rerun, or supplies the missing input |
| Unexpected | Observed error, known and uncertain effects including cleanup, safe checkpoint, next owner | Reconcile runtime state before any separately permitted retry |

### Output fields

| Field | Content |
| --- | --- |
| `outcome` | `passed`, `failed`, `partial` or `blocked` for the exact revision |
| `steps[]` | Per Test Plan item: expected and actual, evidence, notes; limitations under unchecked items |
| `evidence` | Screenshot paths and command results |
| `judgments` | Per criterion `proven`, `not proven` or `contradicted`, as received |
| `cleanup` | State of owned-resource cleanup |

A duplicate reply reuses the saved disposition and repeats no effect.

</details>
