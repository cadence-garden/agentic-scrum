# Summarize Transcripts · input and output tickets

Skill: [SKILL.md](SKILL.md) · Receiver: Meeting Coordinator

<!-- Installed copy of the card. Change the source card first, then re-sync this file. -->

**This is the card for — callers take this template, fill it, attach the transcript issue (one meeting per card) and any other inputs, and send card + inputs to Meeting Coordinator. An incomplete card is returned unexecuted with a reason.**

Reusable API contract for Notes Skill, whose linked source entry is `discovery-meeting-notes-process`. The current catalog owner is Meeting Coordinator. The pinned source still identifies Product Owner as orchestrator; source/runtime adoption remains pending. **Definition only: executor binding, research/Publisher dispatch and any profile completion adapter require verification before execution.**

## What this ticket is for

Turn the actual transcript of one meeting into verified, source-linked Notes and proposed actions for human review.

**Participants:** Flow (through one profile variant) or an Assistant — Meeting Coordinator, Product Owner → Meeting Coordinator. The caller forms the input (Flow: its board configuration; Assistant: the pool it forms from the request); the Skill does only Notes and validates input integrity only. A manual request reaches the Skill through the Gardener and an Assistant, which becomes the initiator (recorded as provenance).

**Required fields:** `meeting` (the attached transcript issue) · `scope` (including the process profile) · `records` · `bindings` · `selection_evidence_ref` · `checkpoint_ref`, plus the shared envelope: invocation identity, caller and target (initiator and provenance), scope and bounds, return destination.

### Human-readable request · caller fills

| Question | Information to provide |
| --- | --- |
| What is needed, and why? | A short plain-language request: which meeting needs Notes and what the Notes are for |
| What work does this concern? | The transcript and meeting, the selected profile, existing Notes and open actions. Use descriptive links to the actual items. |
| What may be done? | Sources the research may read, where Notes may be saved, and meaningful limits in ordinary language |
| What answer is expected? | Saved Notes with research coverage, proposed actions and remaining gaps for human review |
| Who receives the answer? | Named caller and return location; expected next decision |

### Human-readable reply · receiver fills

| Question | Information to provide |
| --- | --- |
| What happened? | Result, skipped work, block or failure in one clear sentence |
| What is ready? | Saved Notes and other outputs with descriptive evidence links; a draft is not presented as saved |
| What remains unresolved? | Missing research, unanswered questions, unsaved outputs and any partial effects |
| Who does what next? | Named owner and next action, distinguishing a proposed action from an approved or executed one |

Every filled request and reply keeps this readable summary visible above its collapsed agent block. Explain the useful result first; identifiers and machine fields alone do not satisfy the ticket. The summary and structured fields describe the same scope and outcome; conflicting versions block acceptance until reconciled.

<details><summary><strong>Agent contract</strong> (input/output, validation and callback; <a href="">template</a>)</summary>

Semantic pair: `discovery-meeting-notes-process.input.v1` / `discovery-meeting-notes-process.output.v1`. Flow and Assistant presets supply instance context; this contract defines the required fields.

## Input ticket · Summarize one transcript

## Shared request envelope

Inherit the complete request template and callback template, and the loop contract when a loop is declared; this document adds the Skill-specific fields below, not a replacement protocol. Keep the inherited request identity, source revisions, urgency, ownership, return chain and replay rules.

| Field group | Caller supplies before dispatch |
| --- | --- |
| Invocation identity | Stable request ID, upstream request ID or null, operation/run/step and actual source issue; retries preserve identity |
| Caller and target | Initiator kind `Flow\|Assistant`, initiator reference, target Skill, exact Skill/contract revisions, receiving Assistant and verified dispatch binding |
| Applied sources | Source URLs, exact applied revisions and runtime-local references where applicable; referenced protocols remain distinct from inheritance |
| Preset | Caller-owned preset reference/revision; fixed values and supplied instance values must satisfy this contract |
| Scope and bounds | Allowed inputs/effects, expected OUT, positive finite budget, attempt cap and used count, missing-branch action and fallback owner; no implied authority |
| Return | Reply required, immediate return destination, callback request correlation and outcome-specific allowed continuation |
| Urgency | Value 1–10 or unknown, source/reason, Emergency route requested and decision objective; urgency does not grant permission |
| Branches and recovery | Required branches, missing-branch action, checkpoint, pending owner and wake event |

The caller completes mandatory fields; Meeting Coordinator validates them before dependent effects. An unresolved required value returns blocked with the precise missing input. Templates are definitions; filled runtime instances belong to their actual source/run under the existing communication ownership rule, not as children of this reusable contract.

## Callback routing

