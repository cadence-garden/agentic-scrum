---
name: discovery-po-meeting-prepare-history-research
description: Read the caller-delivered previous same-context Notes chain for an upcoming meeting and carry forward every still-unanswered question with its origin, later-answer checks and lineage. Selected by a filled Prepare history research card.
---

Owner: Meeting History Researcher

# Meeting preparation history research

Return unresolved questions from previous same-context notes, later-answer checks and evidence-backed same-question lineage, so nothing discussed earlier is silently lost and every carried question keeps its origin. Meeting History Researcher owns and executes this internal Skill for the meeting **Prepare** case; it does
only **history research** for one delivered topic, inside the source scope the caller delivers. It
never selects, filters, re-orders or widens that scope. It has no independent queue or public entry.

## Inputs and prerequisites

**Card:** — the caller fills it, attaches the inputs and sends card + inputs to Meeting History Researcher.
An incomplete card is returned unexecuted with the missing field names.

**Required fields:** `target` (this Skill, owner 129, pinned revisions) · `correlation` · `initiator / preset` · `originalCaller / immediateCaller / replyTo` · `taskCase / profile` (`source-discovery-meeting`) · `identity / topic` · `previousNotes` (or an explicit first-meeting confirmation) · `sourceScope` (category `history`) · `authority` (read-only) · `limits / compute` · `acquisitionBinding`. Optional: `shared / prior` (null prior is a valid first entry), `requests`
(empty if none) and `urgency / emergency / loop` (urgency grants no authority).

| Required input | Admission check |
| --- | --- |
| Identity and selected contract | Initiator Flow or Assistant, original/immediate caller, request, upstream, run and step IDs, target Skill and owner, pinned Skill, card and role revisions, exact Prepare case and selected profile. |
| Topic and source bounds | Meeting, topic and input revisions, source-linked brief, scope fingerprint, permitted sources, accounts and selectors, read-only authority. The selected meeting context; `previousNotes` (the previous same-context Notes chain delivered by the caller, with earlier lineage only through relevant continuation links) or an explicit first-meeting confirmation; permitted continuation bounds, later-answer sources and the normalized question fields of the selected parent process. |
| Shared and recovery context | Actual shared snapshot or access, prior matching receipt or explicit absence, consumed and new contribution IDs, applicable reviewer requests. |
| Compute and execution | Supported isolated owner dispatch and the acquisition binding when a new read is needed; effective model/effort mapping; positive finite read, attempt, wait, time, turn and token limits; explicit return destination. |

Missing identity, authority, source scope, case or binding returns `blocked` before any read. Optional
absence is not an access failure. Only this case is loaded; other cases' rules stay unloaded.

**Callers.** Meeting Coordinator running the selected profile's meeting-preparation Skill for that profile's meeting-preparation Flow (declared in the profile, which links this Skill) names this owner and Skill, fills its published Prepare preset and keeps the original caller chain; the Flow is original mediated context, never a direct call. PO Researcher may coordinate a composite request with its research
branch preset and forwards the filled card unchanged; the result returns to it. On a manual one-time
request (through the Gardener) Meeting History Researcher fills its own self-call preset, stays the initiator and keeps the
human request as provenance; no wider process starts implicitly.

## Procedure

1. Validate IN and select only this source and case; apply the parent process rules pinned in the card.
2. Recover matching evidence and read shared contributions at entry. Reuse only current unchanged evidence
   with its original check time; invalid or stale input selects only the affected work within budget.
3. Read and interpret only the admitted sources. Start from the delivered previous notes, read every unresolved question and check the available later answers before carrying a question forward. Follow only relevant authorized earlier topic or continuation links; never widen the delivered chain. Keep stable note and question identities, origin and continuations, actual chain coverage and verified answer-check sources. Stop visited identities and cycles, reject a wrong-context continuation and report failed access separately. Deduplicate only evidence-backed same-question lineage; similar text with distinct origins stays separate. Never carry an answered question without its resolution evidence, never silently choose between conflicting answers, and return an unknown answering role as unknown. Keep missing access, unavailable material and
   an evidenced empty search distinct.
4. Acquisition of a **new** read goes only to Source Reader executing source-read: fill its card, attach the exact site and caller policy, adapter and selectors, project/account/source identity, revisions and the separately trusted assignment digest, and send card + inputs to Source Reader. The site and policy are this researcher's own, named by the received `acquisitionBinding`; bounds are taken from the received card and are never larger. Reader fetches; this Skill keeps query design, source selection and interpretation. A missing Reader dispatch or unresolved site is a `blocked` gap, never an inline substitute read, and a failed read is never `no_match`.
5. Read relevant late contributions before finalizing; record consumed IDs and attributable new source
   evidence (topic, source, origin, time, uncertainty, affected branch). Unread relevant evidence keeps
   coverage incomplete.
