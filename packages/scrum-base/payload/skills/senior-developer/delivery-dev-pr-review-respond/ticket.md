# PR Return response · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: Senior Developer

The card filled to have one returned PR corrected and handed back to its reviewer. Send the filled card with the PR Return to Senior Developer. An incomplete card comes back unexecuted with the reason. **Definition only:** the executor and dispatch bindings must be verified before a real run.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | Which PR was returned and which correction is requested |
| Which work does it concern? | Owning issue, PR, reviewed SHA, review URL, inline threads and Test Plan gaps, as descriptive links |
| What may be done? | Correct code and tests and commit locally; push to the PR branch, republish evidence and reply to findings only as publication requests to Publisher |
| What answer is expected? | Updated head SHA, a disposition per finding and evidence links |
| Who receives the answer? | The identified reviewer chat under the original request ID |

## Reply · Senior Developer fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Result, skip, block or failure in one sentence |
| What is ready? | The corrected head with verification and thread replies, with links; nothing unpublished is shown as published |
| What is unresolved? | Findings needing a decision, missing information, partial effects |
| Who acts next? | Normally the reviewer re-reviews at the new head; otherwise the named owner |

The readable part stays above the agent block and must describe the same scope and outcome as the fields; a conflict blocks acceptance until reconciled.

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `delivery-dev-pr-review-respond.input.v1` / `delivery-dev-pr-review-respond.output.v1`.

### Request envelope (Request)

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID (the PR Return request) or null, operation/run/step, actual source issue; a retry keeps the identity |
| Caller and target | Initiator kind `Flow` or `Assistant` and reference, target Skill, exact Skill and contract revisions, receiver, verified dispatch binding |
| Preset | The caller's preset reference and revision |
| Scope and bounds | Allowed inputs and effects, expected OUT, positive finite budget, attempt cap and used count, fallback owner |
| Return | Reply required, immediate destination, callback correlation, allowed continuation per outcome; `provenance` for a manual request |
| Urgency | 1–10 or unknown with source; urgency grants no permission |

### Skill fields

| Field | Requirement |
| --- | --- |
| `pr` | PR URL, reviewed SHA and review URL |
| `source` | Owning issue and the originating Delivery context and checkpoint |
| `findings[]` | Inline threads and Test Plan gaps with IDs and the requested correction |
| `return` | Reviewer chat, original request ID and callback correlation |
| `publication` | Verified Publisher binding for the corrected package |

Reconcile an existing request before starting; a redelivery reuses the saved callback and receipt. No merge and no QA-state transition.

### Caller presets

| Preset (owner) | Fixed values | Per call |
| --- | --- | --- |
| `delivery-pr-return-v1` (Senior Developer) at the [Story delivery](../delivery-dev-story-ship/SKILL.md) checkpoint | Initiator Assistant Senior Developer, target the PR Return response Skill, upstream the PR Return request of Peer Review | PR, reviewed SHA, findings, originating Delivery context and reviewer return chat from `pr_return` |
| `delivery-pr-return-v1`, direct | Initiator Assistant, target | The same fields for a directly requested correction |

A manual request is not a separate caller: it reaches Senior Developer through the Gardener and is recorded as `provenance`. Technical Reviewer sends the PR Return to the Story delivery checkpoint and never calls this Skill itself. Unknown required bindings return blocked.

### Callback (Callback)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted | New head with verification, dispositions, receipts, correlation to the original request | Reviewer resumes review at the corrected head |
| Partial / blocked | Findings still open or needing a decision, missing binding, pending owner, wake condition | Keep the checkpoint; continue only independent authorized work |
| Failed / unexpected | Observed error, known and uncertain effects (commits, pushes, posts), safe checkpoint, next owner | Reconcile actual state before any separately permitted retry |

### Output fields

| Field | Content |
| --- | --- |
| `outcome` | `accepted`, `partial`, `blocked` or `failed` |
| `head` | Updated head SHA and its verification result from [Pre-publication verification](../delivery-dev-pr-verify/SKILL.md) |
| `dispositions[]` | Per finding: `addressed`, `explained` or `needs_decision`, with evidence |
| `evidence` | Refreshed Test Plan and evidence links; Publisher receipts |
| `callback` | The filled callback card sent to the reviewer under the original request ID |

A duplicate reply reuses the saved disposition and repeats no effect.

</details>