| Returned outcome | Required content | Permitted continuation |
| --- | --- | --- |
| Accepted | Complete typed OUT, checked evidence and Notes readback, request/revision correlation and remaining gaps | Caller checks its OUT and follows only the predeclared authorized continuation |
| Partial / blocked | Missing or stale fields, unmet gates, available work and receipts, pending owner and wake condition | Preserve the checkpoint; continue only independent authorized work |
| Failed / unexpected / cancelled | Observed error or stop, known and uncertain effects, safe checkpoint and next owner | Caller reconciles actual state before any separately permitted retry; no automatic escalation |

The caller fixes the destination and required result fields before invocation. The receiver fills the result; it does not invent a callback route. Receipt, acknowledgement, acceptance and executed continuation are separate. Duplicate replies reuse the saved disposition and do not repeat effects.

### Skill-specific input fields

| Field | Type / requirement |
| --- | --- |
| `meeting` | Required stable meeting/context/occurrence ID, usable transcript reference and exact revision, confirmed input kind, and date/cadence or an explicitly authorized communications interval. An agenda or script is not a transcript |
| `scope` | Required selected project/profile, topic or excerpt scope, and permitted backlog, documentation, history, chat and mail sources |
| `records` | Required current Notes identity/revision and annotations, previous unresolved actions, research record and saved contributions — or an explicit verified first-run absence |
| `bindings` | Required verified routes: Source Reader with its Skill and ticket; the four owner-mediated research assignments; Meeting Coordinator with its Skill and ticket; Publisher with its document Skill and ticket; classification through Backlog Curator with the classifier Skill and ticket the selected profile's Backlog Curator addition declares, only when a backlog proposal needs it. Exact output destinations, source permissions and finite branch and overall bounds |
| `selection_evidence_ref` | Flow callers: queue selection evidence and the claim; null with reason for Assistant callers |
| `checkpoint_ref` | Existing checkpoint or null for a new request; preserve the original request identity on resume |

Notes synthesis grants no tracker action or follow-up execution. Source Reader and Publisher require actual supported dispatch; no inline substitute. Preserve the four research branches, human edits and conditional customer-sync documentation. The pinned source does not itself implement a profile's Notes-issue/source-status adapter.

### Caller presets

| Caller case | Fixed/prefilled values | Values supplied for each invocation |
| --- | --- | --- |
| Discovery · Summarize Transcripts through its installed profile variants (each variant links this Flow and binds its profile) | Initiator Flow (the resolved variant); target; receiving owner; profile of that variant | Selected transcript and revision, queue evidence and claim, current Notes and action lineage, permitted sources/destinations, finite pass and branch bounds, callback and checkpoint |
| Meeting Coordinator | Initiator Assistant; target; receiving owner | Source/session/domain, exact revisions, desired output, authority, finite bounds and immediate return; no queue claim |
| Product Owner | Initiator Assistant; target; direct bounded request | Same as Meeting Coordinator plus the product question; verify the executor binding before use |
| Manual one-time request (via the Gardener; provenance) | Initiator Assistant (the Assistant that received the owner's request through the Gardener); target | One selected meeting or excerpt, the user's request as provenance, authority, bounds and the single return destination |

Profile variants are alternative bindings of one Flow family, not separate parallel callers. A manual request creates no third initiator kind, public command or schedule. These are defined cases, not observed dispatches; unknown required bindings return blocked.

## Output ticket · Notes result

| Field | Type / completion condition |
| --- | --- |
| `outcome` | `accepted\|partial\|blocked\|failed\|cancelled`, with request/upstream correlation and exact input/contract revisions |
| `notes` | Notes reference/revision with save and content-readback receipts; null with reason when only a recoverable draft remains |
| `research` | All four branch dispositions (`found\|no_match\|unavailable\|blocked\|missing_response`), consumed contribution IDs, checked scope and original check times; a missing response is incomplete coverage |
| `actions` | Evidence-linked proposals and full unresolved-action lineage with human assignment, approval and holds preserved; no action execution |
| `handoff` | Notes issue/source checkpoint only through a separately bound profile adapter; conditional completed-customer-sync documentation reference; remaining gaps |
| `effects` | Evidence and uncertainty, partial effects, remaining budget and loop state |
| `next_owner` | Next responsible owner and action; a recommendation is distinct from an executed transition |

### Callback, validation and replay

Validate mandatory input before effects. A missing response cannot satisfy a required join. Preserve successful branch receipts and check times; retry only unresolved work within finite limits. Deduplicate requests/results by stable identity and source revision. Delivery, acknowledgement, acceptance and executed continuation are distinct. Runtime instances belong to their actual source issue/run under the inherited communication rules, not as children of this reusable schema.

</details>

**Exemplar:** Refinement · Ticket contracts (card exemplar; the Skill exemplar is Skill · discovery-meeting-refinement-hold, label `cadence-exemplar`).
