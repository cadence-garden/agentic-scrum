# discovery-po-spike-backlog-research · Communication Ticket

Owner: Backlog Researcher

The IN/OUT card for [Spike backlog research](SKILL.md), from
The caller
fills one instance per Spike question and sends it to
[Backlog Researcher](../../../agents/backlog-researcher/core.md). It follows
Request
and Callback.
The caller owns its preset; this card is a schema, not a result.

## Request · caller fills

In plain words: which Spike question, which backlog to look at, and who gets the answer.

| Field | Required | Contract |
| --- | --- | --- |
| `schemaVersion` | yes | `1`, with this card's revision pinned |
| `initiator` | yes | `{kind: Flow or Assistant, ref, revision}`; in the Investigation route the initiator is Spike Coordinator, and the Flow stays in `originalCaller` |
| `preset` | yes | The caller's filled preset and its revision; no open placeholder |
| `target` | yes | Skill, owner, revisions of Skill, owner and binding |
| `correlation` | yes | `operationId`, `requestId`, `upstreamRequestId` or null, `runId`, `stepId` |
| `originalCaller`, `immediateCaller`, `replyTo` | yes | Actor references and the return destination with its permitted action |
| `profile`, `taskCase` | yes | Selected profile; `source-spike` |
| `investigationContext` | no | `functional`, `infrastructure` or null, copied from the parent assignment, never guessed |
| `spikeId`, `inputRevision`, `topic`, `scopeFingerprint` | yes | Non-empty strings |
| `topicBrief` | yes | `{text, sources}` |
| `sourceScope` | yes | `{category: backlog, selectors, permittedAccounts, revisions, bounds}` |
| `authority` | yes | `{readOnly: true, source, permittedEffects, holds}` |
| `limits` | yes | Positive `maxReads`, `maxAttempts`, `timeoutMs`, `concurrency`, plus remaining turn or token budget |
| `shared`, `prior` | yes | Contributions; prior matching receipt or null (null is a valid first entry) |
| `requests` | no | Selected reviewer requests with author, exact text and fingerprint; empty if none |
| `acquisitionBinding` | yes | `verified-inputs`, or `mechanical-read` with Reader owner, Skill, site and policy revision |
| `compute` | yes | Requested model class and effort, the effective binding and budget |
| `callback` | yes | `{required: true, accepted, blocked, unexpected, deadline}` |

An incomplete card is returned unexecuted with the Request ID and the missing fields.

## Reply · Backlog Researcher fills

In plain words: what was found, what is still unknown, and who acts next.

| Field | Contract |
| --- | --- |
| `correlation`, `target`, `inputRevision` | Echo of the request |
| `outcome` | `completed`, `partial`, `blocked`, `unavailable`, `failed` or `cancelled` |
| `result` | The Spike receipt (see SKILL.md OUT) or null when no researcher result exists |
| `contributions` | New references with ID, topic, origin, verified source, time, uncertainty and affected branch |
| `requestOutcomes` | Per reviewer request: fingerprint, resolved, check time and a reference or searched scope |
| `runtime` | Requested and observed settings; observed is null when not seen |
| `recovery`, `nextAction` | Checkpoint, confirmed and uncertain effects, remaining budget, missing input, owner and action |

## Callback handling by the caller

| Reply | Caller does |
| --- | --- |
| Complete or verified reuse | Validates identity and coverage, persists through its own path, continues only the step already authorized |
| Partial, blocked, unavailable | Keeps the usable evidence, names the missing source or binding and its owner; access failure never becomes `no_match` |
| Failed, cancelled, no reply, stale | Keeps attempts and checkpoint, reconciles saved evidence before one authorized retry |

No reply closes the Spike, approves a proof of concept, promotes work or changes a board field.
