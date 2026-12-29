---
name: implement-stories
description: Core Flow that selects admitted items through the launching profile variant's selection binding (default: Delivery / Ready), sends them to Senior Developer for Story delivery and records the Evaluation checkpoint only for PRs verified Ready for review at their current head.
---

Entry: Senior Developer

# Implement Stories

Standard: Flow standard · exemplar [Refine Backlog](../refine-backlog/SKILL.md).

## Purpose and trigger

**Outcome.** Admitted delivery work becomes review-ready PRs on a steady rhythm: every PR this Flow accepts is Ready for review at a verified head, with the full Test Plan comment, evidence and source links, so Peer Review and Verify Stories always receive complete work.

**Division of work.** The Flow decides *which* items go into a pass; the entry Skill decides *how* each is delivered. This Flow owns context selection, the queue claim, the filled ticket, return acceptance, the checkpoint decision and the launch configuration. [Story delivery](../../senior-developer/delivery-dev-story-ship/SKILL.md) receives only the selected set, re-checks input integrity and returns an invalid item untouched as `invalid_input:<reason>`.

**Trigger.** A manual request through the installed profile's Gardener, or the scheduler trigger of the launching profile variant. An empty selection ends the pass without effects. While a PR waits for Publisher's callback or a PR Return from Peer Review, the item keeps its checkpoint and the matching callback resumes the same item; the next trigger starts a fresh selection.

**Non-goals.** No merge, no parent closure, no `Delivery / Done` (Verify Stories decides acceptance), no status writes by the Flow except its own claim and checkpoint, no profile values in this definition.

## Inputs and participants

### Context selection

**Profile selection binding.** Selection, eligibility, claim and completion states are a binding the launching profile variant declares. The stage values in this section are the process-neutral default, used only when no profile declares a binding. A variant may replace the selection (for example `process/…` labels, Status or a named item), the claim and the completion state, provided it keeps this Flow's integrity checks: the exact item, no duplicates, a claim recorded before dispatch and read-back of every write. A process profile never has to use a Cadence stage (the Project "Flow" field). A declared binding that is missing or unverified blocks selection; it is never guessed.

| Context | Rule |
| --- | --- |
| Source | An open, unarchived Bug, Story, Chore or other admitted non-Spike delivery item on the board the launching variant names. |
| Flow / Status | Default `Delivery` / `Ready`. The Flow claims the item and reads back `In Progress` before dispatch; the claim is part of context selection. |
| Eligibility | Admission per the selected profile. The Skill re-reads dependency readiness before implementing; unmet prerequisites skip the item without writes. |
| Order and batch | Ascending numeric `Order`, unranked last; one item at a time by default. Parallel PRs only when the variant admits them within its limits; each keeps its own handoff. |
| Limit | The variant's or deployment's `Max new per pass` and per-item bounds; the remainder waits for the next trigger. |
| Prior work | Reconcile existing claims, open PR handoffs, Publisher receipts and saved checkpoints before selecting anything new. |

### Participants

| Participant | Role in this Flow | Skill and ticket |
| --- | --- | --- |
| Senior Developer | Receives the filled ticket and runs the entry Skill, including its helpers and owner handoffs | [delivery-dev-story-ship](../../senior-developer/delivery-dev-story-ship/SKILL.md) · [ticket](../../senior-developer/delivery-dev-story-ship/ticket.md) |
| Senior Developer (same owner, inside the entry Skill) | Implements the scoped change; verifies the local revision with independent evidence judgment | [delivery-dev-story-implement](../../senior-developer/delivery-dev-story-implement/SKILL.md); [delivery-dev-pr-verify](../../senior-developer/delivery-dev-pr-verify/SKILL.md) |
| Publisher | Publishes the draft PR and, through the action `pr-ready-for-review` at the verified head, the Ready-for-review change on Senior Developer's request ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)) | publication-execute · ticket |
| Technical Reviewer | Peer Review after the Delivery handoff; a PR Return comes back to the item's checkpoint | Review · ticket; response [delivery-dev-pr-review-respond](../../senior-developer/delivery-dev-pr-review-respond/SKILL.md) |

**Before and next.** Break Down Stories and the selected profile's routing Flow → **Implement Stories** → Peer Review → Verify Stories. Merge and parent closure are separate.

## Steps and handoffs

```mermaid
flowchart LR
  A[Trigger] --> B[Reconcile claims, PRs, checkpoints]
  B --> C{Eligible items?}
  C -- none --> Z[End pass]
  C -- yes --> D[Claim and read back In Progress]
  D --> E[Fill card, attach items]
  E --> F[Senior Developer runs]
  F --> G{Correlated OUT}
  G -- Ready for review, head verified --> H[Record Delivery / Evaluation checkpoint]
  G -- draft / blocked / failed --> I[Keep checkpoint and next owner]
  F -. PR Return .-> F
```