6. Validate the exact receipt identity, scope, source targets and case requirements, then return complete
   or partial evidence with gaps to the immediate caller. Report actual execution settings only when
   observed; never fabricate a successful receipt after a dispatch failure.

### Normalized history evidence

The selected parent process's evidence contract, pinned in the card, is authoritative for the normalized
question fields and question-state semantics; Core does not select a process or infer extra access. Where
that contract uses the shared Core shape, return `data: {noteRecords, questions, answers,
additionalCoverage}` built from source-checked records in the selected meeting context:

- Note pointers keep stable ID, context, occurrence time, access state and verified source; keep
  `visitedIds`, the checked note IDs and the actual chain coverage.
- A positive `maxHistoryReads` bounds traversal. Optional permitted history sources stay in this same
  assignment with explicit coverage and a positive `maxAdditionalReads`, keeping original provider and
  passage links. Unavailable, denied or exhausted reads stay incomplete. Existing notes, transcripts or
  scripts may be authorized source locations; no future transcript is required.
- `firstMeetingConfirmation` needs `confirmed: true`, the matching context and a verified source.
- A `no_match` receipt carries either `absence.kind: confirmed-first-meeting` with that confirmation, or
  `historyCoverage.complete: true` with nonempty exact checked note IDs and source evidence. Failed search,
  an unreadable archive or an empty unchecked scope never establishes absence. Confirmed first-meeting
  absence is accounted coverage, not a missing branch to retry.

The parent's deterministic selection, lineage and receipt checks run on this normalized evidence after the
semantic interpretation; this Skill does not claim their execution without an actual receipt.

## Effects and completion

This Skill writes nothing: no research records, issues, labels, status or body changes, messages, experiments, PoC, approvals or Delivery. The immediate caller accepts the result once and persists anything it keeps through Publisher under its own authority. The caller alone writes records, the final Notes or brief and any human review.

Completion is an identity-matched, attributable receipt accepted by the immediate caller: still-unresolved questions with origin, later-answer evidence and evidence-backed same-question lineage; cycles and wrong-context continuations rejected; distinct origins and conflicting answers preserved.

## Recovery

On a failed or uncertain callback or checkpoint, recover the saved identity and confirmed effects before an explicitly authorized bounded retry. The same ID with a changed payload is a conflict. Reuse only current unchanged evidence with its original check time; stale or invalid input selects only the affected branch within the remaining budget. On cancellation or exhaustion return partial evidence, diagnostics and remaining budget; never silently widen scope or spend. Escalate conflicting evidence, missing source, authority or binding, or exhausted budget to the immediate caller and PO Researcher; zero automatic upgrades or extra calls, at most one bounded reassignment after explicit caller authorization.

## Communication Ticket

Card is this Skill's reusable input/output contract; callers pin its current revision on
each request. The caller owns the preset and its instance values.

**IN.** `schemaVersion` · `initiator {kind, ref, revision}` / `preset`
· `target {skill, owner, skillRevision, ownerRevision, schemaRevision, bindingRevision}`
· `correlation {operationId, requestId, upstreamRequestId, runId, stepId}` · `originalCaller`
· `immediateCaller` · `replyTo` · `taskCase: source-discovery-meeting` / `profile` · `identity / topic` (meetingId,
outputRef, input revisions, topic brief, scopeFingerprint; parent-selected normalized question context) · `sourceScope` (category
`history`, accounts, connections, selectors, revisions, acquisition bounds) · `previousNotes`
· `authority {readOnly: true, source, permittedEffects, holds}` · `limits / compute` · `shared / prior`
· `acquisitionBinding` · `requests` · `urgency / emergency / loop`.

**OUT.** Echoed `correlation`, `target` and `inputRevision` · `outcome` · `result` (null when no actual
result exists): meetingId, outputRef, runId and input revisions, `branch: history`, `topic`,
`scopeFingerprint`, `searchedScope`, `state` (found, no_match, unavailable, blocked), `sources`, `findings`,
`priorityEvidence`, `gaps`, `checkedAt`, `consumedContributionIds`, `contributions`; Prepare additionally returns the parent process's normalized questions, original identities, later-answer evidence, options or recommendation and actual coverage.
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
