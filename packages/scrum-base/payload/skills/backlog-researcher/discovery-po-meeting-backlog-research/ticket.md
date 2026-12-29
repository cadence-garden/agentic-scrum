# discovery-po-meeting-backlog-research · Communication Ticket

Owner: Backlog Researcher

The IN/OUT card for [Notes backlog research](SKILL.md), from
The caller
fills one instance per Notes topic and sends it to
[Backlog Researcher](../../../agents/backlog-researcher/core.md). It follows
Request
and Callback.
Presets belong to the caller: PO Researcher when coordinating, Backlog
Researcher on a self-call, Meeting Coordinator for the Summarize Transcripts Flow.

## Request · caller fills

In plain words: which meeting topic, which backlog, and who gets the answer.

| Field | Required | Contract |
| --- | --- | --- |
| `schemaVersion` | yes | `1`, with this card's revision pinned |
| `initiator`, `preset` | yes | `{kind: Flow or Assistant, ref, revision}`; caller preset and revision |
| `target` | yes | Skill, owner, Skill, owner, schema and binding revisions |
| `correlation` | yes | `operationId`, `requestId`, `upstreamRequestId` or null, `runId`, `stepId` |
| `originalCaller`, `immediateCaller`, `replyTo` | yes | Actor references and the return route with accepted, blocked and unexpected continuations |
| `taskCase`, `profile` | yes | `source-discovery-notes-process`; selected profile and revision |
| `identity`, `topic` | yes | Meeting ID, output reference, input revisions, Notes reference, transcript revisions, topic brief, scope fingerprint |
| `sourceScope` | yes | Category `backlog`, permitted accounts and selectors, revisions, read bounds |
| `authority` | yes | `{readOnly: true, source, permittedEffects, holds}` |
| `limits`, `compute` | yes | Positive finite reads, attempts, wait, time and tokens; model class, effort and binding |
| `shared`, `prior` | yes | Contributions; prior matching result or null |
| `acquisitionBinding` | yes | Verified unchanged inputs, or Source Reader owner, Skill, site, policy and selectors |
| `requests` | no | Selected reviewer requests; empty if none |
| `urgency`, `loop` | no | Urgency with its source or unknown; loop cap and fallback, or one pass. Neither grants authority |

An incomplete card is returned unexecuted with the Request ID and the missing fields.

## Reply · Backlog Researcher fills

In plain words: what the backlog already has for this topic, what is unclear, who acts next.

| Field | Contract |
| --- | --- |
| `correlation`, `target`, `inputRevision` | Echo of the request |
| `outcome` | `completed`, `partial`, `blocked`, `unavailable`, `failed` or `cancelled` |
| `result` | The envelope from SKILL.md OUT (Epics, children, open Spikes, overlap, status, priority with scale) or null |
| `contributions`, `requestOutcomes` | New references and per-request results with check time and reference or searched scope |
| `runtime` | Requested and observed settings; observed is null when not seen |
| `recovery` | Checkpoint, confirmed and uncertain effects, remaining limits, gaps, next owner and action |

## Callback handling by the caller

| Reply | Caller does |
| --- | --- |
| Complete or valid reuse | Validates identity and coverage, persists through its own authorized path, continues only the authorized step |
| Partial, blocked, unavailable | Keeps usable evidence, names the missing input and owner; missing access is never `no_match` |
| Failed, cancelled, no reply | Keeps attempt evidence, reconciles before one authorized retry; only the caller records a missing response |

No reply changes a board field, closes work or starts the next stage.