1. **Reconcile.** Read existing claims, open PR handoffs, Publisher receipts and saved checkpoints. A delayed callback resumes its own item; it never opens a second PR or repeats a completed transition.
2. **Select.** Apply the profile selection binding (default: filter `Delivery / Ready`) plus profile admission, sort by ascending `Order`, cut to the pass limit.
3. **Claim.** Set and read back the declared claim state (default `In Progress`) for each selected item through the profile's status route.
4. **Fill and send the card.** Standing rule of the Flow standard: take the Skill's card, fill it from the preset below, attach the items, send card and items to Senior Developer. Persist correlation and checkpoint before the handoff.
5. **Wait at the checkpoint.** Senior Developer implements, verifies, hands draft publication to Publisher and inspects the hosted PR. After verification passes and the Evidence Judge accepts, it asks Publisher for `pr-ready-for-review` at the verified head, reads back that the PR is not a draft, then hands it to Peer Review. If that action is unavailable the item comes back `blocked` with the reason, never as a silent draft. A PR Return resumes the same item through the PR Return response Skill.
6. **Accept the return** (see Completion and verification) and record the checkpoint.

### Ticket preset filled by this Flow

Reusable schema: Story delivery · Ticket contracts ([local ticket](../../senior-developer/delivery-dev-story-ship/ticket.md)).

| Preset field | Fixed value or runtime fill-in |
| --- | --- |
| Identity | `implement-stories.flow.181.entry.v1`; initiator kind `Flow`, initiator the resolved profile variant of this Flow; stable request, upstream, run and step IDs; retries keep the same identity. |
| Recipient / target | Senior Developer / Skill; pin the Flow, preset, Skill and card revisions. |
| Input selection | Admitted items in `Order` with exact revisions, acceptance criteria, Dev and QA refinement, full comments and dependency evidence; repository and base map, scoped branch. |
| Prior work | Per PR: originating developer, request ID, delivery issue, repository, base, head SHA, Publisher receipt and checkpoint; existing drafts and callbacks. |
| Scope and authority | Local implementation, verification and commit; the push to the scoped branch, draft publication and promotion to Ready for review are publication requests to Publisher. No merge, parent closure or `Delivery / Done`. |
| Bindings | Publisher publication-execute with its ticket, PR template and allowed labels, the shared PR rules revision, verification profile, and the Publisher action `pr-ready-for-review`. The concrete presets belong to Senior Developer. A missing binding keeps the PR in draft; a missing `pr-ready-for-review` returns the item `blocked`. |
| Bounds | Finite budget per pass and per item, parallel opt-in and limits, attempt cap and used count, stop condition and fallback owner. |
| Return route | Reply to this invocation's exact immediate destination; Publisher's callback and any PR Return resume the same item. |
| Expected output | Complete OUT: per PR the URL, base, verified head SHA, Ready-for-review read-back or draft with outstanding items, Test Plan comment, evidence and source links, review handoff. |

## Outputs

Per item: one of `ready_for_review` (PR URL, verified head SHA, Test Plan comment and evidence links, review handoff), `draft` (outstanding items and next owner), `blocked`, `failed` or `invalid_input:<reason>`, correlated to the request ID. The pass result lists every selected item with its outcome and the items left for the next trigger.

## Completion and verification

- Record acknowledgement separately from execution and from OUT acceptance.
- Accept only a correlated result whose PR state and head SHA read back and match the verified revision. A changed head needs fresh verification first.
- Record the evaluation checkpoint (the profile's binding, default `Delivery / Evaluation`) only after that read-back. Verify Stories decides `Delivery / Done`.
- A draft, blocked or failed result keeps the checkpoint, the outstanding items and the next owner.
- A missing transition adapter returns `blocked`.

## Recovery

- Overlapping triggers reconcile the same request and claims; replays reconcile against the existing PR and receipt.
- A lost or uncertain callback is reconciled by reading the PR and Publisher receipt before any retry.
- Retries keep the request identity and count against the attempt cap; exhausting it returns the item with its checkpoint to the fallback owner.
- Claims, PR handoffs and checkpoints are preserved across passes.

## Launch configuration

| Setting | Binding |
| --- | --- |
| Start system | Launched through the installed profile's variant of this Flow: by its start-system only when that profile registers the variant; otherwise on a manual request through its Gardener. Variants reference this definition, never the reverse. |
| Canonical family | This Flow, `register: false`. |
| Target | Senior Developer with Skill and the filled preset above. |
| Schedule | Each variant reads its own loop interval; variant schedules start paused. |
| Limits / recovery | The variant's pickup and active bounds plus per-item bounds. |
| Completion | The profile's evaluation checkpoint (default `Delivery / Evaluation`) after verified read-back. |

Profile variants extend this Flow and declare their own admission, ordering, claim and capacity rules; each variant links this Flow.

## Known gaps

- The Publisher action `pr-ready-for-review` (exact PR plus expected head SHA) is being added to the assistant-base tools; until it is available, items stop `blocked` with that reason instead of staying draft.
- Publisher publication-execute is defined; the production publication binding and isolated phase dispatch are not verified.
- Verify Stories failed-acceptance repair has no ticket contract yet; repairs run through on a new request.
- The registration, target and callback of any scheduled variant must be read live before claiming it runs.

## Metadata

| Setting | Value |
| --- | --- |
| compute | mechanical |

