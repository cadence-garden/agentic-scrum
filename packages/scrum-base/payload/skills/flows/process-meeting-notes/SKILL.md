---
name: process-meeting-notes
description: Flow that selects one reviewed Meeting Notes item with human-approved actions through the profile's selection binding (default: the Meeting Notes / Ready queue), claims it, sends a filled Process Meeting Notes card to Meeting Action Processor, verifies the returned links and alone decides its completion (default Meeting Notes / Done). Runs on a manual request or the profile's configured trigger.
---

Owner: Flow (family; one installed profile variant per invocation)

# Discovery · Process Meeting Notes

## Purpose and trigger

Carry the actions a human approved in reviewed Meeting Notes to their proper owners
and close the Notes only when every required output is verified. The Flow owns
context selection, the claim, the card preset, return acceptance, the source
completion decision and launch configuration. [Meeting Action Processor](../../../agents/meeting-action-processor/core.md)
 executes its
owned Skill [process-approved-meeting-notes-actions](../../meetings/process-approved-meeting-notes-actions/SKILL.md)

**Trigger:** an explicitly requested bounded pass, or the configured trigger of the
installed profile variant (variant schedules are configured paused; the interval is
a deployment setting). Exactly one installed profile variant is resolved per
invocation: an alternative binding, not parallel calls. An empty or deferred
selection ends the pass.

**Non-goals:** no Notes synthesis (upstream Summarize Transcripts),
no approval on anyone's behalf, no investigation start (downstream Refine Spikes),
no direct writes.

## Inputs and participants

