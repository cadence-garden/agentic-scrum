---
name: discovery-meeting-script-process
description: Import one ready meeting transcript verbatim from its exact configured source into the meeting's preparation document as a transcript child, with provenance and SHA-256, without producing Notes. Selected only by a direct authorized import request to Meeting Coordinator.
---

# Import one verbatim transcript

Owner: Meeting Coordinator

Copy one ready transcript verbatim from its exact configured source into the
matching preparation document's transcript child, keeping raw text, provenance and
hash, so that a later, separately invoked Notes run works from the real text.
**This Skill does only the mechanical import of the one named transcript:** it never
searches for a meeting, browses unrelated folders, guesses a parent, synthesizes
Notes, creates actions, notifies attendees, changes the source or installs a schedule.

**Callers:** Meeting Coordinator on a direct authorized request (preset
`import-transcript-direct-v1`), including a manual request routed by the Gardener
(provenance). No Flow calls it; neither Notes
([discovery-meeting-notes-process](../discovery-meeting-notes-process/SKILL.md)) nor a
profile's meeting preparation ever chains it automatically. A configured timer, if
ever authorized, would trigger Meeting Coordinator, which fills the same card; a
timer grants no authority.

## Inputs and prerequisites

One filled card
with the meeting identity, configured source route and existing preparation document.

| Field | Requirement |
| --- | --- |
| `projectId`, `contextId`, `occurrenceId` | Exact meeting identity; never guessed from a title or date. |
| `route` | Confirmed route reference and revision. |
| `sourceAccount`, `sourceLocation`, `sourceSelector` | Exact configured source. |
| `sourcePermission` | Read authority for that source. |
| `preparationParent` | Existing preparation document (reference, revision): a resolved destination, not approval to edit its body or other children. |
| `destination` | Transcript-child identity, destination, provider, account, expected revision (or null) and binding. |
| `format` | Fixed `verbatim-text`; another format needs a reviewed lossless adapter. |
| `readerBinding` | Source Reader executing on card. |
| `persistence` | Publisher site `import.transcript`, binding (executing on card), authority, lease or CAS, readback. |
| `previousChild`, `expectedSourceRevision` | Existing child (or null) and expected source revision, for safe re-entry. |
| `return_destination`, `provenance`, `bounds` | Immediate caller and allowed continuation; initiator kind and reference (a manual request through the Gardener); finite budget, attempt cap, stop condition, fallback owner. |

## Procedure

1. **Validate input integrity, and nothing else.** Identity, route, parent and
   destination present and resolvable; format `verbatim-text`; reader and Publisher
   bindings supplied; no other import run has claimed the child. Invalid items
   return untouched: `invalid_input:route_unresolved`, `invalid_input:no_parent`,
   `invalid_input:format`, `invalid_input:claimed`.
2. **Acquire.** Fill `import-transcript-read-v1` and send it to Source Reader at
   `import.transcript` with the exact configured selectors. Require one final
   transcript matching the exact meeting. No ready recording is `waiting-source`;
   failed access, incomplete lookup, ambiguity and a mismatched occurrence are
   distinct `blocked` results. A provider's generated summary is never relabelled a
   raw transcript.
3. **Accept** the raw bytes with source reference, canonical identity, revision and
   SHA-256. Keep all text, including off-agenda topics. Never delete, move, rename
   or edit the source.
4. **Persist.** Fill `import-transcript-persist-v1` and send it to Publisher at
   `import.transcript`: save only the transcript child under the preparation parent,
   keeping the parent body and the Notes sibling. Re-entry reuses the same child.
5. **Verify and return** identity, content, provenance and parent readback, or
   `waiting-source`, the exact gap, or an uncertain receipt.

| Action | Receiving owner → Skill | Card · caller preset | When |
| --- | --- | --- | --- |
| Transcript acquisition | Source Reader → source-read | `import-transcript-read-v1` | Step 2 |
| Transcript-child save | Publisher → document-persist | `import-transcript-persist-v1` | Step 4 |

## Effects and completion

One transcript child, written only by Publisher. The source, the preparation-parent
body and the Notes sibling stay unchanged. `saved` alone may claim complete
content, provenance and parent readback. No Notes, actions, notifications or
schedules. A Notes run on the imported transcript is a separate invocation.

## Recovery

- `waiting-source` means a complete supported lookup found no ready recording, not
  failed access; keep the checkpoint.
- A changed source or a human-edited child needs an explicit revision-preserving
  decision; never overwrite it.
- After a lost response, read back the same identity before any retry; no blind
  overwrite or duplicate child.
- Missing Source Reader or Publisher dispatch returns a gap; no inline helper
  substitutes for either call.

## Communication Ticket

Card,
typed pair v1. The Skill owns the template; Meeting Coordinator owns
`import-transcript-direct-v1`. No Flow preset exists.

| Part | Fields |
| --- | --- |
| IN | `projectId`, `contextId`, `occurrenceId`, `route`, `sourceAccount`, `sourceLocation`, `sourceSelector`, `sourcePermission`, `preparationParent`, `destination`, `format`, `readerBinding`, `persistence`, `previousChild`, `expectedSourceRevision` |
| OUT | `outcome` (`saved`, `waiting-source`, `blocked`, `partial`, `uncertain`, `failed`, `cancelled`) · `transcriptChild` · `preparationParent` · `sourceReference` · `canonicalSourceIdentity` · `sourceRevision` · `sha256` · `format` · `acquisitionReceipt` · `saveReadbackReceipts` · `rawContentRetained` (true) · `sourceMutated` (false) · `notesProduced` (false) · `invalid[]` |
| Request | `requestId`, `upstreamRequestId`, `operationId`, `runId`, `step`, `initiatorKind`, `initiator`, `originalCaller`, `immediateCaller`, `returnDestination`, `preset`, `sourceRevisions`, `profile`, `objective`, `authority`, `allowedEffects`, `limits`, `callback`, `replyRequired`, `checkpoint`, `urgency`, `emergencyAuthority` |
| Callback | `requestId`, `operationId`, `runId`, `skillRevision`, `inputRevisions`, `evidence`, `uncertainEffects`, `remainingWork`, `nextOwner`, `wakeCondition`, `recommendation`, `deliveryId`, `checkpoint`; duplicates reuse the saved result |

## Metadata

| Setting | Contract |
| --- | --- |
| compute | mechanical |
| Batch | One transcript per card. |
| Escalation | None automatic; conflicts, missing access or exhausted bounds return to the caller. |
| Readiness | Definition only; no observed dispatch. |
