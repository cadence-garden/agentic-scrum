---
name: delivery-reviewer-pr-approve
description: Submit one approval review for exactly the PR revision the Technical Reviewer assessed under Review the PR, after re-reading the head, with nonblocking recommendations in the summary, and return the read-back approval receipt or the reason it could not be submitted.
---

Owner: Technical Reviewer

# Approve the PR

Turns an approve verdict from [Review the PR](../delivery-reviewer-pr-review/SKILL.md)
 into one
submitted approval on the hosting service, bound to the SHA that was reviewed.
**This Skill only submits the decision.** The assessment and the verdict belong to
merge, QA acceptance and issue status belong to their own owners, and this
Skill changes no status.

**Executor.** Technical Reviewer,
inline inside its PR review assignment.

## Requirements

**Card:** [Approve the PR ticket](ticket.md).
The caller fills it with the PR review record, attaches the PR and sends card
and PR to the Technical Reviewer. A card with a required field missing comes back
unexecuted, naming the field.

**Required fields:** `pr` · `reviewed_sha` · `review_ref` · `reviewer` · `bindings`
· return destination · provenance.

## Invocation cases

These are documented cases, not proof of a live dispatch.

| Caller | When | Extra context | Preset · return |
| --- | --- | --- | --- |
| Technical Reviewer at the suspended PR review checkpoint (Assistant entry) | Review the PR reached an approve verdict for the current head | PR, reviewed SHA, review record, bounds | `review-approve-v1` · back to the PR review checkpoint |
| Manual request (provenance inside the Assistant entry) | The owner asks the Gardener to submit a decision that the PR review already assessed | The Technical Reviewer fills this card with that review record and becomes the initiator | The Technical Reviewer's preset on its ticket · back to it once |
| Flow Peer Review | Never directly: it reaches this Skill only | — | No Flow preset; its profile variants list this Skill for loading only |

## Procedure

1. **Check the card.** It carries an approve verdict from the PR review for `reviewed_sha`
   and names an independent reviewer. Anything else goes back as
   `invalid_input:<reason>`.
2. **Re-read the head.** If the PR head is no longer `reviewed_sha`, drop the pending
   approval and return `stale_head`; then reviews the current revision.
3. **Reconcile.** If an approval for this head already exists, return that review
   instead of adding another one.
4. **Submit** one approval for the exact SHA. Overall recommendations go in the review
   summary. The submission route is in the table below.
5. **Read back** the submitted review and return the [OUT](#out) to the PR review
   checkpoint or the requesting Assistant.

### Owner handoffs

| Action | Receiving owner → capability | Contract | When |
| --- | --- | --- | --- |
| Hosted approval, Publisher route | Publisher → `review.submit` of crud-pull-request | [Patterns 13 · Write through the Publisher](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md); the Technical Reviewer composes, Publisher submits and returns the receipt | Only when the binding supplies a reviewer identity distinct from the PR author |
| Publisher learn request for the reviewer identity | Publisher learning flow: the Technical Reviewer supplies its independent reviewer identity reference (never a credential); Publisher records the binding and submits | [Assistant Base publication contract](cadence-resource:@cadence-garden/assistant-base:docs/process/publication-contract.md#learning-a-missing-path) | When Publisher returns `blocked` or `not_configured`; the Technical Reviewer never submits itself, and without a known identity returns `blocked` |

Neither route ever submits under the author's identity. With no verified route the
call returns `blocked`.

## IN

| Field | Requirement |
| --- | --- |
| `pr` | Required: repository, PR number and URL |
| `reviewed_sha` | Required: the SHA assessed |
| `review_ref` | Required: the PR review record with its nonblocking recommendations |
| `reviewer` | Required: independent reviewer identity |
| `bindings` | Required: verified hosted review submission capability |
| Return and provenance | Required: immediate return (the PR review checkpoint), correlation, initiator; a manual request records the owner's request routed through the Gardener |

The [ticket](ticket.md) defines every field exactly.

## OUT

- **approved**: approval review link, the submitted SHA and its readback;
- **stale_head**: the head moved; nothing was submitted;
- **blocked**: no verified independent submission route, with the missing binding;
- **uncertain**: the submission outcome is unknown; reconciliation result and next
  owner;
- **failed**: observed error and safe checkpoint.

An approval only makes the PR available to the separate approved-PR merge process
under that process's own policy.

## Workflow

```mermaid
flowchart TD
  A["Technical Reviewer at the PR review checkpoint fills the approval card"] --> B{"Head still equals reviewed SHA?"}
  B -->|No| X["Return stale_head; reviews the current revision"]
  B -->|Yes| C{"Approval already on this head?"}
  C -->|Yes| K["Return the existing review; no duplicate"]
  C -->|No| R{"Publisher has a distinct reviewer identity?"}
  R -->|Yes| P["Publisher review.submit"]
  R -->|"not_configured"| O["Supply reviewer identity to Publisher's learn request"]
  R -->|"no route"| Q["Return blocked"]
  P --> E["Read back; return receipt to"]
  O --> P
```

## Stops and recovery

- A moved head stops the submission; nothing is sent.
- Reconcile an uncertain submission by reading the PR's reviews before any retry; a
  retry keeps the request identity and never adds a second approval.
- A missing binding or finite limit returns `blocked` with the exact gap.

## Compute and limits

| Setting | Contract |
| --- | --- |
| Executor | Technical Reviewer, inline within the PR review assignment |
| compute | mechanical |
| Batch | One decision for one PR revision |
| Readiness | Active. |

