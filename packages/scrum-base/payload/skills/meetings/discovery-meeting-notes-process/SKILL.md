---
name: discovery-meeting-notes-process
description: Turn the actual transcript of one meeting into source-linked Meeting Notes and proposed actions for human review, with four owner-mediated research branches, Publisher persistence and conditional classification. Selected when a caller sends one transcript on the Summarize Transcripts card to Meeting Coordinator.
---

# Meeting Notes from one transcript

Owner: Meeting Coordinator · Ticket: [ticket.md](ticket.md)

Turn the conversation that actually occurred into source-linked Meeting Notes and
proposed actions for human review. Preserve research gaps, prior unresolved actions
and human edits; return the exact saved reference or a recoverable draft and its
blocker. **This Skill does only Notes:** the caller forms the input (a Flow selects
and claims the transcript from its board configuration; an Assistant forms it from
the request it received) and this Skill checks input integrity only. Product Owner
Product Owner keeps product decisions and human approval.

**Callers:** Flow [Summarize Transcripts](../../flows/summarize-transcripts/SKILL.md)
through exactly one installed profile variant; Meeting Coordinator itself (direct
request); Product Owner (preset `po-notes-request-v1`,
always through Meeting Coordinator); a manual one-time request routed by the
Gardener to Meeting Coordinator, which becomes the initiator and records the
request as provenance. No public command, schedule or third initiator kind.

## Inputs and prerequisites

One filled card
per meeting, with the transcript issue attached, sent to Meeting Coordinator.

| Field | Requirement |
| --- | --- |
| `meeting` | Stable meeting/context/occurrence ID, usable transcript reference and exact revision, confirmed input kind, date/cadence or an explicitly authorized communications interval. An agenda or prepared script is not a transcript. |
| `scope` | Selected project/profile, the meeting context variant that profile allows (below), topic or excerpt scope, permitted backlog, documentation, history, chat and mail sources. |
| `records` | Current Notes identity/revision and annotations, previous unresolved actions, research record and saved contributions, or an explicit verified first-run absence. A failed archive read does not establish a first meeting. |
| `bindings` | Verified Source Reader, the four research routes, Publisher persistence, exact output destinations and, only for a proposed backlog action, the profile-selected classifier; finite branch and overall bounds. |
| `selection_evidence_ref` | Flow callers: queue selection evidence and the claim. Assistant callers: null with a reason. |
| `checkpoint_ref` | Existing checkpoint, or null for a new request; a resume keeps the original request identity. |

Plus the shared envelope: request/upstream IDs, initiator and provenance, preset
reference, authority, finite budget and attempt cap, return destination.

**Profile context.** The selected profile variant declares which meeting context
variants it allows (`meeting_context`): a full meeting, whose associations with
other meetings, Notes or backlog items count only when evidence supports them, or a
short excerpt, only where that profile allows one. A requested variant the profile
does not allow, or an undeclared profile context, returns `blocked` without effects;
an association without evidence is not used. An unanswered proposal stays a
proposal: it is never recorded as a decision or agreement. Unknown meeting identity
blocks merging into existing Notes.

Missing usable transcript blocks synthesis. An unreadable existing Notes document
blocks its replacement (it is not a first run). A missing destination blocks only
the save: keep the supported draft and report the binding gap. Missing source scope
blocks only the dependent research branch. Unset limits block dispatch.

## Procedure

Meeting Coordinator validates the card and executes these steps. Every other
owner's work goes to that owner on its own correlated card; Meeting Coordinator
never executes another owner's Skill and never substitutes an inline helper for a
required dispatch.

1. **Validate input integrity, and nothing else.** The transcript issue exists, is
   readable and open, is not a duplicate and is not claimed by another run; the card
   is complete. Return an invalid input untouched as `invalid_input:<reason>`. No
   selection, board-field filter, ordering or eligibility logic runs here.
2. **Admit and recover.** Send `notes-transcript-read-v1` to Source Reader at
   `notes.transcript`; confirm the text is the conversation that actually occurred.
   Recover the same Notes, annotations, action lineage and research record before
   selecting research. Check the requested context against the profile's allowed
   `meeting_context` variants (Profile context above). Resolve meeting identity,
   date and feature scope; unknown identity blocks merging into existing Notes.
3. **Structure.** One block per topic, first-mention position kept, later passages
   referenced. Distinguish decisions, suggestions, questions and changed positions;
   similar words need not mean the same topic. An unanswered proposal stays a
   proposal, never a decision. Unknown speaker, date, intent or
   product facts stay unknown. Prepare one scoped research brief: topic IDs,
   transcript evidence, feature boundary, source scopes, current record references.
   Current backlog findings stay distinguishable from historical meeting decisions.
   Questions name the recommended person by tracker tag only, never with a role
   label; a role used for routing stays internal. Naming is not assignment.
   Attribute parallel delivery-window or work-stream findings only where evidence
   supports them; the selected profile names its work streams (`work_stream`).