**Context selection (caller-owned; the profile's selection binding)**

**Profile selection binding.** Selection, eligibility, claim and completion states are a binding the launching profile variant declares. The stage values in this section are the process-neutral default, used only when no profile declares a binding. A variant may replace the selection (for example `process/…` labels, Status or a named item), the claim and the completion state, provided it keeps this Flow's integrity checks: the exact item, no duplicates, a claim recorded before dispatch and read-back of every write. A process profile never has to use a Cadence stage (the Project "Flow" field). A declared binding that is missing or unverified blocks selection; it is never guessed.

| Field or rule | Default value |
| --- | --- |
| Source | An open, unarchived Meeting Notes issue on the board the profile's binding names, with a stable Notes reference and revision |
| Flow / Status | Default `Meeting Notes` / `Ready`; the selection step claims the item and verifies `In Progress` before dispatch |
| Actions | Review states come from the [meeting action plan helper](../../../scripts/scrum/meeting-action-plan.cjs): only `approved` (an auto-approval is `approved` with the confirmed policy as evidence) with an assignee, bound to the item and plan digests. `awaiting`, `discuss` and `hold` stay withheld; `skip` is no action |
| Order | Ascending numeric `Order`, unranked last; ties by issue URL or item ID |
| Limit | One admitted Notes item per invocation; the rest waits for the next run |
| Prior work | Items claimed by another run are not selected; reconcile existing claims and the saved checkpoint first |

**Participants**

| Participant | Role and authority |
| --- | --- |
| Installed profile variant of this Flow | Initiator; binds the profile and its declared routing; never the reverse dependency |
| [Meeting Action Processor](../../../agents/meeting-action-processor/core.md) | Executes; composes content; never approves or changes the Notes status |
| Publisher | Performs every write (Patterns 13): agenda placement, linked-issue comments, document changes, Notes return links |
| Spike Coordinator | Creates each approved Spike (card) |
| Product Owner | Approval scope and final product acceptance |

**Caller-owned action ticket preset** `process-meeting-notes.flow.176.entry.v1` on
card:

| Preset field | Fixed value or runtime fill-in |
| --- | --- |
| Identity | Initiator kind `Flow`, initiator the resolved profile variant; stable request/upstream IDs and run/step; retries keep the same identity |
| Recipient / target | Meeting Action Processor / Skill; Flow, preset, Skill and contract revisions pinned |
| Input selection | Reviewed Notes reference and exact revision; approved actions with stable `action_id`, disposition, assignee and destination; transcript references, affected areas, known facts |
| Prior work | Existing destination state and receipts per `action_id`; pass checkpoint |
| Scope and authority | Approval evidence per action, permitted operations and destinations; calendar/agenda work only where the variant's profile permits it |
| Bindings | Verified Publisher capability per write operation and the Spike route; a missing binding blocks only the affected action |
| Bounds | Finite overall and per-action budgets, attempt cap and used count, stop condition, fallback owner |
| Return route | Reply required to this invocation's immediate destination; correlation, return chain and checkpoint persisted before handoff |
| Expected output | Complete OUT |

## Steps and handoffs

Standing rule: the Flow fills the Skill's card from its board configuration and
sends card + inputs to the owning Assistant; it never executes the Skill itself.

| Step | Actor / skill | Inputs | Outputs | Next condition |
| --- | --- | --- | --- | --- |
| S1 Select | Profile variant (Flow) | Profile selection binding (default: board queue), saved checkpoint, existing claims | One eligible Notes item, or none | None or deferred → end the pass |
| S2 Claim | Profile variant (Flow) | Selected item | Item in `In Progress`, verified by readback | Claim not verified → stop, keep checkpoint |
| S3 Fill and send card | Profile variant → Meeting Action Processor, Skill, card | Preset above, the Notes issue and cited references | Acknowledgement recorded separately from execution | Card refused as incomplete → fix the named fields, same request ID |
| S4 Execute | Meeting Action Processor executing [](../../meetings/process-approved-meeting-notes-actions/SKILL.md) → Publisher / Spike Coordinator | Admitted actions | Per-action receipts, Spike links, Notes return links | Returns OUT |
| S5 Accept | Profile variant (Flow) | Correlated OUT | Accepted result, or kept checkpoint | Notes revision, action identities and links check out |
| S6 Complete | Profile variant (Flow) | Verified outputs for every required action | Notes moved to the declared completion state (default `Meeting Notes / Done`) | Only when every required authorized action, document change and linked Spike is verified; a missing completion binding returns blocked |

Actions inside S4 run independently: one blocked action does not stop the others.
Human gates: review and approval of each action happen before S1 and are only
read here; approved Spikes then enter `Spike Refinement / Ready`.

**Profile routing**:
each profile variant declares its route. The meeting route executes approved agenda
placements and linked-issue comments with verified return links. The domain route
preserves the needed information, affected domains, known facts and the owner route
in each approved Spike; calendar or agenda work applies only to a separately
configured and approved exception.

## Completion and verification

- The Flow, not the Processor and not a Publisher receipt, moves the Notes to
  their declared completion state (default `Meeting Notes / Done`), and only after every required output is verified from the
  returned receipts and readback.
- Partial, blocked or failed results keep the checkpoint, outstanding actions and
  decision owner; Done is never reported for them.
- Withheld actions stay listed with their decision owner; they are never executed.
- Evidence level: authored definition. Live registration, target and callback are
  verified before any claim of operation; production Publisher bindings, general
  issue creation
  and runtime adoption of the Processor are known binding gaps.

## Recovery

Replays keep the request identity and reuse saved receipts; a delayed callback never
creates a second Spike or repeats a publication. Overlapping triggers reconcile the
same request and claims. On a partial result retry only the missing outputs within
the attempt cap; on exhaustion return the checkpoint, outstanding scope and fallback
owner. Fresh eligibility is read on the next trigger.

## Walkthrough

- **Happy path.** S1 selects Notes item N (two approved actions: one linked-issue
  comment, one research question; one `awaiting`). S2 claims N. S3 sends
  card. S4: sends the composed comment to Publisher (link and
  readback) and the question to Spike Coordinator (Spike and Objectives links),
  then has Publisher save the Notes return links; the third action is returned as
  withheld with its decision owner. S5 accepts the correlated OUT. S6: the withheld
  action is not a required authorized output, so N moves to `Meeting Notes / Done`
  and the Spike waits in `Spike Refinement / Ready`.
- **Failure.** In S4 the Notes revision changed after approval of the comment.
 re-reads, finds the changed action text, blocks that action (old approval no
  longer covers it) and still completes the independent Spike. OUT is `partial`.
  S5 accepts it as partial; S6 does not move N to Done; the checkpoint, the blocked
  action and its decision owner (Product Owner) are saved for the next trigger.

## Launch configuration

| Setting | Binding |
| --- | --- |
| Start system | The installed profile's variant; registered by start-system only when that profile's runtime addition registers it, otherwise run on a manual request through its Gardener |
| Canonical family | This Flow; family configuration `register: false` |
| Target | Meeting Action Processor with Skill and the preset above |
| Schedule | Each variant reads its own `Loop Interval`; variant schedules are configured `PAUSED` |
| Readiness | Authored definition only; authoring does not run the Flow |

## Metadata

| Setting | Value |
| --- | --- |
| compute | mechanical |
