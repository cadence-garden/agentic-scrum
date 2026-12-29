---
name: discovery-po-meeting-assessment-create
description: Reconcile one meeting's transcript, topic draft and four research dispositions into one readable Meeting Notes document, preserving human edits, decisions and unresolved actions, and hand it to Publisher for the requested save. Selected by Meeting Coordinator inside the Notes Skill, or for one scoped manual assessment.
---

# Create source-linked Meeting Notes

Owner: Meeting Coordinator · Ticket: [ticket.md](ticket.md)

Reconcile the supplied transcript, topic draft and research into one readable Notes
document; return verified save evidence or a recoverable draft and the exact gap.
**This Skill does only synthesis and the requested Notes save:** selection, ordering
and scheduling belong to the caller. Product Owner
keeps product policy and final acceptance.

**Callers:** Meeting Coordinator while executing
[discovery-meeting-notes-process](../discovery-meeting-notes-process/SKILL.md)
(same owner, preset `notes-assessment-v1`, returns to the suspended checkpoint);
an Assistant that received a manual one-time request through the Gardener
(provenance). No Flow calls it directly; Flows reach it only.

## Inputs and prerequisites

One filled card
sent to Meeting Coordinator with the transcript, topic draft, research dispositions
and current Notes (or verified absence) attached.

| Field | Requirement |
| --- | --- |
| `meetingId`, `transcript` | Stable meeting identity; usable actual transcript (reference, revision). |
| `topicDraft` | Source-linked topic draft (reference, revision). |
| `research` | Exactly one disposition for each of backlog, documentation, history and communications, including explicit gaps. |
| `priorNotes`, `verifiedFirstRunAbsence` | Current Notes and revision, or null with a verified first-run absence. Unreadable is not absent. |
| `humanAnnotations`, `actions` | Prior annotations, holds and the full unresolved-action lineage. |
| `destination`, `persistence` | Exact requested destination with save authority and Publisher binding, or null only for the explicit draft-only case. |
| `selectedNotesTemplate`, `recordContract` | Notes layout and record contract in force (reference, revision). |

Plus the shared envelope with finite limits (`timeoutMs`, `maxAttempts`,
`requestedTokens`, `stopCondition`, `fallbackOwner`) and the return route. Missing
limits stop dispatch.

## Procedure

1. **Validate input integrity, and nothing else.** The card is complete; the
   transcript exists, is readable and is an actual transcript; the delivered records
   are not claimed by another run. Return invalid input untouched as
   `invalid_input:<reason>`.
2. **Recover.** Read the latest Notes revision, human annotations and action lineage.
   An unreadable existing document blocks replacement; first-run absence must be
   verified. Never create a duplicate to bypass recovery.
3. **Reconcile.** One source-linked block per topic. Decisions, suggestions,
   conflicting interpretations and material gaps stay distinct; suggestions are
   never reclassified as agreements. Use sourced comparable priority, otherwise
   first-mention order. Do not claim a missing response was a search.
4. **Carry actions.** Every unresolved action keeps its origin, original annotation
   and hold; only evidenced completion or explicit dismissal removes it, with that
   evidence kept. Suggested respondents are recommendations, not assignment, and
   are named by tracker tag only, never with a role label.
   Questions follow the selected profile's declared route under
   question routing;
   a linked-issue summary is proposed as a Next Step, never executed.
5. **Repeat runs.** Read the latest revision, preserve human edits, apply only
   reconciled deltas with stable contribution IDs; a changed topic gets a short
   `Run #N` subsection, unchanged topics and recovered saves get nothing.
6. **Freeze and hand to Publisher.** Freeze the accepted bytes and current revision;
   fill `notes-document-persist-v1` and send it to Publisher at `notes.document`.
   Without a destination, return the supported draft and the save gap.
7. **Read back and return** identity, revision and content; return the OUT.

| Action | Receiving owner → Skill | Card · caller preset | When |
| --- | --- | --- | --- |
| Notes save at `notes.document` | Publisher → document-persist | `notes-document-persist-v1` | Step 6, each accepted save |

