---
name: peer-review
description: Core Flow that chooses a pull request ready for review (named, handed over from Delivery or found in a configured scope), sends it at its exact head with a filled Review the PR card to Technical Reviewer and accepts only a decision whose reviewed SHA equals the current head and whose receipt reads back; it never merges.
---

Entry: Technical Reviewer

# Peer Review

Core Flow. Standard: Flow standard. Layout follows the Flow exemplar [Refine Backlog](../refine-backlog/SKILL.md).

## Purpose and trigger

**Outcome.** Each PR this pass handles gets an independent review of the revision it holds right now. The pass ends with a decision bound to that exact SHA (approval, or a change request that travels back to the author as a PR Return) or with an open review checkpoint that names the owner. Only reviewed revisions go on to merge.

**Division of work.** This Flow picks the PR and fills the card; Technical Reviewer reviews and decides. The Flow owns PR selection, claims, pagination, the pass checkpoint, the filled ticket, return acceptance, the completion decision for the review operation and the launch configuration. The Skill [delivery-reviewer-pr-review](../../technical-reviewer/delivery-reviewer-pr-review/SKILL.md) only checks input integrity before it reviews, and records the decision through its own decision Skills.

**Trigger.** A named-PR request (manual, through the installed profile's Gardener), a Delivery handoff from Senior Developer, or the configured event trigger of the launching profile variant. With a configured selector, finding nothing is a normal empty pass. Each trigger reads eligibility again; only claims and the saved checkpoint carry over.

**Non-goals.** No merge, no QA acceptance, no issue status change. Missing optional artifacts never block a review (shared PR rules).

## Inputs and participants

### Context selection

| Context | Rule |
| --- | --- |
| Named PR | Goes straight to review with that PR and its current head (`reviewIntake.namedPR: direct`). |
| Delivery handoff | Senior Developer at Delivery hands over a PR marked Ready for review with its verified head SHA. Match the checkpoint to repository, PR and head; settle partial Delivery drafts with their owner; if the head moved, checkpoint that and review the current revision. Evidence, request and callback stay separate for each concurrent PR. |
| Discovery scope | The owner configures repositories and an explicit selection scope (author logins, area labels, or a deliberate all-eligible choice) and how combined filters match. Default state: open and ready for review. No selector returns `configuration-required`. |
| Coverage | Scan every eligible PR in scope with no arbitrary item cutoff; paginate and checkpoint inside the runtime budget. Skip a PR whose valid current-head approval already meets requirements and has no substantiated open blocker. |
| Prior work | Saved review continuation, earlier findings and decisions for the PR; claims held by another run are respected. |
| Profile | The launching variant's profile; it decides status handling, active capacity and ordering with QA, never how the Skill reviews. |

### Participants

| Participant | Role in this Flow | Skill and ticket |
| --- | --- | --- |
| Technical Reviewer | Receives the filled card and the PR; reviews it independently of its author | [delivery-reviewer-pr-review](../../technical-reviewer/delivery-reviewer-pr-review/SKILL.md) · [ticket](../../technical-reviewer/delivery-reviewer-pr-review/ticket.md) |
| Technical Reviewer (inside the entry Skill) | Submits the approval for the reviewed SHA | [delivery-reviewer-pr-approve](../../technical-reviewer/delivery-reviewer-pr-approve/SKILL.md) · ticket |
| Technical Reviewer (inside the entry Skill) | Submits blocking findings on verified diff lines and sends the PR Return | [delivery-reviewer-pr-changes-request](../../technical-reviewer/delivery-reviewer-pr-changes-request/SKILL.md) · ticket |
| Senior Developer | Hands the PR over from Delivery; on a PR Return answers it at that checkpoint and returns the corrected head | PR Return response · ticket |
| Approved-PR merge process | Takes over an approved PR; nothing else comes from this Flow | Outside this Flow |

The Technical Reviewer Assistant and its Skills are authored alongside this Flow; the relative links above point at their directories.

## Steps and handoffs

```mermaid
flowchart LR
  IN[Named PR, Delivery handoff or discovery] --> S[Select, claim, checkpoint]
  S -->|empty| E[End pass]
  S --> D[Fill card, send with PR to Technical Reviewer]
  D --> R[Skill reviews the exact head]
  R -->|approve| AP[Approval for this SHA]
  R -->|request changes| CR[Change request + PR Return]
  CR --> DEL[Delivery: Senior Developer answers via]
  DEL -->|corrected head| S
  AP --> M[Separate merge process]
  R --> A{Return acceptance}
```

| Step | Actor / Skill | Inputs | Outputs | Next condition |
| --- | --- | --- | --- | --- |
| 1 Select | This Flow | Named PR, Delivery handoff or discovery scope; claims; saved checkpoint | One PR at its current head, claim | Empty with a selector ends the pass; no selector returns `configuration-required`. |
| 2 Fill and send | This Flow → Technical Reviewer | Card filled from the preset below; PR attached, plus owning issue and Development evidence when available | Acknowledgement only | Dispatch binding verified; otherwise blocked. |
| 3 Review | Technical Reviewer runs | The card | Findings and a verdict for the exact head | Inside the Skill: access, independence and head checks, then the decision. |
| 3a Decide | Technical Reviewer runs | A verdict for the current head | Decision receipt; for changes, the PR Return to Delivery | Head re-read before submission; no duplicate or no-op review. |
| 4 Accept the return | This Flow | OUT | Done for this revision / open checkpoint / stale head | See completion. |

### Ticket preset filled by this Flow

Schema: Review the PR · Ticket contracts (inherits Request and Callback).

| Field | Value |
| --- | --- |
| Identity | Preset `peer-review.flow.246.entry.v1`; initiator kind `Flow`, initiator the resolved variant of this Flow. Request and upstream IDs, run and step stay stable across retries. |
| Recipient / target | Technical Reviewer / Skill; Flow, preset, Skill and contract revisions pinned. |
| Input selection | PR, repository and exact current head SHA; known in-scope intent; owning issue and Development evidence when available; the Delivery handoff readback when present. |
| Prior work | Saved review continuation, earlier findings and decisions for this PR; pass checkpoint and claims. |
| Scope and authority | Review and record a decision on this revision only,. No merge, QA acceptance or issue status change. Missing optional artifacts never gate the review. |
| Bindings | Verified independent hosted review submission; the PR Return destination at the Delivery checkpoint. Their concrete presets live with Technical Reviewer. |
| Bounds | Finite budget, attempt cap and used count, active-capacity limit, stop condition, fallback owner. |
| Return route | Reply required to this invocation's exact destination; correlation, original return chain and checkpoint saved before the handoff. |
| Expected output | The full OUT: reviewed SHA, reviewer, findings, decision receipt, PR Return correlation when changes were requested, checkpoint. |

## Outputs

- Per PR: the reviewed SHA, the reviewer with independence evidence, findings with their threads, and the decision receipt for that SHA.
- For changes requested: the saved review and the PR Return correlation at the Delivery checkpoint.
- The Flow's own record: pass checkpoint, pagination position, kept or released claims.

## Completion and verification

The review operation for a PR is Done only when all of these hold, checked from the returned OUT:

1. The result correlates with the request ID and the Skill and contract revisions sent.
2. The reviewed SHA equals the PR's current head; an approval for one revision never approves another.
3. The decision receipt from either review Skill reads back, or an existing valid decision was kept without a no-op review.
4. For changes requested, the PR Return reached Delivery. The caller may finish other work and go idle while that checkpoint waits; the matching callback resumes review at the new revision, which is a new invocation.

Acknowledgement is recorded apart from execution and OUT acceptance. Partial or blocked results keep the checkpoint and the decision owner. The owning issue, the PR and the receiving gate keep their own states.

## Recovery

- **Replay or duplicate callback.** Keep the request identity and reuse saved receipts; no duplicate comments or reviews.
- **Head moved during review.** Return `stale_head`, checkpoint the mismatch and review the current revision in a fresh invocation.
- **Missing selector or binding.** `configuration-required` for a missing selector; a missing review submission binding blocks only that PR and is reported.
- **Reviewer not independent.** The Skill returns blocked; route to another independent reviewer, never approve.
- **Partial pass.** Keep claims, pagination and checkpoint; the next trigger continues from there.
- **Cancellation.** Stop before the next dispatch and record the stop point.

## Profile routing

Each profile variant declares its own status handling, active capacity, ordering with QA and, where it has one, Done crediting through the selected profile's Done-credit Skill. Exactly one variant is resolved per invocation; variants are alternative bindings, not parallel calls. The Skill and decision contract stay the same; profile values live in the selected profile's variant, never in this file. Each variant links this Flow.

## Launch configuration

| Setting | Binding |
| --- | --- |
| Start | Through the installed profile's variant: by its start system only when that profile registers the variant; otherwise a manual request through that profile's Gardener. Variants reference this Flow, never the reverse. |
| Family registration | `register: false`, with the `reviewIntake` block (`namedPR: direct`; discovery requires a selection, defaults to open and ready for review, and answers `configuration-required` without one). |
| Target | Technical Reviewer with Skill and the preset above. |
| Schedule | Event trigger per variant; a polling variant reads its own loop interval; variant schedules are configured paused. Nothing new is registered here. |
| Limits | Active capacity per profile or deployment; full scoped coverage with pagination; overlapping triggers reconcile the same request and claims. |

## Known gaps

- Review and decision Skills are active; the author response is planned.
- No scheduled task or Flow chat is recorded for this family; verify registration, target and callback before claiming operation.
- Historical runs on the issue support the common review, return and replay behavior through one profile variant; they do not qualify this revision. Readiness of this definition is not proof of live execution.

## Metadata

| Setting | Value |
| --- | --- |
| compute | mechanical |

