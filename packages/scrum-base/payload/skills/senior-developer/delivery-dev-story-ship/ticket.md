# Story delivery · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: Senior Developer

The card a caller fills to have admitted delivery items taken to verified PRs marked Ready for review. Send the filled card with the items to Senior Developer. An incomplete card comes back unexecuted with the reason. **Definition only:** the executor and dispatch bindings must be verified before a real run.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | Which admitted delivery items must reach a review-ready PR |
| Which work does it concern? | Each item with its Dev and QA refinement, acceptance criteria and comments; repository, base and branch, as descriptive links |
| What may be done? | Local implementation, verification and commit; publication requests to Publisher for the push to the scoped branch, the draft PR (PR template as format rules, each screenshot at its `{{media:<id>}}` marker) and promotion to Ready for review |
| What answer is expected? | Per PR: URL, verified head SHA, Ready for review state, full Test Plan comment, evidence and source links; or the draft with outstanding items |
| Who receives the answer? | Named caller and return location; Verify Stories and Peer Review are later, separate steps |

## Reply · Senior Developer fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Result, skipped item, block or failure in one sentence |
| What is ready? | The Ready for review PRs with evidence links; a draft or a plan is never shown as done |
| What is unresolved? | Missing information, rejected or blocked items, partial effects |
| Who acts next? | Named owner and next action; a recommendation is kept apart from an action taken |

The readable part stays above the agent block and must describe the same scope and outcome as the fields; a conflict blocks acceptance until reconciled.

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `delivery-dev-story-ship.input.v1` / `delivery-dev-story-ship.output.v1`.

### Request envelope (Request)

Also inherits the loop contract when a loop is declared.

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID or null, operation/run/step, actual source issue; a retry keeps the identity |
| Caller and target | Initiator kind `Flow` or `Assistant` and reference, target Skill, exact Skill and contract revisions, receiver, verified dispatch binding |
| Preset | The caller's preset reference and revision |
| Scope and bounds | Allowed inputs and effects, expected OUT, positive finite budget, attempt cap and used count, fallback owner; no implied authority |
| Return | Reply required, immediate destination, callback correlation, allowed continuation per outcome; `provenance` for a manual request |
| Urgency | 1–10 or unknown with source; urgency grants no permission |

### Skill fields

| Field | Requirement |
| --- | --- |
| `items[]` | Admitted items in Order with exact revisions, admission evidence and dependency readiness |
| `requirements` | Acceptance criteria, Dev and QA refinement and all comments in order, per item |
| `targets` | Repository and base map and the scoped branch per item; an optional explicit release target |
| `publication` | Verified Publisher binding on (context `development-ship`) with request and callback correlation, PR template and allowed labels |
| `rules` | Revision of the shared PR rules, carried to Peer Review |
| `verification_profile` | Environment, browser and capture profile, required commands |
| `parallel` | Opt-in flag with limits; default sequential |
| `handoffs[]` | Per PR: originating developer, request ID, Delivery issue, repository, base, head SHA and checkpoint; a replay reconciles against the existing PR and receipt |

A changed head needs fresh verification. A partial publication keeps the PR in draft. Merge, parent closure and `Delivery / Done` are outside this ticket.

### Caller presets

| Preset (owner) | Fixed values | Per call |
| --- | --- | --- |
| Delivery ticket preset of Flow, one installed profile variant | Initiator Flow (the resolved variant), target, receiver, that variant's profile | Admitted `Delivery / Ready` items, claim evidence, targets, publication binding, finite bounds, callback and checkpoint |
| `senior-developer-delivery-direct-v1` | Initiator Assistant, same target and receiver | The item set formed from the received request (manual requests via the Gardener as `provenance`), targets, bindings, bounds, immediate return; no queue claim |

Profile variants are alternative bindings of one Flow family, not extra callers. A manual request creates no third initiator kind, public command or schedule. A PR Return (OUT `pr_return`) resumes the item's checkpoint, where Senior Developer runs [PR Return response](../delivery-dev-pr-review-respond/SKILL.md) through [its ticket](../delivery-dev-pr-review-respond/ticket.md). Unknown required bindings return blocked.

### Callback (Callback)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted | Complete OUT, checked evidence and read-back, correlation, remaining gaps | Caller checks the OUT and follows only its declared continuation |
| Partial / blocked | Missing or stale fields, unmet gates, finished items and receipts, pending owner, wake condition | Keep the checkpoint; continue only independent authorized work |
| Failed / unexpected | Observed error, known and uncertain effects, safe checkpoint, next owner | Reconcile actual state before any separately permitted retry; no automatic escalation |

Receipt, acknowledgement, acceptance and executed continuation are separate events.

### Output fields

| Field | Content |
| --- | --- |
| `outcome` | `accepted`, `partial`, `blocked` or `failed`, with correlation and revisions |
| `prs[]` | Per PR: URL, base, verified head SHA, state `ready_for_review` or `draft` with read-back, Publisher callback reference |
| `test_plan` | Full Test Plan comment link per PR; proven, partial and blocked items with evidence |
| `evidence` | Screenshots and command results mapped to executed steps |
| `links` | Source issue associations or the justified fallback, with read-back |
| `review_handoff` | Shared rules revision and evidence sent to Technical Reviewer for with preset `delivery-review-handoff-v1`; a later PR Return resumes this checkpoint |
| `outstanding` | Draft items, items returned as `invalid_input:<reason>`, blockers, next owner and resume condition |

A duplicate reply reuses the saved disposition and repeats no effect.

</details>
