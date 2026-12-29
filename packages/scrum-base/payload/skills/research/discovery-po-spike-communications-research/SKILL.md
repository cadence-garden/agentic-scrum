---
name: discovery-po-spike-communications-research
description: Research the authorized communications (chat and email) for one Spike question and return attributable statements with explicit scope, coverage and uncertainty. Selected by a filled Spike communications research card.
---

Owner: Meeting Communications Researcher

# Spike communications research

Investigate the communications sources authorized for one Spike question and return attributable statements with explicit scope and uncertainty. Meeting Communications Researcher owns and executes this Skill for the optional `source-spike` research case; it does
only **communications research** for one delivered Spike question, inside the source scope the caller
delivers. It never selects, filters, re-orders or widens that scope. Optional source evidence never
substitutes for the Spike Investigation's ordered Designer, QA or Dev contributions.

## Inputs and prerequisites

**Card:** — the caller fills it, attaches the inputs and sends card + inputs to Meeting Communications Researcher.
An incomplete card is returned unexecuted with the missing field names.

**Required fields:** `target` (this Skill, owner 127, pinned revisions) · `initiator` · `preset`
· `correlation` · `originalCaller / immediateCaller / replyTo` · `profile / taskCase` (`source-spike`)
· `spikeId / inputRevision / topic / scopeFingerprint` · `topicBrief` · `sourceScope` (category
`communications`) · `source` / `selectedSources` / `channels` (communications only) · `authority` (read-only) · `limits` · `acquisitionBinding` · `compute`
· `callback`. Optional: `investigationContext` (`functional`, `infrastructure` or null; preserved, never
inferred), `shared / prior` (null prior is a valid first entry) and `requests` (empty if none).

| Input | Required contents |
| --- | --- |
| Assignment identity | Spike, run, topic, operation, request and callback IDs, current input revision, source-scope fingerprint, exact selected Skill and revision. |
| Communications scope | An explicit communications source selection, confirmed connection and scope selectors, and any caller-selected time bounds. `source` is `chat` or `email` for one selected channel; `null` means a deliberately authorized combined chat + email assignment. |
| Evidence and context | Source-linked topic brief, permitted source revisions, shared contribution snapshot or access and prior matching receipts. |
| Authority and capabilities | Read-only scope, applicable holds and rules, actual dispatch and effective owner binding, and the acquisition binding; no guessed accounts or routes. |
| Limits and return | Positive finite reads, attempts, time/wait and concurrency; caller-required compute, turn and token bounds; cancellation, blocked and unexpected-result routes. |

Missing scope or binding returns `blocked` before any read. Failed access is `unavailable`. Load only this
Skill, its card and the Spike receipt rules; Notes and Prepare transcript, interval, mandatory-source and
attention-window rules stay unloaded.

