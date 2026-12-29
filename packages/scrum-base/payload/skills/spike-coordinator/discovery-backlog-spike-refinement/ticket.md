# Refine Spikes · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: Spike Coordinator

The card a caller fills to have Spikes investigated up to a Product Owner decision. Attach each Spike with its source evidence and any existing research record and send it to Spike Coordinator. An incomplete card comes back unexecuted with the reason. **Definition only:** source and runtime adoption and the exact caller bindings are not yet verified.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | Which Spikes to investigate and the decision each must unlock |
| Which work does it concern? | The Spikes, their source Notes or passages, existing research and evidence, as descriptive links |
| What may be done? | Research scope, which records may be written and where, any human-selected experiment, limits in plain words |
| What answer is expected? | A linked research record, attributed findings, open questions with owners, and the Product Owner decision or what is pending |
| Who receives the answer? | Named caller and return location |

## Reply · Spike Coordinator fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Result, skipped Spikes, block or failure in one sentence |
| What is ready? | Research record, contributions, readiness review and Resolution, with links; a draft is never shown as accepted |
| What is unresolved? | Missing contributions, open or conflicting questions, partial effects, unbound branches |
| Who acts next? | Named owner and next action; a recommendation is kept apart from an action taken |

The readable part stays above the agent block and must describe the same scope and outcome as the fields; a conflict blocks acceptance.

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `discovery-backlog-spike-refinement.input.v1` / `discovery-backlog-spike-refinement.output.v1`. Extends, does not replace, the inherited protocols; pin the applied revisions.

### Request envelope (Request contract; loop rules when a loop is declared)

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request and upstream request IDs, original source issue, run/step, actual caller and recipient; a retry keeps the identity |
| Invocation | One initiator kind `Flow` or `Assistant` and its reference; target Skill with Skill and contract revisions; receiver; caller preset and revision; verified dispatch binding |
| Sources | Applicable standards in inheritance order with exact revisions; referenced protocols; source records and expected revisions |
| Scope | Objective, expected OUT and acceptance, permitted effects and destinations, authority evidence, restrictions |
| Bounds | Positive finite time, turn, token or operation budget, attempt cap and used count, missing-branch action, fallback owner; an unknown required limit blocks dispatch |
| Return | Reply required, immediate destination, callback schema, original return chain, wake event, allowed continuation per outcome |
| Urgency | 1–10 or unknown with source; urgency grants no permission |
| Precedents | Applicable real cases with candidate or applied state and evidence |

### Skill fields (typed)

| Field | Requirement |
| --- | --- |
| `spike` | `reference`, `inputRevision`, `decisionToUnlock` non-empty; `knownFacts`, `affectedDomains` as sourced records; `sourcePassages` with reference, revision, locator and excerpt. Must match the current Spike and question revision |
| `research` | `record` null or {kind `document` / `spike-comments` / `task-comments`, reference, revision, spikeId, readComplete}; `contributions`, `consumedContributionIds`; `checkpoint` null or immutable reference. An unreadable current record blocks its replacement |
| `routes` | `profile`; `context` functional or infrastructure; `functionalUI`, `designRelevant`; `domainOwners` and `disciplineBindings` with owner, case, revision and return, unresolved entries explicit; `selectedSourceBranches` from backlog, documentation, history, communications (empty allowed) |
| `authority` | Research scope, permitted record destinations and effects, source authority, finite bound references; `pocDecision` null or a verified human decision for this Spike revision naming experiment digest, scope, environment, data, actions, QA observations and budget. Research approval never stands in for it |

A source helper's `taskCase=source-spike` stays distinct from `routes.context`. Input integrity is the only check: each Spike exists, is readable and open, is not held by another run, and the batch has at most five Spikes.

### Contribution extension

| Record | Content |
| --- | --- |
| Contribution IN | Request, parent request and run IDs; Spike reference and input revision; question ID; initiator; receiver Designer, QA, Senior Developer, Product Owner or the accountable domain owner; role, case and revision; context; source bounds; predecessor IDs and digests; finite limits; return |
| Contribution OUT | Matching identities; actual contributor and originating session; checked scope and locators; findings with facts kept apart from inference; options, recommendation and uncertainty; consumed predecessors; outcome `included`, `not-applicable`, `no-match`, `unavailable`, `blocked`, `partial`, `cancelled` or `exhausted`; open questions and next owner. `not-applicable` and `no-match` need checked evidence |
| Product decision | Product Owner records the accepted Resolution and exact approved actions (an empty list is valid), or pending, clarify, defer or stop with the question owner. The Resolution, its "Accepted by" line and the readable reply name people by their looked-up tracker handle only (`@handle`), never with a role label such as `(Product Owner)`, `, Product Owner` or `lead Product Owner @handle`; a role may stay only in internal routing fields |
| Conditional PoC | Ticket for the PoC Skill run by Senior Developer, only with exact human selection and digest |
| Conditional research Task | Ticket for the create Skill run by Backlog Curator, `request_kind: research-task`; written through Publisher; an unsupported write returns the prepared payload, never an invented URL |

### Caller presets

| Preset (owner) | Fixed values | Per call |
| --- | --- | --- |
| Flow preset of Refine Spikes, filled by the resolved profile variant | Initiator Flow (the variant), target the Spike refinement Skill, receiver Spike Coordinator, profile of the variant | Selected Spike and revisions, selection and claim evidence, original context, permitted effects, finite pass and attempt bounds, callback, checkpoint |
| *Refine Spikes* direct request | Initiator and receiver, target | Source issue and original session or domain, revisions, profile, scope, authority, bounds, immediate return; no queue claim |
| Product Owner request | Reaches Spike Coordinator through Refine Spikes or the direct-request preset | As above; upstream correlation to the original request kept |

Profile variants are alternative bindings of one Flow, not extra callers. A manual request is provenance, not a third initiator kind.

### Callback (Callback)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted | Complete OUT, evidence and read-back, request and revision match | Caller checks the OUT and runs only its predeclared continuation |
| Partial / blocked | Missing or stale input, unmet gate, finished work, pending owner, wake condition | Keep the checkpoint; continue only independent authorized work |
| Failed / cancelled | Observed error or stop, known and uncertain effects, safe continuation | Reconcile actual state before any permitted retry; no automatic escalation |

### Output fields

| Field | Content |
| --- | --- |
| `outcome` | `accepted`, `partial`, `blocked`, `failed`, `cancelled` or `invalid_input:<reason>`, with correlation and exact revisions, remaining budget and next owner |
| `findings` | One linked research record, attributed Role (Area) contributions, source revisions, applicability decisions, missing responses, gaps |
| `questions` | {id, question, sourceReferences, respondent, originatingReturn, state `answered` / `pending` / `conflicting` / `deferred`}; an unknown respondent is null with a gap |
| `decision` | Product Owner synthesis reference, human decision or pending reason, `pocResult` null or {spikeId, inputRevision, experimentDigest, outcome success / failure / inconclusive, evidence, limitations} |
| `handoff` | `resolutionReference` null or the accepted Resolution permalink; `actions` (empty allowed); `checkpoint`, `nextOwner`, `wakeCondition` (in text others read, a person by tracker handle, no role label). Answer Questions and Promote Spikes are separate invocations; no result starts them |

Fields unavailable in a partial or blocked outcome stay null with a named gap. Receipt, acknowledgement, acceptance and executed continuation are distinct; a duplicate reply reuses the saved disposition and a missing reply never satisfies a required join.

</details>