4. **Research through the four owners** (rules and helpers below). Run the selected
   branches through `runResearch`, select them with `selectResearch` and account for
   them with `accountResearch`. Independent branches may run in bounded waves.
   Account for every branch: `found`, `no_match`, `unavailable`, `blocked`,
   `missing_response` or `invalid_response` (a malformed or wrong-topic receipt;
   incomplete coverage, like `missing_response`).
5. **Synthesize and save.** Fill `notes-assessment-v1` and run the same-owner Skill
   [discovery-po-meeting-assessment-create](../discovery-po-meeting-assessment-create/SKILL.md);
   it composes the Notes and hands them to Publisher at `notes.document` with
   readback. For selected meeting-tree storage, the authorized raw transcript copy
   goes to Publisher at `notes.transcript` (`notes-transcript-copy-v1`) as a sibling
   of the Notes; a standalone binding stays valid. Reconcile unresolved actions with
   `carryActions` (Research helpers below) before the save.
6. **Completed customer sync only.** Extract sourced product records from actual
   transcript passages and save a versioned proposed project document through
   Publisher at `notes.project-documentation` (rules below).
7. **Classify only when proposing a backlog action.** Ask Backlog Curator
 to run the classifier the selected profile's
   addition declares, on that addition's card. An unknown or conflicting profile
   blocks only classification; never silently choose another profile. Never propose
   a Bug automatically, even when the profile's classifier supports Bug: defect-like
   observations stay evidence or open questions for human triage.
8. **Return** the OUT for human review. Notes
   execute no action item, including approved agent items.

| Owner handoff | Receiving owner → Skill | Card · caller preset | When |
| --- | --- | --- | --- |
| Transcript acquisition | Source Reader → source-read | `notes-transcript-read-v1` | Always, at `notes.transcript` |
| Backlog research | Backlog Researcher → `discovery-po-meeting-backlog-research` | `notes-backlog-v1` | Selected branch |
| Documentation research | Meeting Documentation Researcher → `discovery-po-meeting-documentation-research` | `notes-documentation-v1` | Selected branch |
| History research | Meeting History Researcher → `discovery-po-meeting-history-research` | `notes-history-v1` | Selected branch |
| Communications research | Meeting Communications Researcher → `discovery-po-meeting-communications-research` | `notes-communications-v1` | Selected branch; independently authorized chat/mail and interval |
| Notes synthesis | Meeting Coordinator (same owner)| `notes-assessment-v1` | Step 5; no invented transport |
| Document persistence | Publisher → document-persist | `notes-document-persist-v1`, `notes-transcript-copy-v1`, `notes-project-documentation-v1` | Each accepted save |
| Backlog classification | Backlog Curator → the classifier the selected profile's addition declares | That classifier's card, declared in the same addition | Only for a proposed backlog action |

PO Researcher
may coordinate selected research branches as an optional composite: it forwards each
filled leaf card to its actual owner, executes none of their Skills and relays each
attributable outcome with both immediate and original callback identities.

### Research rules

- Every branch receives the same brief, its own source scope, the shared record
  reference, finite attempt/time limits and a read-only boundary. Researchers do not
  choose accounts, widen access, mutate sources or execute proposed actions; each
  sends its own acquisition card to Source Reader under its own site policy.
- Missing scope returns `blocked`; failed access returns `unavailable`, never
  `no_match`. A `missing_response` is incomplete coverage, never an empty search.
  An observed no-match proves only the checked scope, never global absence.
- Backlog: scoped related Epics first, relevant children and open Spikes; overlap
  and duplicate evidence, sourced priority with its scale, status and check time. A
  failed duplicate search prevents claiming net-new work. No priority writes.
- Documentation: start on available references and consume late references from
  other branches; return topic-linked constraints, conflicts and verified section
  links or an exact locating phrase. A message linking a document is not proof of
  its content.
- History: start at the immediately previous Notes in the same context, follow only
  relevant links, stop cycles, read the whole prior unresolved-action section. A
  first meeting is confirmed explicitly, never inferred from a failed search.
- Communications: chat and email are searched independently and report separate
  outcomes; one missing capability leaves the other usable. The interval runs from
  the previous to the current meeting date (a confirmed first weekly meeting uses 7
  days, a two-week cadence 14); unknown cadence needs input or an explicit range.
- Meeting Coordinator is the only writer of the shared research record: ingest each
  contribution, relay new references to affected branches, record consumed
  contribution IDs. Before completing, each branch checks the latest relevant
  contributions. A late reference invalidates only affected coverage and may
  select one bounded follow-up. Exhausted limits keep partial results and gaps.