**Callers.** Spike Coordinator executing Spike Investigation for Flow Refine Spikes (or the selected profile's wrapper of it) selects this branch and fills its own Spike-source preset; this is a mediated
child call, never a direct Flow-to-Skill call. Any separately authorized Assistant uses the same IN/OUT
with its own filled preset. On a manual one-time request (through the Gardener) Meeting Communications Researcher fills its own
self-call preset, stays the initiator and keeps the human request as provenance; no queue, schedule or
full Investigation starts implicitly.

## Procedure

1. **Validate the exact Spike assignment.** Match the current Spike, run and input revision, the
   `source-spike` case, topic and scope fingerprint, authority, finite bounds and return route. Reject
   unresolved scope or an unsupported owner or acquisition binding before any dependent read.
2. **Recover current evidence.** Read shared contributions at entry and compare the prior receipt's
   identity, sources and scope. Reuse only valid unchanged evidence. Changed input, an invalid receipt, an
   unresolved gap, an in-scope reviewer refresh or an unread relevant contribution selects only the
   affected bounded work.
3. **Read the selected communications.** Read only the selected communications connections, sources and relevant replies or continuations. Preserve author, date and the verified target or exact locating phrase. No meeting-derived interval applies and nothing requires reading both channels. A message that links a document does not establish the document's contents: record it as a candidate. On partial re-entry keep a valid unchanged channel result with its original check time.
4. **Acquire through Source Reader.** Acquisition of a **new** read goes only to Source Reader executing source-read: fill its card, attach the exact site and caller policy, adapter and selectors, project/account/source identity, revisions and the separately trusted assignment digest, and send card + inputs to Source Reader. The site and policy are this researcher's own, named by the received `acquisitionBinding`; bounds are taken from the received card and are never larger. Reader fetches; this Skill keeps query design, source selection and interpretation. A missing Reader dispatch or unresolved site is a `blocked` gap, never an inline substitute read, and a failed read is never `no_match`.
5. **Interpret with traceable evidence.** Verify actual targets, passages, locators and revisions; keep
   facts, agreement, inference and uncertainty apart. Retain contradictions and material gaps. Never resolve
   an unanswered question or widen a source category or account by assumption.
6. **Reconcile late shared evidence.** Read relevant contributions again before returning; report consumed
   IDs and new references for affected branches. Unread relevant material keeps coverage incomplete.
   Selected independent lookups may run concurrently within the caller's limits; dependencies stay ordered.
7. **Validate and return.** Apply the Spike receipt contract at admission, recovered reuse and final
   accounting, then return to the recorded immediate caller with the original chain preserved.

### Combined chat and email assignments

`source: chat` or `source: email` selects one channel. An omitted `source` means the combined chat + email
contract and needs explicit authorization for both channels. The combined result is one outer
communications result plus separate `channels.chat` and `channels.email` receipts; the outer result keeps
the exact `spikeId`, `runId`, `inputRevision`, `branch: communications`, `topic` and `scopeFingerprint`, and
each channel validates against that same assignment with its own searched scope, state, sources, findings,
gaps, consumed contribution IDs and original check time. `no_match` for combined coverage needs valid,
complete empty-search evidence in both channels; a finding in one channel with the other's gap is `partial`.
An unavailable half is never turned into an empty search.

**Known gap:** the pinned combined merge drops the Spike identity extension and fails Spike receipt
validation. Until a compatible binding is verified, combined dispatch returns `blocked`; independently
authorized single-channel assignments stay valid and keep full receipt validation.

## Effects and completion

This Skill writes nothing: no research records, issues, labels, status or body changes, messages, experiments, PoC, approvals or Delivery. The immediate caller accepts the result once and persists anything it keeps through Publisher under its own authority. The Spike caller owns reconciliation, contribution publication, durable checkpoints and
synthesis; an unrelated source result never discharges a missing Designer, QA or Dev contribution.

Completion is an identity-matched, source-backed receipt accepted by the immediate caller, with material
gaps still explicit: attributable statements and locators, the actual selected-channel coverage, document candidates without inferred contents, contradictions and independent missing-source outcomes.

## Recovery

Do not repeat a confirmed read or result because a callback was lost: match operation, exact payload and current source revisions first; a changed payload needs new reconciliation. Keep invalid prior evidence for diagnosis but outside completed coverage, and preserve unaffected receipts with their original check times. A same contribution ID with different content is a conflict, not an overwrite: preserve diagnostics and return the affected gap. On budget exhaustion or cancellation return partial evidence, actual attempts, remaining budget and the smallest next action and owner. Retry only when the caller explicitly authorizes a bounded retry; no automatic extra calls, budget or compute upgrade. Escalate conflicting evidence, missing source, authority or binding, or exhausted budget to the immediate caller and PO Researcher; at most one bounded reassignment after explicit caller authorization.

## Communication Ticket

Card is this Skill's reusable input/output contract; callers pin its current revision on
each request. The caller owns the preset and its instance values.

**IN.** `schemaVersion` · `initiator {kind, ref, revision}` · `preset {ref, revision}`
· `target {skill, revision, owner, specialization, bindingRevision}`
· `correlation {operationId, requestId, upstreamRequestId, runId, stepId}` · `originalCaller`
· `immediateCaller` · `replyTo` · `profile` · `taskCase: source-spike` · `investigationContext` · `spikeId`
· `inputRevision` · `topic` · `scopeFingerprint` · `topicBrief {text, sources}`
· `sourceScope {category: communications, selectors, permittedAccounts, revisions, bounds}` · `source` (chat, email or null)
· `authority {readOnly: true, source, permittedEffects, holds}`
· `limits {maxReads, maxAttempts, timeoutMs, concurrency, remaining}` · `shared` · `prior` · `requests`
· `acquisitionBinding {strategy, sourceRevisions, readerOwner, skillRef, site, policyRevision}`
· `compute {requestedModelClass, requestedEffort, effectiveBinding, budget}`
· `callback {required, accepted, blocked, unexpected, deadline}`.

**OUT.** Echoed `correlation`, `target` and `inputRevision` · `outcome` · `result` (null when no actual
result exists) with `spikeId`, `runId`, `inputRevision`, `branch: communications`, `topic`,
`scopeFingerprint`, `searchedScope`, `state` (found, no_match, unavailable, blocked), `sources`, `findings`,
`priorityEvidence`, `gaps`, `checkedAt`, `consumedContributionIds`, `channels` (combined only) · `contributions`
· `requestOutcomes` (each fulfilled fingerprint with its matching `checkedAt` and a verified `reference` or
exact `searchedScope`) · `runtime {requested, observed}` (observed null when unknown)
· `recovery / nextAction`. A source has `reference`, `verifiedTarget` (verified passage, anchor or exact locating phrase), `kind`, `checkedAt` and explicit `uncertainty`; a link alone is not verification. A gap has `topicOrItem`, `expectedMaterial`, `checkedScope`, `sourceReferences`, `observation`, `uncertainty`, `suggestedFollowUp` and, only when verified, `resolvedBy`. `found` needs verified sources and findings; `no_match` needs actual complete search evidence for the checked scope (never global absence); `unavailable` and `blocked` need explicit gaps. Outer outcomes `completed`, `partial`, `blocked`, `unavailable`, `failed` and `cancelled` stay separate from `result.state`; only the caller records a missing response, from actual attempt evidence.

**Request.** The card carries the invocation extension: initiator kind (Flow or Assistant), initiator reference and revision, target Skill and its revision, receiving owner, caller-owned preset reference and revision, plus request/upstream identity, urgency (or unknown), loop state, IN and the callback route. The same request ID is kept across retries; the same identity with a changed payload is a conflict, not a retry.

**Callback.** The caller predeclares the accepted, blocked and unexpected branches and the return destination. The owner returns outcome, values (the OUT above), evidence and source links, error or uncertainty, and a recommended next action and owner, correlated to the request ID with the upstream chain and remaining loop state. Delivery, acknowledgement, acceptance and continuation are separate receipts; a duplicate with matching identity and payload returns the saved disposition. Accepted: the caller validates identity, receipt and material coverage and continues only the
already-authorized Investigation step. Partial, blocked or unavailable: usable observations and the exact
missing source, binding or decision with its owner. Failed, cancelled, stale or unexpected: actual attempts
and checkpoint; the caller reconciles before any authorized retry. No result closes the Spike, approves a
PoC or changes a board field.

## Metadata

| Setting | Value |
| --- | --- |
| compute | judgment |
| Work class / level | L3 `judgment`; delegated runtime, owner execution must be observable and bounded |
| Requested model / effort | `advanced` / `high` (owner default); a concrete model comes only from the selected deployment mapping |
| Overrides | Explicit scoped owner or project override meeting the capability and effort floor; never a silent downgrade or upgrade |
| Limits | Caller supplies positive finite reads, attempts, time/wait, concurrency and turn/token limits; tighter runtime caps apply; unset limits block dispatch |
| Escalation | Zero automatic upgrades or extra calls; at most one bounded reassignment after explicit caller authorization |
| Validation | Not tested |
