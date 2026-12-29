# discovery-po-meeting-communications-research-ticket-contracts

Skill: [SKILL.md](SKILL.md) · Receiver: Meeting Communications Researcher

<!-- Installed copy of the card. Change the source card first, then re-sync this file. -->

**Request:** Ask Meeting Communications Researcher to perform the selected communications Notes research through within the supplied source scope, authority and finite budget.

**Reply:** Return attributable evidence, actual checked coverage, contradictions and gaps, with exact request identity and next owner. This is a reusable schema, not an executed request or a success receipt.

<details><summary>Agent contract · input/output, validation and callback (<a href="">template</a>)</summary>

### Applied contracts

Pin the actual revisions and source locators of the inherited Request and Callback contracts on every instance; the selected Notes procedure and parent process contract supply domain extensions.

### Input ticket

| Field | Type / required validation |
| --- | --- |
| schemaVersion | `1`; pin this schema's issue revision/digest on each instance. |
| initiator / preset | `{kind: Flow or Assistant, ref, revision}` / caller-owned preset reference and revision; no third actor kind. |
| target | `{skill: 360, owner: 190, skillRevision, ownerRevision, schemaRevision, bindingRevision}`; all revisions nonempty and verified. |
| correlation | `{operationId, requestId, upstreamRequestId: string or null, runId, stepId}`; stable strings, no identity reuse with changed payload. |
| originalCaller / immediateCaller / replyTo | Typed actor references plus actual return owner/destination, accepted/blocked/unexpected continuation and authority. Preserve the upstream chain. |
| taskCase / profile | `source-discovery-notes-process` / selected admitted parent profile and revision. Other cases are excluded. |
| identity / topic | MeetingId, outputRef, input revisions, source-linked topic brief and scopeFingerprint. Notes additionally retains notesRef and transcript revisions. |
| sourceScope | Category `communications`, exact permitted accounts/connections/selectors, source revisions and acquisition bounds. Configured chat/email connections, exact topic scope and meeting-time interval; explicit selected channels, optional chat names/links/email labels and actual capability availability. |
| authority | `{readOnly: true, source, permittedEffects, holds}`; bounded reads and return only. No writes, messages, experiments or automatic action execution. |
| limits / compute | Positive finite reads/attempts/wait/time/turn/token budgets; effective model class and effort, binding and host controls. Missing requirements block dependent execution. |
| shared / prior | Actual shared contributions/access and prior matching result or null. Null is valid first-entry absence, not fabricated empty coverage. |
| acquisitionBinding | Verified unchanged input evidence, or actual supported Source Reader owner/Skill/site/policy revision and exact selectors. Missing required dispatch is blocked. |
| requests | Selected scoped reviewer requests with author/source/exact request/fingerprint and expected evidence; empty if none. |
| urgency / emergency / loop | Owner-provided urgency or unknown, source/reason, authorized Emergency route or none; loop IN/OUT, attempts used, finite cap and fallback or explicit one-pass. Neither urgency nor this schema grants authority. |

### Invocation cases and presets

PO Researcher owns its research-branch preset when coordinating. Meeting Communications Researcher owns its direct/manual self-call preset. The external Meeting Coordinator and selected Transcript synthesis Skill own their actual context/preset; Summarize Transcripts Flow is original mediated context, not a fabricated direct call. Required values must be filled and owner-aligned before dispatch.

### Output ticket

| Field | Type / acceptance |
| --- | --- |
| correlation / target / inputRevision | Echo the pinned IN identity and exact owner/Skill/source revisions. |
| outcome | `completed, partial, blocked, unavailable, failed, cancelled`; execution disposition is separate from shared result.state. |
| result | Selected research envelope or null when no actual result exists. Preserve meetingId/outputRef/runId/input revisions and Notes compatibility fields where applicable. |
| result branch/scope | `branch: communications`, topic, scopeFingerprint and actual searchedScope; must match the assignment. |
| result state | `found, no_match, unavailable, blocked`. found needs verified sources/findings; no_match needs actual complete search evidence; blocked/unavailable need gaps. |
| sources / findings | Sources require nonempty reference, verifiedTarget, kind, valid checkedAt and explicit uncertainty. Findings are nonempty attributable strings; separate facts, inference and uncertainty. Return independent chat and email results inside the authorized meeting-time interval, with attributable message/thread targets or subject/author/date/locating phrase. A missing channel never erases the other result; a document link is only a candidate. |
| priorityEvidence / gaps | Evidence array, empty if irrelevant; gap objects have topicOrItem, expectedMaterial, checkedScope, sourceReferences, observation, uncertainty and suggestedFollowUp, with resolution references only when verified. |
| checkedAt / consumedContributionIds / contributions | Actual check time and IDs consumed; new contributions retain stable ID/topic/origin/source/time/uncertainty/affected branch. Unread relevant evidence prevents complete coverage. |
| requestOutcomes | Each fulfilled fingerprint needs checkedAt matching its actual successful source/channel and a verified reference or exact searchedScope. Generic success is insufficient. |
| runtime / recovery | Requested settings separate from observed settings or null; checkpoint, confirmed/uncertain effects, remaining limits, error/gaps and next owner/action. |

Preserve the Notes-specific source bounds, transcript and interval identity; communications retains independently checked chat/email outcomes.

### Callback and replay

| Outcome | Immediate caller action |
| --- | --- |
| Accepted complete or valid reuse | Validate exact identity, selected-case schema and material coverage, record acceptance and persist only through the separately authorized caller path. Continue only the already-authorized step. |
| Partial / blocked / unavailable | Preserve usable evidence, exact missing input/source/binding and next owner. Continue independent authorized branches; never normalize missing access into no_match. |
| Failed / cancelled / missing reply / unexpected | Retain actual attempt/checkpoint evidence and remaining loop state. Reconcile saved result, payload and source revisions before a bounded authorized retry. Only the caller records missing_response. |

Delivery, acknowledgement, acceptance and actual continuation are separate receipts. A duplicate with matching identity/payload returns the saved disposition; changed input requires reconciliation. Preserve upstream correlation. No callback changes a board field, closes work or authorizes the next business stage automatically.

</details>