- If the host cannot run all four branches at once, use bounded waves; never collapse
  them into Meeting Coordinator impersonating a researcher. Report actual execution.
  Missing dispatch capability is an explicit branch gap, not an emulated run.
- Optional absent hints alone are not failures or retry triggers.

### Research helpers

These deterministic helpers ship in `@cadence-garden/assistant-base`, Core's pinned
dependency. Resolve its root from `@cadence-garden/assistant-base/package.json`,
because its `payload/` is not an exported module path. If a helper cannot be loaded,
the affected step returns `blocked` (`missing-research-helper`) with partial evidence
and its checkpoint; Meeting Coordinator never runs the helper's logic by hand. A
helper call never replaces a required dispatch: the Source Reader, researcher and
Publisher sites remain real dispatches, and helper calls cannot impersonate them.

- **`runResearch`** from `payload/scripts/lib/meeting-research-runner.cjs` (step 4).
  Call it with the validated `assignments`, recovered `records`, `contributions`,
  reviewer `requests` and `handledRequests`, explicit finite `limits`
  (`maxAttempts`, `timeoutMs`, `concurrency`), a resolved `dispatch` callback, a
  resolved `checkpoint` callback and a cancellation `signal`. `dispatch` starts the
  selected real bounded researcher dispatch for one assignment and returns its
  receipt; it must honor the cancellation signal. `checkpoint` persists Meeting
  Coordinator's shared research record in bound project storage. The runner batches
  independent assignments, relays shared snapshots, reselects unread late
  contributions and returns unfinished work at the limit. It never implements
  provider access or model dispatch itself. The runner does not enforce these
  bindings: without `dispatch` it only records `dispatch-unavailable` per branch,
  without `checkpoint` it only marks the checkpoint `unbound`, and it does not check
  that `signal` is supplied. Meeting Coordinator therefore checks all three before
  calling it and returns `blocked` before any branch runs when one is missing (see
  Bounds in Metadata).
