# Engineering plan · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: Senior Developer

The card a caller fills to get an engineering plan for admitted scope. Attach the scope and send card + inputs to Senior Developer. An incomplete card comes back unexecuted with the reason. **Definition only:** executor and dispatch bindings must be verified before a real run.

Participants: Senior Developer, either running [Technical Breakdown](../delivery-technical-breakdown/SKILL.md) or directly; a manual request reaches it through the Gardener and is kept as `provenance`. No Flow calls this helper.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | Which admitted scope needs a plan, and the reason |
| Which work does it concern? | Requirements, acceptance criteria (IDs or wording), refinement evidence and confirmed repository/base targets |
| What may be done? | Planning only: no record writes, implementation or role activation |
| What answer is expected? | Ordered plan with risks and dependencies, proposed tasks with scope and criteria coverage, uncovered parts |
| Who receives the answer? | Named caller; normally the suspended checkpoint |

## Reply · Senior Developer fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Result, skipped work, block or failure in one sentence |
| What is ready? | Concrete outputs with descriptive evidence links; a plan is never shown as persisted |
| What is unresolved? | Missing information, withheld or blocked items |
| Who acts next? | Named owner and next action; a recommendation is kept apart from an action taken |

The readable part stays above the agent block and must describe the same scope and outcome as the fields; a conflict blocks acceptance.

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `delivery-dev-breakdown-plan.input.v1` / `delivery-dev-breakdown-plan.output.v1`.

### Request envelope (Request)

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID or null, operation/run/step, actual source issue; a retry keeps the identity |
| Caller and target | Initiator kind and reference, target Skill, exact Skill and contract revisions, receiver, verified dispatch binding |
| Preset | The caller's preset reference and revision |
| Scope and bounds | Allowed inputs and effects, expected OUT, positive finite budget, attempt cap and used count, fallback owner |
| Return | Reply required, immediate destination, callback correlation, allowed continuation per outcome |
| Urgency | 1–10 or unknown with source; urgency never grants permission |

An unresolved required value returns `blocked` naming it.

### Skill fields

| Field | Requirement |
| --- | --- |
| `scope` | Required admitted requirements and acceptance criteria (IDs or quoted wording) with exact source revisions |
| `evidence` | Dev/QA refinement, material comments, any approximate plan (guidance only) |
| `targets` | Required confirmed repository, base and profile targets |
| `return_mode` | `return`, or `for_persistence` (the caller then sends the exact content to the persistence Skill) |

The helper never selects work, infers lifecycle policy or writes records.

### Caller presets

| Preset (owner) | Fixed values | Per call |
| --- | --- | --- |
| `breakdown-plan-v1` (Senior Developer), selected by Technical Breakdown | Initiator Assistant, target the breakdown plan Skill, same owner, upstream Technical Breakdown request | Admitted items, criteria, evidence and targets from the Technical Breakdown ticket |
| Senior Developer direct | Initiator Assistant, target | Admitted scope, evidence, targets, immediate return |

Flow reaches this helper only. An unknown required binding returns `blocked`.

### Callback (Callback)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted | Complete OUT, correlation, remaining gaps | Caller checks the OUT and follows only its declared continuation |
| Partial / blocked | Missing or stale fields, pending owner, wake condition | Keep the checkpoint; continue only independent authorized work |
| Failed / unexpected | Observed error, safe checkpoint, next owner | Recompute only under a separately permitted retry |

A duplicate reply reuses the saved disposition.

### Output fields

| Field | Content |
| --- | --- |
| `outcome` | `accepted`, `partial` or `blocked`, with correlation and revisions |
| `plan` | Ordered steps, purpose, dependencies, risks and acceptance checks per target |
| `tasks[]` | Proposed Dev Task: title, In scope, Out of scope, Parent acceptance criteria covered (ID or wording; partial ownership names the observable result) |
| `shared_criteria` | Per shared criterion: each task's contribution and where the combined result is verified |
| `uncovered` | Parts no task covers, with the decision owner |

</details>
