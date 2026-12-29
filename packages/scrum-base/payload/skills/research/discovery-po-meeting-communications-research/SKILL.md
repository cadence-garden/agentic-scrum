---
name: discovery-po-meeting-communications-research
description: Research the permitted chat and email for one selected meeting Notes topic inside the authorized meeting-time interval and return independent, attributable channel results. Selected by a filled Notes communications research card.
---

Owner: Meeting Communications Researcher · Ticket: [ticket.md](ticket.md)

# Meeting Notes communications research

Return independent chat and email results for one selected Notes topic inside the authorized meeting-time interval. Meeting Communications Researcher owns and executes this internal Skill for the meeting **Notes** case; it does
only **communications research** for one delivered topic, inside the source scope the caller delivers. It
never selects, filters, re-orders or widens that scope. It has no independent queue or public entry.

## Inputs and prerequisites

**Card:** — the caller fills it, attaches the inputs and sends card + inputs to Meeting Communications Researcher.
An incomplete card is returned unexecuted with the missing field names.

**Required fields:** `target` (this Skill, owner 127, pinned revisions) · `initiator / preset` · `correlation` · `originalCaller / immediateCaller / replyTo` · `taskCase / profile` (`source-discovery-notes-process`) · `identity / topic` (meeting, Notes and transcript revisions, topic brief, scope fingerprint) · `sourceScope` (category `communications`) · `authority` (read-only) · `limits / compute` · `acquisitionBinding`. Optional: `shared / prior` (null prior is a valid first entry), `requests`
(empty if none) and `urgency / emergency / loop` (urgency grants no authority).

| Required input | Admission check |
| --- | --- |
| Identity and selected contract | Initiator Flow or Assistant, original/immediate caller, request, upstream, run and step IDs, target Skill and owner, pinned Skill, card and role revisions, exact Notes case and selected profile. |
| Topic and source bounds | Meeting, topic and input revisions, source-linked brief, scope fingerprint, permitted sources, accounts and selectors, read-only authority. The configured chat and email connections, exact topic scope and meeting-time interval, the explicitly selected channels, optional chat names, links or email labels, and the actual capability availability. |
| Shared and recovery context | Actual shared snapshot or access, prior matching receipt or explicit absence, consumed and new contribution IDs, applicable reviewer requests. |
| Compute and execution | Supported isolated owner dispatch and the acquisition binding when a new read is needed; effective model/effort mapping; positive finite read, attempt, wait, time, turn and token limits; explicit return destination. |

Missing identity, authority, source scope, case or binding returns `blocked` before any read. Optional
absence is not an access failure. Only this case is loaded; other cases' rules stay unloaded.

**Callers.** Meeting Coordinator executing Transcript synthesis for Flow Summarize Transcripts names this owner and Skill, fills its published Notes preset and keeps the original caller chain; the Flow is original mediated context, never a direct call. PO Researcher may coordinate a composite request with its research
branch preset and forwards the filled card unchanged; the result returns to it. On a manual one-time
request (through the Gardener) Meeting Communications Researcher fills its own self-call preset, stays the initiator and keeps the
human request as provenance; no wider process starts implicitly.

## Procedure

1. Validate IN and select only this source and case; apply the parent process rules pinned in the card.
2. Recover matching evidence and read shared contributions at entry. Reuse only current unchanged evidence
   with its original check time; invalid or stale input selects only the affected work within budget.
3. Read and interpret only the admitted sources. Search chat and email independently inside the configured connections, the topic scope and the explicit meeting-time interval. A missing channel capability never erases the other channel's result. Optional chat names, links and email labels narrow the search; without them, scoped topic and time discovery is allowed and one concise efficiency suggestion may be returned. Cite verified message or thread links, or subject, author, date and an exact locating phrase. Record linked documents as candidates without claiming their contents, and return reusable source hints without editing any global binding. The Spike case's combined-mode rules do not apply. Keep missing access, unavailable material and
   an evidenced empty search distinct.
4. Acquisition of a **new** read goes only to Source Reader executing source-read: fill its card, attach the exact site and caller policy, adapter and selectors, project/account/source identity, revisions and the separately trusted assignment digest, and send card + inputs to Source Reader. The site and policy are this researcher's own, named by the received `acquisitionBinding`; bounds are taken from the received card and are never larger. Reader fetches; this Skill keeps query design, source selection and interpretation. A missing Reader dispatch or unresolved site is a `blocked` gap, never an inline substitute read, and a failed read is never `no_match`.
5. Read relevant late contributions before finalizing; record consumed IDs and attributable new source
   evidence (topic, source, origin, time, uncertainty, affected branch). Unread relevant evidence keeps
   coverage incomplete.
6. Validate the exact receipt identity, scope, source targets and case requirements, then return complete
   or partial evidence with gaps to the immediate caller. Report actual execution settings only when
   observed; never fabricate a successful receipt after a dispatch failure.

## Effects and completion

This Skill writes nothing: no research records, issues, labels, status or body changes, messages, experiments, PoC, approvals or Delivery. The immediate caller accepts the result once and persists anything it keeps through Publisher under its own authority. The caller alone writes records, the final Notes or brief and any human review.