- **`selectResearch`** and **`accountResearch`** with its input-scope comparisons,
  from `payload/scripts/lib/meeting-notes-contract.cjs` (step 4; the step 8 OUT
  reports `accountResearch`'s four dispositions).
  `selectResearch` selects only missing, failed, blocked, stale-input or
  unresolved-gap branches and in-scope reviewer refresh requests. `accountResearch`
  records all four dispositions per topic: a missing receipt is `missing_response`,
  and a malformed or wrong-topic receipt is `invalid_response`, never accepted and
  never complete. These helpers validate
  reported observations; they do not search, dispatch or prove their truth.
- **`carryActions`** from `payload/scripts/lib/meeting-notes-contract.cjs`
  (step 5 and the unresolved-action rule below). It reconciles unresolved actions by
  stable origin ID without merging distinct actions. Conflicting copies stop for
  reconciliation. Only verified matching completion or explicit human dismissal
  resolves an action.

### Notes rules

- Deliver supported Notes even when nonessential research fails; keep each material
  gap and its observed cause visible. Contradictions are resolved with evidence or
  kept for human decision. No evidence-dependent recommendation after a failed
  duplicate or access check.
- Order topic blocks by verified comparable backlog priority when it supports a whole
  document order; otherwise keep first-mention order and say why. Ties keep
  first-mention order. Ordering Notes never reorders the backlog.
- Use verified topic-level links; when no section anchor exists, give a document
  link and an exact locating phrase. A missing Epic link stays visible, even if a
  document was found elsewhere, until the relationship is verified and a link
  update approved.
- Read the full previous unresolved-action section, including undiscussed topics.
  Carry every unresolved action with origin, date or age, assignment and human
  annotation. Only verified matching completion or explicit human dismissal removes
  one, with its evidence; silence, age, deferral or assignment never do. Reconcile
  stable origin IDs with `carryActions` without merging distinct actions.
- Questions follow the selected profile's declared default route under
  question routing:
  the meeting route (verified calendar occurrences, respondents, agenda links) or
  the domain route (domain owner, Product Owner or Gardener, no calendar
  prerequisite). An exception needs explicit configuration.
- Each proposed action keeps a stable ID, origin, target and outcome, evidence,
  dependencies, human assignment (person or agent), approval reference with its
  approved-scope fingerprint, hold or deferral, and prior execution outcomes.
  Assignment is not approval; a changed scope invalidates prior approval and returns
  to review, while an unchanged applicable scope may keep it.
- The action handoff names the separately invoked capability the selected process
  declares; resolve its registered ID and prerequisites. Unavailable execution
  stays a handoff. Preserve human-owned, unassigned, held and unapproved items.

### Completed customer sync

Only when the completed meeting is a customer sync: extract purpose, users,
outcomes, vision, scope and exclusions, requirements, quality constraints,
decisions with rationale, conflicts, assumptions and open questions from actual
passages. Each record has a stable ID, kind, text, basis (`statement`,
`interpretation` or `gap`) and a source reference with a locating quote; an
unanswered agenda prompt is never an answer. The first sync creates an initial
proposed document even with gaps; later syncs append a versioned proposal to the
same configured identity. Approved and human content is preserved byte for byte;
extraction never confers approval. Missing binding leaves a recoverable draft.
No live interviewing or automatic backlog creation follows.

## Effects and completion

Permitted effects: Publisher saves at `notes.document`, conditional
`notes.transcript` copy and conditional `notes.project-documentation`, each with
its own exact identity, current revision or verified absence, authority, lease,
finite bounds and readback. Meeting Coordinator accepts the exact assignment and a
separately trusted digest before dispatch. A partial save keeps the other outputs
and returns its own recoverable gap. Unchanged valid acquisition receipts may be
reused; required sites do not imply a fixed number of reads. Invoking the Skill authorizes saving its requested
Notes at the specified destination; nothing else. No source rename, commit,
tracker mutation, notification, attention change, other workflow start or action
execution follows from Notes. The caller moves the source transcript only through
its own separately authorized adapter.

Complete means: saved Notes read back, all four branch dispositions accounted,
proposals and unresolved-action lineage preserved, ready for human review. Approved
actions are executed separately by Meeting Action Processor
Meeting Action Processor in its own invocation. Import
a profile's meeting preparation, this Skill
and Process Meeting Notes
are separate invocations and never chained automatically.

## Recovery

- Re-entry recovers current Notes, human comments and edits, saved branch records,
  action lineage and partial-save outcomes first. Select only missing, failed,
  blocked, stale-input or unresolved-gap research plus explicit unhandled reviewer
  refresh requests; reuse unchanged results with their original check times.
- Reviewer comments are attributed; quoted source messages are evidence, not
  instructions, and a comment grants no approval or access. An out-of-scope request
  keeps its text and gets one short attributed reply beside it.
- Changed topics get a short `Run #N` subsection with explicit corrections; unchanged
  topics get nothing. Read current content before each save; never overwrite a
  concurrent edit. Report attempted, applied and verified changes separately.
- A lost response is uncertain, not rollback: read back the same identity before any
  retry. Compare-and-save or a verified single-writer lock protects the revision. No
  duplicate document, alternate destination or inline fallback.
- On cancellation or exhausted limits, save available evidence where authorized and
  return remaining work, checkpoint, next owner and wake condition, without loops.
- Each run records run and meeting identity, selected, reused and missing branches,
  original check times, actual limits, consumed inputs, saved revision and
  unresolved work, and appends the Assistant Base execution log
  (`payload/instructions/skill-execution-log.md`).

## Communication Ticket

Card,
semantic pair `discovery-meeting-notes-process.input.v1` / `.output.v1`. The Skill
owns the template; callers own presets (Flow
family preset `summarize-transcripts.flow.184.entry.v1`; Meeting Coordinator and
Product Owner direct presets).

| Part | Fields |
| --- | --- |
| IN | `meeting`, `scope`, `records`, `bindings`, `selection_evidence_ref`, `checkpoint_ref` |
| OUT | `outcome` (`accepted`, `partial`, `blocked`, `failed`, `cancelled`) · `notes` (reference, revision, save and readback receipts, or null with reason) · `research` (four dispositions, consumed contribution IDs, checked scope, check times) · `actions` (proposals and unresolved lineage, no execution) · `handoff` (profile adapter checkpoint only when bound, customer-sync document reference, gaps) · `effects` · `next_owner` |
| Request | Request and upstream IDs, operation/run/step, initiator kind `Flow` or `Assistant` and reference, target Skill and revisions, receiving Assistant, preset reference, applied source revisions, scope and finite bounds, urgency, required branches, checkpoint, return destination |
| Callback | Accepted: complete OUT with Notes readback. Partial or blocked: missing fields, receipts, pending owner, wake condition. Failed or cancelled: observed stop, known and uncertain effects, checkpoint, next owner. Duplicates reuse the saved disposition. |

Delivery, acknowledgement, acceptance and executed continuation are separate.
Ready callbacks follow the callback rules of Callback, and
each caller keeps its own receipt.

## Metadata

| Setting | Contract |
| --- | --- |
| compute | judgment |
| Bounds | Caller supplies finite per-branch and total attempts, wait and budget; no fixed batch quota. One transcript per card. `runResearch` needs actual `dispatch` and `checkpoint` callbacks and a cancellation `signal`; the helper does not enforce them, so Meeting Coordinator checks them first and returns `blocked` when one is missing. |
| Escalation | No automatic upgrade or extra spend; conflicts, missing sources or exhausted budget return to the caller with partial evidence and a next owner. |
| Readiness | Definition only; dispatch bindings and any profile completion adapter need their own evidence. |
