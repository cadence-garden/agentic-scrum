# Implement scoped change · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: Senior Developer

The card Senior Developer fills, while running a delivery Skill, to have one change, repair or set of review corrections made locally. An incomplete card comes back unexecuted with the reason. **Definition only:** the executor and dispatch bindings must be verified before a real run.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | Which change to implement or repair |
| Which work does it concern? | Issue(s), plan, Test Plan, latest comments and the checkout and branch, as descriptive links |
| What may be done? | Local code, test and documentation changes only; no commit, push, PR or status change |
| What answer is expected? | Local change fingerprint per target with coverage and check results |
| Who receives the answer? | Named caller; normally the suspended Story delivery or PR Return response checkpoint |

## Reply · Senior Developer fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Result, skip, block or failure in one sentence |
| What is ready? | The local change with its fingerprint and check results; nothing is shown as committed |
| What is unresolved? | Missing information, unaddressed requirements, partial effects |
| Who acts next? | Named owner and next action, normally the caller's verification step |

The readable part stays above the agent block and must describe the same scope and outcome as the fields; a conflict blocks acceptance until reconciled.

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `delivery-dev-story-implement.input.v1` / `delivery-dev-story-implement.output.v1`.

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
| `context` | `development-ship`, `verification-repair` or `review-response` |
| `items` | Admitted issue(s), admission evidence, source and comment versions |
| `plan` | Internal plan and full Test Plan; for a repair the recorded failed step and its evidence; for review the findings |
| `checkout` | Repository, base, branch and working tree; mirrored-tree requirements |
| `rules` | Revision of the shared PR rules |

The caller's admission transition is not repeated, and no fresh-run skip applies to work the caller started.

### Caller presets

| Preset (owner) | Fixed values | Per call |
| --- | --- | --- |
| `delivery-implement-v1` while running [Story delivery](../delivery-dev-story-ship/SKILL.md) | Initiator Assistant, target, same owner, upstream | Items, plan, Test Plan, checkout and context |
| `delivery-implement-v1` while running [PR Return response](../delivery-dev-pr-review-respond/SKILL.md) | Same initiator and target, context `review-response`, upstream | Findings to address, reviewed SHA and checkout |

A manual request is not a separate caller: it reaches Senior Developer through the Gardener and is recorded as `provenance`. No Flow calls this helper. Unknown required bindings return blocked.

### Callback (Callback)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted (`completed`) | Complete OUT, correlation, remaining gaps | Caller runs its verification step |
| Partial / blocked | Missing or stale fields, unmet requirements, pending owner, wake condition | Keep the checkpoint; continue only independent authorized work |
| Failed / unexpected | Observed error, known and uncertain effects on the tree, safe checkpoint, next owner | Reconcile the working tree before any separately permitted retry |

### Output fields

| Field | Content |
| --- | --- |
| `outcome` | `completed`, `partial`, `blocked` or `failed` |
| `changes[]` | Per target: source issues, repository, base, branch, local change fingerprint |
| `coverage` | Added or changed tests and documentation |
| `checks` | Lint/fix and format results, run in sequence |

A duplicate reply reuses the saved disposition and repeats no effect.

</details>
