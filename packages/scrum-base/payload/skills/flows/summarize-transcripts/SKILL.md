---
name: summarize-transcripts
description: Discovery Flow that selects and claims eligible meeting transcripts through the profile's selection binding (default: the board queue) and sends each one on its own Notes card to Meeting Coordinator, then accepts the verified Notes result. Run on a manual request or the configured trigger of an installed profile variant.
---

# Discovery · Summarize Transcripts

Executor: Meeting Coordinator

## Purpose and trigger

Every eligible meeting transcript becomes verified, source-linked Meeting Notes
ready for human review. The Flow owns context selection, the claim, the
ticket preset, return acceptance and launch configuration; Meeting Coordinator
executes its owned Skill
[discovery-meeting-notes-process](../../meetings/discovery-meeting-notes-process/SKILL.md).

**Trigger:** an explicitly requested bounded pass, or the enabled configured trigger
of exactly one installed profile variant (an alternative binding, never parallel
calls; inheritance alone creates no extra invocation). The interval is a deployment
setting; the recorded family schedule stays paused and this definition registers
nothing (`register: false`).

**Non-goals:** no meeting preparation, transcript import, action execution or
Process Meeting Notes
run; each needs its own admitted input and separate authorized invocation. The
callback starts no downstream Flow and no escalation.

## Inputs and participants

