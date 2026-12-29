---
name: discovery-po-meeting-history-research
description: Research the previous same-context meeting chain for one selected meeting Notes topic and return every unresolved action, annotation, assignment and hold with actual chain coverage. Selected by a filled Notes history research card.
---

Owner: Meeting History Researcher · Ticket: [ticket.md](ticket.md)

# Meeting Notes history research

Return the previous same-context meeting chain, all unresolved actions (including topics absent from the transcript), human annotations, assignments, holds and actual chain or range coverage for one selected Notes topic. Meeting History Researcher owns and executes this internal Skill for the meeting **Notes** case; it does
only **history research** for one delivered topic, inside the source scope the caller delivers. It
never selects, filters, re-orders or widens that scope. It has no independent queue or public entry.

## Inputs and prerequisites

**Card:** — the caller fills it, attaches the inputs and sends card + inputs to Meeting History Researcher.
An incomplete card is returned unexecuted with the missing field names.

**Required fields:** `target` (this Skill, owner 129, pinned revisions) · `initiator / preset` · `correlation` · `originalCaller / immediateCaller / replyTo` · `taskCase / profile` (`source-discovery-notes-process`) · `identity / topic` (meeting, Notes and transcript revisions, topic brief, scope fingerprint) · `sourceScope` (category `history`) · `authority` (read-only) · `limits / compute` · `acquisitionBinding`. Optional: `shared / prior` (null prior is a valid first entry), `requests`
(empty if none) and `urgency / emergency / loop` (urgency grants no authority).

| Required input | Admission check |
| --- | --- |
| Identity and selected contract | Initiator Flow or Assistant, original/immediate caller, request, upstream, run and step IDs, target Skill and owner, pinned Skill, card and role revisions, exact Notes case and selected profile. |
| Topic and source bounds | Meeting, topic and input revisions, source-linked brief, scope fingerprint, permitted sources, accounts and selectors, read-only authority. The selected meeting context, the immediately previous notes or an explicit first-meeting confirmation, the authorized history bounds and the unresolved-action section. |
| Shared and recovery context | Actual shared snapshot or access, prior matching receipt or explicit absence, consumed and new contribution IDs, applicable reviewer requests. |
| Compute and execution | Supported isolated owner dispatch and the acquisition binding when a new read is needed; effective model/effort mapping; positive finite read, attempt, wait, time, turn and token limits; explicit return destination. |

Missing identity, authority, source scope, case or binding returns `blocked` before any read. Optional
absence is not an access failure. Only this case is loaded; other cases' rules stay unloaded.

**Callers.** Meeting Coordinator executing Transcript synthesis for Flow Summarize Transcripts names this owner and Skill, fills its published Notes preset and keeps the original caller chain; the Flow is original mediated context, never a direct call. PO Researcher may coordinate a composite request with its research
branch preset and forwards the filled card unchanged; the result returns to it. On a manual one-time
request (through the Gardener) Meeting History Researcher fills its own self-call preset, stays the initiator and keeps the
human request as provenance; no wider process starts implicitly.

## Procedure

1. Validate IN and select only this source and case; apply the parent process rules pinned in the card.
2. Recover matching evidence and read shared contributions at entry. Reuse only current unchanged evidence
   with its original check time; invalid or stale input selects only the affected work within budget.
3. Read and interpret only the admitted sources. Start at the immediately previous meeting in this context and follow only relevant topic links; stop cycles and deduplicate visited notes. Read its entire unresolved-action section, including topics absent from this transcript. Preserve origin, human annotations, assignment and holds. Age or silence never completes an action. A confirmed first meeting has expected absent history; failed archive access never confirms a first meeting. Report the actual chain and range coverage and keep past decisions distinct from current ones. Keep missing access, unavailable material and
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

Completion is an identity-matched, attributable receipt accepted by the immediate caller: the previous same-context meeting chain, all unresolved actions including topics absent from the transcript, human annotations, assignments, holds and actual chain or range coverage.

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
`history`, accounts, connections, selectors, revisions, acquisition bounds)
· `authority {readOnly: true, source, permittedEffects, holds}` · `limits / compute` · `shared / prior`
· `acquisitionBinding` · `requests` · `urgency / emergency / loop`.

**OUT.** Echoed `correlation`, `target` and `inputRevision` · `outcome` · `result` (null when no actual
result exists): meetingId, outputRef, runId and input revisions, `branch: history`, `topic`,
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
