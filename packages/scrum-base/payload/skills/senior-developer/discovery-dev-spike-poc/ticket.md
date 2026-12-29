# Human-selected Spike PoC · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: Senior Developer

The card a caller fills to have one human-selected experiment run for a Spike. Attach the Spike and the exact experiment the human approved, and send card and inputs to Senior Developer. An incomplete card comes back unexecuted with the reason. This reusable schema is not a runtime instance. **Definition only:** dispatch and capability bindings must be verified before a real run.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | Which Spike question the experiment answers |
| Which work does it concern? | The Spike and its revision, the approved experiment and the human decision behind it |
| What may be done? | Only the permitted actions within the approved scope, environment and budget |
| What answer is expected? | Outcome, raw evidence, checked conditions and limitations |
| Who receives the answer? | The immediate caller and where the result goes for human review |

## Reply · Senior Developer fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | The outcome, or the branch, block, cancellation or exhaustion, in one sentence |
| What is ready? | Evidence with links; an unrun or partial experiment is never shown as done |
| What is unresolved? | Limitations, partial effects, remaining questions |
| Who acts next? | The caller and the human reviewer; a recommendation is kept apart from an action taken |

The readable part stays above the agent block and must describe the same scope and outcome as the fields; a conflict blocks acceptance.

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `discovery-dev-spike-poc.input.v1` / `discovery-dev-spike-poc.output.v1`.

### Request envelope (Request)

| Group | Caller supplies |
| --- | --- |
| Identity | Nonempty `requestId`, `operationId`, `runId`, `parentStepId` or explicit root; a retry keeps the identity |
| Caller and target | Initiator kind `Flow\|Assistant` and reference, original caller, immediate caller and callback, receiver, target Skill, exact input, schema, Skill and role revisions, selected case and profile |
| Authority | Exact permitted actions, source and destination scopes, approval references; urgency never widens them |
| Limits | Positive finite time, read, attempt, turn or operation budgets, retry limit and cancellation route; a missing value blocks dispatch |
| Recovery | Stable correlation, current checkpoint, reconciled earlier or uncertain outcomes; a replay returns the saved matching result |

### Skill fields

| Field | Requirement |
| --- | --- |
| `spike` | Reference and current research/input revision |
| `experiment` | Exact payload and `experimentDigest`: hypothesis, approach, scope, environment and data, nonempty permitted actions, observations and stopping rule |
| `humanDecision` | Attributable decision reference authorizing exactly that digest; kind `test`, `not-required`, `clarify`, `defer` or `stop` |
| `qaObservations` | Source-linked checks the experiment must observe |
| `budget` | Positive finite `budgetMs` and other approved bounds |
| `capabilities` | Actually checked capabilities and permissions for every action |

A changed experiment needs a new matching decision. There is no automatic fallback.

### Caller presets

| Preset (owner) | Fixed values | Per call |
| --- | --- | --- |
| Investigation preset (Spike Coordinator running) | Initiator, target, receiver | Spike and revision, decision, payload and digest, QA observations, bounds; return for human review |
| Explicit bounded request (calling Assistant, including) | Initiator is that Assistant; target | Same fields with the exact human authorization; `provenance` for a manual request routed by the Gardener |

These are defined cases, not observed dispatches; an unknown required binding returns `blocked`.

### Callback (Callback)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted (`success`, `failure`, `inconclusive`, or a human branch) | Full OUT matched by `pocGate`, correlation, remaining gaps | Caller records it for human review; nothing starts automatically |
| Blocked / waiting | Missing or stale decision, changed experiment, missing capability, pending owner, wake condition | Supply the named input or a new decision; no experiment effects |
| Cancelled / exhausted / failed | Partial evidence, effects that happened, safe checkpoint, next owner | Reconcile before any separately authorized retry |

A missing response is incomplete, never an empty success. A duplicate reply reuses the saved disposition.

### Output fields

| Field | Content |
| --- | --- |
| `outcome` | `success\|failure\|inconclusive\|blocked\|cancelled\|exhausted`, or the returned human branch |
| `spike`, `inputRevision`, `experimentDigest`, `runId` | Same values as the request |
| `evidence` | Raw evidence links, actual conditions and observations |
| `runtime` | Requested versus observed runtime and limits |
| `limitations`, `partial_effects`, `questions` | What the result cannot show, effects that happened, open questions |
| `checkpoint`, `callback_receipt` | Saved continuation and delivery receipt |

No tracker write or delivery authority comes with any outcome.

</details>