**Context selection** (the profile's selection binding):

**Profile selection binding.** Selection, eligibility, claim and completion states are a binding the launching profile variant declares. The stage values in this section are the process-neutral default, used only when no profile declares a binding. A variant may replace the selection (for example `process/…` labels, Status or a named item), the claim and the completion state, provided it keeps this Flow's integrity checks: the exact item, no duplicates, a claim recorded before dispatch and read-back of every write. A process profile never has to use a Cadence stage (the Project "Flow" field). A declared binding that is missing or unverified blocks selection; it is never guessed.

| Field or rule | Selection behavior |
| --- | --- |
| Source | An issue on the board the profile's binding names, with a readable transcript and a stable source reference. |
| State | Issue open; project item unarchived. |
| Flow / Status | Default `Meeting Transcript` / `Ready`. The selection step claims the item and verifies `In Progress` before dispatch. Meeting Coordinator never claims queue items. |
| Issue Type | Expected content: Transcript; the exact Transcript option is not required. The selector never selects the configured record Issue Type (`record_issue_type`). In the unscheduled-horizon window (`unscheduled_window`) it also excludes Epics. |
| Labels | None required. |
| Backlog Window | Must be nonempty. The unscheduled-horizon window (`unscheduled_window`) uses the batch rule below; other populated windows qualify directly. No iteration or work-stream value is required. |
| Order | Ascending numeric `Order`, unranked last; ties by issue URL or item ID. |
| Skill input | One transcript issue per card. |

**Batch rule.** For the unscheduled-horizon window (`unscheduled_window`), inspect
the first **15** ordered work items across flows. If the first transcript match is in
positions **1–11**, select up to **5 matching issues** from those 15. If the first
match is later, defer that window. Matches in other populated windows are added
separately. Five is an issue limit for the `unscheduled_window` branch; the selector
sets no per-pass file cap or overall five-issue cap. An empty or deferred selection
ends the pass.

**Bindings.** The selected profile supplies the option names for
`record_issue_type` and `unscheduled_window`. They apply to the default selection. A profile variant that declares its own
selection binding (for example configured meeting sources or a named transcript)
replaces the default rules above under the integrity checks stated there and may leave
these names unused. A missing binding blocks selection; it is never guessed.

**Participants:**

| Participant | Role |
| --- | --- |
| The resolved profile variant | Initiator (kind `Flow`); selects, claims, fills and accepts. |
| Meeting Coordinator | Receives each card and executes; dispatches Source Reader, the four researchers, Publisher and conditional classification through its own presets. |
| The profile's separately authorized Notes-issue/source-status adapter | Decides the move of an accepted source to the default completion state `Meeting Transcript / Done`; Publisher writes it on that request and reads it back, when no profile declares another completion state. Its absence returns blocked. |
| Human reviewer (Product Owner) | Reviews the saved Notes and proposed actions after the pass. |

## Caller-owned Notes ticket preset

Preset `summarize-transcripts.flow.184.entry.v1` on card

| Preset field | Fixed value or runtime fill-in |
| --- | --- |
| Identity | Initiator kind `Flow`, initiator the resolved variant; stable request/upstream IDs and run/step; retries keep the same identity. |
| Recipient / target | Meeting Coordinator / `discovery-meeting-notes-process`; pin Flow/preset, Skill and contract revisions (ordinary runs use the adopted release; an evaluation pins its candidate). |
| Input selection | Transcript reference and revision, confirmed input kind, meeting/context/occurrence identity, date/cadence or an explicitly authorized communications interval; selection evidence and the claim (`selection_evidence_ref`). |
| Prior work | Current Notes identity/revision and annotations, full unresolved-action lineage, saved research record or verified first-run absence; pass checkpoint. |
| Scope and authority | Permitted backlog, documentation, history, chat and mail sources; Notes destinations and authority. No tracker action or follow-up execution is granted. |
| Bindings | Verified Source Reader, the four owner-mediated research routes, Publisher persistence and, only for a proposed backlog action, profile-selected classification. Concrete presets live with Meeting Coordinator; an unverified binding blocks dispatch. |
| Bounds | Finite overall and branch budgets, pickup and active-work caps, attempt cap and used count, missing-branch action, stop condition, fallback owner. |
| Return route | Reply required to this invocation's exact destination; persist address, correlation, original return chain, blocked step and checkpoint before handoff. |
| Expected output | Complete OUT: Notes with save readback, four research dispositions, proposals and action lineage, handoff evidence, uncertainty, partial effects, remaining bounds, next owner. |

## Steps and handoffs

| Step | Actor / Skill | Inputs | Outputs | Next condition |
| --- | --- | --- | --- | --- |
| 1 Reconcile | Flow | Existing claims, saved checkpoint | Resumed pass or fresh pass | Always first |
| 2 Select and claim | Flow (context selection above) | Profile selection binding | Ordered transcripts, each claimed `In Progress` and verified | Empty or deferred → end pass |
| 3 Fill card | Flow, preset above | One claimed transcript, prior work, scope, bindings, bounds | Filled card + attached transcript issue (and current Notes, action lineage, research record when they exist) | Card complete |
| 4 Delegate | Meeting Coordinator → `discovery-meeting-notes-process` | Card + inputs | OUT, or `invalid_input:<reason>` untouched | One card per transcript |
| 5 Accept | Flow | Correlated OUT | Accepted, partial, blocked, failed or cancelled disposition | Acknowledgement, execution and acceptance recorded separately |
| 6 Complete source | Publisher, on the request of the profile's adapter (separately authorized) | Accepted OUT | Source at the declared completion state (default `Meeting Transcript / Done`) with readback | Only after acceptance; absent adapter for a declared write → blocked |
| 7 Save | Flow | Outcome per transcript | Saved outcome and resume point | Fresh eligibility is read on the next trigger |

Cards are independent: one transcript's failure does not stop the others within the
pass bounds. Inside step 4 Meeting Coordinator joins all four research branches;
a missing response is incomplete coverage, not success.

**Question routing.** Use
with the selected profile: the variant declares either the meeting route (respondent
and nearest suitable calendar occurrence, alternatives and verified agenda links)
or the domain route (information needed, affected domains, known facts, domain
owner/Product Owner/Gardener; no meeting or calendar by default). Question identity
and source links are preserved.

## Completion and verification

Accept only a correlated result whose source, scope, revisions, four branch
dispositions and Notes readback check out. Accepted: verified Notes and complete
OUT; the source reaches its declared completion state (default
`Meeting Transcript / Done`) only as a request from the authorized adapter to Publisher, with readback.
Partial, blocked, failed or cancelled: keep effects, checkpoint, next owner and wake
condition; never report Done. Definition readiness is not live execution: runtime
adoption of the Meeting Coordinator ownership, the researcher hierarchy and the profile's
adapter need their own evidence.

## Recovery

- A tick resumes the saved pass; overlapping triggers reconcile the same request
  and claims. No missed-tick catch-up is established.
- Failed, cancelled or uncertain delivery is reconciled against actual state before
  any permitted retry; replays keep the request identity and reuse the saved result.
- Partial or blocked results keep their receipts, missing evidence, next owner and
  wake event; only independent authorized work continues.
- `invalid_input:<reason>` returns the transcript untouched; the Flow records the
  reason with its checkpoint and never reports Done.

## Launch configuration

| Setting | Binding |
| --- | --- |
| Start system | The installed profile's variant: by start-system only when that profile's Runtime Operator addition registers it; otherwise a manual request through its Gardener. Variants reference this definition, never the reverse. |
| Family | This Flow, `register: false`; skill. |
| Schedule | Each variant reads its own `Loop Interval` (minutes); variant schedules are configured `PAUSED`. |
| Limits | Profile/deployment pickup and active bounds plus the Skill's own branch bounds. |
| Known binding gaps | The profile's Notes-issue/source-status adapter; canonical CRLF re-entry correction; runtime adoption of Meeting Coordinator and the researcher hierarchy. |

## Metadata

| Setting | Value |
| --- | --- |
| compute | mechanical |