### Notes layout

Use the consumer-selected template when it keeps these semantics; omit empty
decorative sections, keep material gaps visible.

```markdown
# Meeting Notes — [meeting title]
[Date or unknown] · [Source transcript](verified reference)

## Summary
[Key decisions, consequences and material uncertainty.]

## Topics
### [Topic]
[Discussion and implications; decision distinct from suggestion.]
[Backlog item](verified reference) · [Source passage](verified reference)
**Decision:** [only what the conversation supports]
**Open question:** [question] (recommended: [role])
**Coverage gap:** [observed cause, checked scope, next step]
#### Run
[Only a changed finding, correction or coverage, with the superseded claim named.]

## Proposed actions for review
| Action | Target/outcome | Evidence | Assignment | Approval/hold |

## Unresolved action items — [total]
| Action | Origin/date and age | Owner | Human annotation | Remaining uncertainty |

## Research coverage
[Concise material gaps, actual scope, reused check dates, missing responses.]
```

Topic references without anchors use a verified document link and a short exact
locating phrase. Link the immediately previous relevant Notes; deep history stays
in evidence. Reviewer replies use one attributed treatment next to the preserved
request; quoted source content is never formatted as a command.

## Effects and completion

The only effect is the requested Notes save, made by Publisher. No commit or push,
tracker comment, issue creation, email, follow-up execution or approval. The
request authorizes this save only, never another document or destination. Complete
means `saved` with document identity, revision and content readback, all four
dispositions accounted and `humanApprovalGranted` false. A saved draft is not
human approval.

## Recovery

- A missing destination returns `draft_only` with the save gap; failed existing-Notes
  access blocks replacement.
- An uncertain write is reconciled by reading back the same identity before any
  retry; never a blind overwrite or second document.
- A concurrent modification requires reread and reconciliation.
- Keep partial and failed evidence, unrelated concurrent work and the checkpoint;
  escalation is never automatic.

## Communication Ticket

Card,
typed pair v1 (`owner` Meeting Coordinator, `skill` this Skill). The Skill owns the
template; the caller owns the preset (`notes-assessment-v1` on Meeting Coordinator).

| Part | Fields |
| --- | --- |
| IN | `meetingId`, `transcript`, `topicDraft`, `research`, `priorNotes`, `verifiedFirstRunAbsence`, `humanAnnotations`, `actions`, `destination`, `persistence`, `selectedNotesTemplate`, `recordContract` |
| OUT | `outcome` (`saved`, `draft_only`, `partial`, `blocked`, `failed`, `cancelled`) · `notesContent` · `document` · `research` · `unresolvedActions` · `proposedActionHandoff` · `saveStatus` (`not_attempted`, `saved_readback`, `partial`, `blocked`, `failed`, `uncertain`) · `saveReceipts` · `recoverableDraft` · `humanApprovalGranted` (always false) · `externalEffects` |
| Request | `requestId`, `upstreamRequestId`, `operationId`, `runId`, `step`, `initiatorKind` (`Flow` or `Assistant`), `initiator`, `originalCaller`, `immediateCaller`, `returnDestination`, `preset`, `sourceRevisions`, `profile`, `objective`, `authority`, `allowedEffects`, `limits`, `callback`, `replyRequired`, `checkpoint`, `urgency`, `emergencyAuthority` |
| Callback | `requestId`, `operationId`, `runId`, `skillRevision`, `inputRevisions`, `evidence`, `uncertainEffects`, `remainingWork`, `nextOwner`, `wakeCondition`, `recommendation`, `deliveryId`, `checkpoint`; duplicates reuse the saved result |

## Metadata

| Setting | Contract |
| --- | --- |
| compute | judgment |
| Bounds | Caller-supplied finite time, token, attempt cap, stop condition and fallback owner. |
| Escalation | None automatic; conflicts, missing access or authority return to the caller. |
| Readiness | Definition only; no observed dispatch. |
