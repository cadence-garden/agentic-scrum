# discovery-po-meeting-prepare-backlog-research · Communication Ticket

Owner: Backlog Researcher

The IN/OUT card for [Prepare backlog questions](SKILL.md), from
The caller
fills one instance per meeting occurrence, attaches the ordered candidate issues
and sends it to [Backlog Researcher](../../../agents/backlog-researcher/core.md).
It follows Request
and Callback.

## Request · caller fills

Keep this readable summary above the structured fields; both must describe the same scope.

| Question | Caller answers |
| --- | --- |
| What is needed, and why? | The meeting occurrence and the decisions the agenda should support |
| Which issues? | The ordered candidates from the caller's strategy and the qualifying-item limit (default ten), as descriptive links |
| What may be done? | Read-only reads of those issues, their comments, refinement replies and earlier meeting answers, within named limits |
| What answer is expected? | Open questions with options, recommendation, evidence and priority; coverage and gaps |
| Who receives it? | Named caller and return location, normally Meeting Coordinator |

| Field | Required | Contract |
| --- | --- | --- |
| `schemaVersion` | yes | `1`, with this card's revision pinned |
| `initiator`, `preset` | yes | `{kind: Flow or Assistant, ref, revision}`; caller preset and revision |
| `target` | yes | Skill, owner, Skill, owner, schema and binding revisions |
| `correlation` | yes | `operationId`, `requestId`, `upstreamRequestId` or null, `runId`, `stepId` |
| `originalCaller`, `immediateCaller`, `replyTo` | yes | Actor references and the return route with continuations |
| `taskCase`, `profile` | yes | `source-discovery-meeting`; selected profile and revision |
| `identity`, `topic` | yes | Meeting ID, output reference, input revisions, brief, scope fingerprint, normalized question context |
| `candidateIssues` | yes | Ordered issue references with the qualifying-item limit; assessed only in this order, never extended or replaced |
| `sourceScope` | yes | Category `backlog`, selectors, revisions, strategy name, priority scale, candidate and read budgets |
| `authority` | yes | `{readOnly: true, source, permittedEffects, holds}` |
| `limits`, `compute` | yes | Positive finite reads, attempts, wait, time and tokens; model class, effort and binding |
| `shared`, `prior` | yes | Contributions; prior matching result or null |
| `acquisitionBinding` | yes | Verified unchanged inputs, or Source Reader owner, Skill, site, policy and selectors |
| `requests`, `urgency`, `loop` | no | Reviewer requests; urgency or unknown; loop cap and fallback. None of them grants authority |

An incomplete card is returned unexecuted with the Request ID and the missing fields.

## Reply · Backlog Researcher fills

| Question | Receiver answers |
| --- | --- |
| What happened? | found, no match (every candidate read), unavailable or blocked, in one sentence |
| What is ready? | The open questions with descriptive links; recommendations are advice |
| What remains unresolved? | Unread candidates, unreadable sources, spent budgets |
| Who does what next? | Named owner and next action |

| Field | Contract |
| --- | --- |
| `correlation`, `target`, `inputRevision` | Echo of the request |
| `outcome` | `completed`, `partial`, `blocked`, `unavailable`, `failed` or `cancelled` |
| `result` | The envelope and per-question fields from SKILL.md OUT, or null |
| `contributions`, `requestOutcomes` | New references; per-request results with check time and reference or searched scope |
| `runtime`, `recovery` | Requested and observed settings; checkpoint, effects, remaining limits, next owner |

## Callback handling by the caller

| Reply | Caller does |
| --- | --- |
| Complete or valid reuse | Validates identity and coverage, writes the brief through its own Publisher, continues only the authorized step |
| Partial, blocked, unavailable | Keeps usable questions, names unread candidates and the missing input; missing access is never `no_match` |
| Failed, cancelled, no reply | Keeps attempt evidence, reconciles before one authorized retry; only the caller records a missing response |

No reply answers a question, changes a board field or starts the next stage.
