---
name: peer-review-scrum
description: Scrum variant of Peer Review that selects one reviewable PR per decision (a named PR, a Story handed over by Implement Stories, or a configured discovery scope), sends the filled review card to the Technical Reviewer and returns the reviewed revision for human promotion; started manually by the owner.
status: active
---

Issue: Peer Review · Scrum · Parent: Peer Review (skills/flows/peer-review) · Entry: Technical Reviewer

# Peer Review · Scrum

Thin profile wrapper. The parent Flow `Delivery · Peer Review` (agreed path `skills/flows/peer-review`) keeps intake, claims, the review card preset, return acceptance, completion and the common recovery. This file holds only what the Scrum profile sets. Standard: Flow standard.

## Purpose and trigger

**Outcome.** Every PR this variant selects receives exactly one review decision for its current head, and the reviewed revision goes back to a human for promotion. The Story keeps its configured PR state; nothing in this variant merges or changes a Story status.

**Trigger.** The owner asks the Gardener for a Scrum review pass: either for an eligible ready PR inside the configured selection scope, or as an explicitly targeted review request for one PR. There is no start-system caller and no schedule. A pass with an empty selection ends without effects; the next request reads eligibility again.

## Scrum context selection

| Context | Scrum rule |
| --- | --- |
| Named PR | A PR named in the request goes straight to review at its current head (`reviewIntake.namedPR = direct`). |
| Discovery | Needs a configured repository and selection scope. Default state: open and marked ready for review. With no selector the pass returns `configuration-required` and reviews nothing. |
| Coverage | All eligible PRs inside the scope, read page by page with a resumable checkpoint. There is no per-pass cutoff on the number of PRs. |
| Handoff from delivery | A Story handed over by [Implement Stories · Scrum](../implement-stories-scrum/SKILL.md): match the saved delivery checkpoint of `delivery-dev-story-ship` to the same repository, PR and head SHA, and read the Senior Developer's Ready-for-review readback and the artifacts it supplied. |
| Missing artifacts | An absent Test Plan, QA comment, formal acceptance criteria, screenshots or other evidence is never on its own a reason to hold the review (first-pass rule of Shared rules · PR implementation and peer review). This variant never drafts or publishes a missing Test Plan. |
| Changed head | A new head since the checkpoint is recorded and the current revision is the one reviewed; parallel checkpoints stay separate per PR. |
| Max active across passes | Deployment setting. |

## Participants (delta vs parent)

| Participant | Scrum role |
| --- | --- |
| Technical Reviewer (agents/technical-reviewer/) | Entry. Runs `delivery-reviewer-pr-review`, then `delivery-reviewer-pr-approve` or `delivery-reviewer-pr-changes-request`. Must be a different actor from the Senior Developer who opened or implemented the PR. For Scrum it verifies the PR head and returns the decision to human promotion. |
| Senior Developer (agents/senior-developer/) | Supplies the delivery evidence; on a changes request answers through `delivery-dev-pr-review-respond` (fix and commit locally; the push, the replies to findings and the summary on the Story are publication requests to Publisher; then ask again). The new head gets its own review. |
| Publisher ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)) | Performs every write the owning Assistants compose (review, findings, replies). This variant itself writes nothing. |
| Human reviewer | Promotes and merges the reviewed revision; outside this variant. |

The Scrum Master is not a participant of this variant.

## Steps

The parent steps apply unchanged. Scrum adds:

| Step | Scrum delta |
| --- | --- |
| Select | Apply `reviewIntake` (named PR first, then the configured discovery scope) before discovering candidates; resume the saved page checkpoint. |
| Fill and send | Fill the parent preset with the values below, attach the PR and send card + PR to the Technical Reviewer. An incomplete card is returned unexecuted with a reason. |
| Return | Accept only a decision for the exact head that was sent. Hand the reviewed revision to human promotion; leave the Story status as it is. |

## Ticket preset values this variant sets

Schema: Review the PR · Ticket contracts; preset owned by the parent: `peer-review.flow.246.entry.v1`.

| Field | Scrum value |
| --- | --- |
| Initiator | Kind `Flow`; initiator Peer Review · Scrum |
| Profile | `Scrum` |
| Recipient / target | Technical Reviewer / Skill `delivery-reviewer-pr-review` |
| Input | Selected PR, exact head SHA, the Story when present, and the delivery evidence that exists |
| Intake | `namedPR: direct`; discovery `selectionRequired: true`, `defaultState: open-ready-for-review`, `missingSelection: configuration-required` |
| Return route | This variant's checkpoint; continuation is human promotion only |

## Completion

A PR counts as reviewed when the callback names the decision, the reviewer, the reviewed SHA equal to the current head, the findings and the evidence, and the Story status is unchanged. After human merge the Story moves to the profile status that Verify Stories selects and is picked up by Verify Stories · Scrum; this variant does not start it.

## Recovery (delta)

- **Head moved during review.** Keep the old decision attached to its SHA, record the new head and review again on the next request.
- **No selector configured.** Return `configuration-required`; no PR is claimed.
- **Delivery checkpoint mismatch** (other repository, PR or SHA). Do not review on that handoff; record the gap for the Senior Developer and resume on a matching readback.
- **Interrupted pass.** Keep the page checkpoint and claims; the next manual request continues from them.

## Launch configuration (manual)

| Setting | Value |
| --- | --- |
| Start | Started by the owner through the Gardener; each run resumes its saved checkpoint. Scrum registers no start-system caller, no schedule and no interval. |
| Identity | Deployment id, profile `Scrum`, Peer Review · Scrum |
| Skills | `delivery-reviewer-pr-review`, `delivery-reviewer-pr-approve`, `delivery-reviewer-pr-changes-request`, `delivery-dev-pr-review-respond` |
| Limits | No per-pass PR cutoff; active reviews across passes are a deployment setting. |

## Known gaps

- The Core parent Peer Review is installed with Scrum Base (`skills/flows/peer-review/`) and owns the preset `peer-review.flow.246.entry.v1` this variant fills.
- A live qualification run on Scrum 1.0.0 qualified this variant: an independent reviewer account requested changes and then approved the exact head, and the revision went back to human promotion. The entry and the review and decision Skills are active. The author response is still planned; the operator performed it in that run.
- Historical evidence: two qualification runs recorded on Peer Review · Scrum exercised this profile with isolated PR publication, within their original scope; the pre-release receipt is still outstanding.