Completion is an identity-matched, attributable receipt accepted by the immediate caller: independent chat and email results inside the authorized interval with attributable message or thread targets, or subject, author, date and locating phrase; a document link is only a candidate.

## Recovery

On a failed or uncertain callback or checkpoint, recover the saved identity and confirmed effects before an explicitly authorized bounded retry. The same ID with a changed payload is a conflict. Reuse only current unchanged evidence with its original check time; stale or invalid input selects only the affected branch within the remaining budget. On cancellation or exhaustion return partial evidence, diagnostics and remaining budget; never silently widen scope or spend. Escalate conflicting evidence, missing source, authority or binding, or exhausted budget to the immediate caller and PO Researcher; zero automatic upgrades or extra calls, at most one bounded reassignment after explicit caller authorization.

## Communication Ticket

Card is this Skill's reusable input/output contract; callers pin its current revision on
each request. The caller owns the preset and its instance values.

**IN.** `schemaVersion` · `initiator {kind, ref, revision}` / `preset`
· `target {skill, owner, skillRevision, ownerRevision, schemaRevision, bindingRevision}`
· `correlation {operationId, requestId, upstreamRequestId, runId, stepId}` · `originalCaller`
· `immediateCaller` · `replyTo` · `taskCase: source-discovery-notes-process` / `profile` · `identity / topic` (meetingId,
outputRef, input revisions, topic brief, scopeFingerprint; Notes also keeps `notesRef` and transcript revisions) · `sourceScope` (category
`communications`, accounts, connections, selectors, revisions, acquisition bounds)
· `authority {readOnly: true, source, permittedEffects, holds}` · `limits / compute` · `shared / prior`
· `acquisitionBinding` · `requests` · `urgency / emergency / loop`.

**OUT.** Echoed `correlation`, `target` and `inputRevision` · `outcome` · `result` (null when no actual
result exists): meetingId, outputRef, runId and input revisions, `branch: communications`, `topic`,
`scopeFingerprint`, `searchedScope`, `state` (found, no_match, unavailable, blocked), `sources`, `findings`,
`priorityEvidence`, `gaps`, `checkedAt`, `consumedContributionIds`, `contributions`; Notes keeps `notesRef` and transcript revisions.
· `requestOutcomes` (each fulfilled fingerprint with its matching `checkedAt` and a verified `reference` or
exact `searchedScope`) · `runtime` (requested separate from observed) · `recovery` (checkpoint, confirmed
and uncertain effects, remaining limits, gaps, next owner and action). A source has `reference`, `verifiedTarget` (verified passage, anchor or exact locating phrase), `kind`, `checkedAt` and explicit `uncertainty`; a link alone is not verification. A gap has `topicOrItem`, `expectedMaterial`, `checkedScope`, `sourceReferences`, `observation`, `uncertainty`, `suggestedFollowUp` and, only when verified, `resolvedBy`. `found` needs verified sources and findings; `no_match` needs actual complete search evidence for the checked scope (never global absence); `unavailable` and `blocked` need explicit gaps. Outer outcomes `completed`, `partial`, `blocked`, `unavailable`, `failed` and `cancelled` stay separate from `result.state`; only the caller records a missing response, from actual attempt evidence.

**Request.** The card carries the invocation extension: initiator kind (Flow or Assistant), initiator reference and revision, target Skill and its revision, receiving owner, caller-owned preset reference and revision, plus request/upstream identity, urgency (or unknown), loop state, IN and the callback route. The same request ID is kept across retries; the same identity with a changed payload is a conflict, not a retry.

**Callback.** The caller predeclares the accepted, blocked and unexpected branches and the return destination. The owner returns outcome, values (the OUT above), evidence and source links, error or uncertainty, and a recommended next action and owner, correlated to the request ID with the upstream chain and remaining loop state. Delivery, acknowledgement, acceptance and continuation are separate receipts; a duplicate with matching identity and payload returns the saved disposition. Accepted or valid reuse: the caller validates identity, case schema and material coverage and
continues only the already-authorized step. Partial, blocked or unavailable: usable evidence and the exact
missing input, source or binding with its owner; missing access never becomes `no_match`. Failed,
cancelled, missing or unexpected: actual attempts, checkpoint and remaining loop state; the caller
reconciles before any authorized retry. No callback changes a board field or closes work.

## Metadata

| Setting | Value |
| --- | --- |
| compute | judgment |
| Work class / level | L3 `drafting` (source work class); delegated runtime, owner execution must be observable and bounded |
| Requested model / effort | Owner default `advanced` / `high` (`judgment`); resolve the specific class and explicit project or role overrides without a silent downgrade |
| Limits | Caller supplies positive acquisition, attempt, wait, time, turn and token budgets; a stricter case cap is kept; missing limits block dispatch |
| Escalation | Zero automatic upgrades or extra calls; at most one bounded reassignment after explicit caller authorization |
| Observed runtime | Unknown until actual evidence; authoring is not dispatch or evaluation |
| Validation | Not tested |
