---
name: delivery-reviewer-pr-changes-request
description: Submit one change-request review for exactly the PR revision the Technical Reviewer assessed under Review the PR, with each blocking finding on a verified diff line and existing threads reused, and return the review and thread links so the PR Return can reach the author.
---

Owner: Technical Reviewer

# Request PR changes

Turns the substantiated blockers found by [Review the PR](../delivery-reviewer-pr-review/SKILL.md)
 into one
submitted change request on the hosting service, bound to the SHA that was reviewed.
**This Skill only submits the decision.** The assessment and verdict belong to
which also sends the PR Return to Delivery afterwards. Merge, QA acceptance
and issue status belong to their own owners, and this Skill changes no status.

**Executor.** Technical Reviewer,
inline inside its PR review assignment.

## Requirements

**Card:** [Request PR changes ticket](ticket.md).
The caller fills it with the PR review record, attaches the PR and sends card
and PR to the Technical Reviewer. A card with a required field missing comes back
unexecuted, naming the field.

**Required fields:** `pr` · `reviewed_sha` · `findings[]` · `summary` · `reviewer`
· `bindings` · return destination · provenance.

## Invocation cases

These are documented cases, not proof of a live dispatch.

| Caller | When | Extra context | Preset · return |
| --- | --- | --- | --- |
| Technical Reviewer at the suspended PR review checkpoint (Assistant entry) | Review the PR found substantiated blockers on the current head | PR, reviewed SHA, findings, summary, bounds | `review-changes-v1` · back to the PR review checkpoint |
| Manual request (provenance inside the Assistant entry) | The owner asks the Gardener to submit a decision that the PR review already assessed | The Technical Reviewer fills this card with those findings and becomes the initiator | The Technical Reviewer's preset on its ticket · back to it once |
| Flow Peer Review | Never directly: it reaches this Skill only | — | No Flow preset; its profile variants list this Skill for loading only |

## Procedure

1. **Check the card.** It carries substantiated blocking findings from the PR review for
   `reviewed_sha` and names an independent reviewer. Anything else goes back as
   `invalid_input:<reason>`.
2. **Re-read the head and the threads.** If the head is no longer `reviewed_sha`,
   return `stale_head` and submit nothing. Match each finding to an existing thread
   where one already covers it, so no comment is repeated.
3. **Submit** one change request for the exact SHA: each code finding on its verified
   diff line, questions about the PR as a whole and nonblocking recommendations in the
   summary. Never propose or publish a missing Test Plan. The submission route is in
   the table below.
4. **Read back** the review and every thread link and return the [OUT](#out) to the
 checkpoint, which then sends the PR Return to
   Delivery.

### Owner handoffs

| Action | Receiving owner → capability | Contract | When |
| --- | --- | --- | --- |
| Hosted change request, Publisher route | Publisher → `review.submit` of crud-pull-request | [Patterns 13 · Write through the Publisher](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md); the Technical Reviewer composes, Publisher submits and returns the receipt | Only when the binding supplies a reviewer identity distinct from the PR author |
| Publisher learn request for the reviewer identity | Publisher learning flow: the Technical Reviewer supplies its independent reviewer identity reference (never a credential); Publisher records the binding and submits | [Assistant Base publication contract](cadence-resource:@cadence-garden/assistant-base:docs/process/publication-contract.md#learning-a-missing-path) | When Publisher returns `blocked` or `not_configured`; the Technical Reviewer never submits itself, and without a known identity returns `blocked` |
| Author response | Senior Developer → Respond to review | Reached by the PR review through the PR Return, not from here | After this Skill returns |

Neither route ever submits under the author's identity. With no verified route the
call returns `blocked`.

## IN

| Field | Requirement |
| --- | --- |
| `pr` | Required: repository, PR number and URL |
| `reviewed_sha` | Required: the SHA assessed |
| `findings[]` | Required: blocking findings with ID, severity, verified diff line or summary, and any existing thread to reuse |
| `summary` | Required: overall questions and nonblocking recommendations |
| `reviewer` | Required: independent reviewer identity |
| `bindings` | Required: verified hosted review submission capability |
| Return and provenance | Required: immediate return (the PR review checkpoint), correlation, initiator; a manual request records the owner's request routed through the Gardener |

The [ticket](ticket.md) defines every field exactly.

## OUT

- **changes_requested**: review link, submitted SHA, one thread link per finding and
  the readback;
- **stale_head**: the head moved; nothing was submitted;
- **blocked**: no verified independent submission route, with the missing binding;
- **uncertain**: the submission outcome is unknown; reconciliation result and next
  owner;
- **failed**: observed error and safe checkpoint.

The author answers through and asks for re-review of the new head.

## Workflow

```mermaid
flowchart TD
  A["Technical Reviewer at the PR review checkpoint fills the change-request card"] --> B{"Head still equals reviewed SHA?"}
  B -->|No| X["Return stale_head; reviews the current revision"]
  B -->|Yes| C{"Same decision already on this head?"}
  C -->|Yes| K["Return the existing review; no duplicate"]
  C -->|No| T["Match findings to existing threads"]
  T --> R{"Publisher has a distinct reviewer identity?"}
  R -->|Yes| P["Publisher review.submit"]
  R -->|"not_configured"| O["Supply reviewer identity to Publisher's learn request"]
  R -->|"no route"| Q["Return blocked"]
  P --> E["Read back review and threads; return to"]
  O --> P
```

## Stops and recovery

- A moved head stops the submission; nothing is sent.
- Reconcile an uncertain submission by reading the PR's reviews and threads before
  any retry; a retry keeps the request identity and repeats no comment.
- A missing binding or finite limit returns `blocked` with the exact gap.

## Compute and limits

| Setting | Contract |
| --- | --- |
| Executor | Technical Reviewer, inline within the PR review assignment |
| compute | drafting |
| Batch | One decision for one PR revision |
| Readiness | Active. |

