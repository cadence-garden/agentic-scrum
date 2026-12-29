---
name: delivery-reviewer-pr-review
description: Review one hosted pull request independently at the exact head SHA delivered in a filled Review the PR ticket. Assess the diff under the shared PR rules, record one approval or one change request for exactly that revision through the owned decision Skills, and return the reviewed SHA, findings, decision and continuation to the caller.
---

Owner: Technical Reviewer

# Review the PR

Takes the one PR handed over in the [Review the PR ticket](ticket.md) and reviews it
at the head SHA named there. The result is a single decision bound to that SHA, the
findings that support it and a checkpoint for the next round. **This Skill only
reviews.** The caller already chose the PR; nothing here selects, filters, orders,
claims or schedules pull requests. Merge, QA acceptance and issue status belong to
their own owners.

**Executor.** Technical Reviewer
runs this procedure. Its accountable parent is the Gardener. Senior Developer
owns implementation, the Delivery stage,
functional verification and the author response
The
reviewer must be independent of the change's author and of its implementation; the
name of a role is not evidence of that.

## Requirements

**Card:** [Review the PR ticket](ticket.md).
The caller fills it, attaches the PR (with the owning issue and whatever artifacts
exist) and sends card and PR to the Technical Reviewer. A card with a required field
missing comes back unexecuted, naming the field.

**Required fields:** `pr` · `head_sha` · `profile` · `independence` · `bindings`
· return destination · provenance. Optional: `scope`, `artifacts`, `delivery_handoff`,
`continuation`.

## Invocation cases

These are documented cases, not proof of a live dispatch. There are two entry kinds,
Flow and Assistant. A manual request from the owner travels through the Gardener to
an Assistant, which fills this card, becomes the initiator and records the request
as provenance; it is not a third entry kind.

| Caller | When | Extra context the caller supplies | Preset · return |
| --- | --- | --- | --- |
| Flow Peer Review through one installed profile variant | Its trigger or configured discovery picked an open PR that waits for review | Selection evidence and claim, scope, available artifacts, finite bounds | The Flow's family preset with the variant as initiator · back to the same Flow checkpoint |
| Assistant Senior Developer at Story delivery | Delivery hands over a verified Ready-for-review PR | Ready-for-review readback, matching SHA, owning issue, evidence, PR Return destination | `delivery-review-handoff-v1` · decision back; on changes requested a PR Return to the Story delivery checkpoint |
| Assistant Technical Reviewer | A direct bounded request for one named PR, including a manual one routed by the Gardener | Named PR and head, scope, bounds, immediate return | *Review the PR · direct request* · back to that Assistant; no queue claim |

## Procedure

The Technical Reviewer receives the filled card, checks it and runs these steps.

1. **Check input integrity, nothing more.** The PR can be read, the reviewer is
   independent, the head SHA is known, nobody else holds the PR and no valid
   current-head decision already settles it. A failing card goes back untouched as
   `invalid_input:<reason>` (`unreadable`, `not_independent`, `claimed`,
   `already_decided`). For a Delivery handoff, match the Story delivery checkpoint, the
   Ready-for-review readback and the SHA; when the hosted head has moved, checkpoint
   the mismatch and review the revision that is current now. Absent optional
   artifacts never stop the review
2. **Start or resume.** A first pass starts clean. A re-review loads the saved
   continuation and looks only at changed code, the dependencies it touches and the
   findings still open; conclusions already accepted on unchanged code stand.
3. **Assess.** Read the exact diff, the in-scope intent and the supplied artifacts.
   Apply to
   correctness, contracts, architecture, security, material performance risk and the
   unit-test rubric. Judge an unsupported claim by its demonstrated consequence, not by
   a missing artifact. Never clone, run or reproduce the change.
4. **Decide.** Record the verdict for the reviewed SHA. Request changes only
   for substantiated blockers. Otherwise approve and put nonblocking recommendations in
   the summary. Use incomplete only for a material gap that makes assessment
   impossible (an unreadable diff, an unclear intent). Code findings sit on verified
   diff lines; questions about the PR as a whole go in the summary. Never propose or
   publish a missing Test Plan.
5. **Submit through the decision Skill.** Re-read the head first. If it moved, drop
   the pending verdict and treat the current revision as the next review. If an
   existing decision already covers this head, keep it and checkpoint; never send a
   no-op review. Otherwise fill the decision card (table below) and run it.
6. **Return.** For changes requested, save the PR Return continuation and send it to
   the originating Delivery checkpoint; work on other independent tickets while
   waiting; the callback with the corrected head brings the PR back to step 2. Return
   the [OUT](#out) to the caller. An approval only makes the PR visible to the
   separate merge process.

### Owner handoffs

| Decision | Receiving owner → Skill | Contract and preset | When |
| --- | --- | --- | --- |
| Approve | Technical Reviewer (same owner) → [delivery-reviewer-pr-approve](../delivery-reviewer-pr-approve/SKILL.md) | `review-approve-v1` | Approve verdict for the current head |
| Request changes | Technical Reviewer (same owner) → [delivery-reviewer-pr-changes-request](../delivery-reviewer-pr-changes-request/SKILL.md) | `review-changes-v1` | Substantiated blocking findings |
| PR Return and author response | Senior Developer at the Delivery checkpoint → Respond to review | `review-pr-return-v1` on the Request / Callback envelope; the author answers through card | After changes requested; outside this Skill |

The decision Skills hold the hosted submission route. A missing independent review
binding returns `blocked`.

## IN

| Field | Requirement |
| --- | --- |
| PR | Required: repository, number and URL with a readable diff |
| Head | Required: exact current head SHA |
| Profile | Required: the selected process profile, used for context only |
| Independence | Required: reviewer identity and evidence that it is independent of the author and implementation |
| Bindings | Required: verified hosted review submission capability |
| Scope, artifacts | Optional: in-scope intent, owning issue, Test Plan, results, QA comment, screenshots, Development evidence; absence alone never gates review |
| Delivery handoff | For Delivery: checkpoint, Ready-for-review readback and matching SHA; null otherwise |
| Continuation | Saved continuation, earlier findings and decisions for a re-review; null on a first pass |

The [ticket](ticket.md) defines every field exactly.

## OUT

- **approved** or **changes_requested**: reviewed SHA, reviewer and independence
  evidence, findings with severity, blocking flag, line or summary and thread link,
  the decision receipt from the decision Skill, the PR Return correlation for changes;
- **incomplete**: the material assessment gap and the checkpoint;
- **stale_head**, **blocked** or **failed**: the reason, the checkpoint and its resume
  condition;
- **`invalid_input:<reason>`**: returned untouched.

The peer-review operation is marked Done on its review record only after the final
decision and callback are verified for the exact revision. The owning issue, the PR
and the receiving gate keep their own states.

## Workflow

```mermaid
flowchart TD
  A["Technical Reviewer receives the review card and PR"] --> B{"Readable, independent, head known, unclaimed, undecided?"}
  B -->|No| X["Return untouched as invalid_input"]
  B -->|Yes| C{"Re-review?"}
  C -->|Yes| R["Load continuation; changed code and open findings only"]
  C -->|No| D["Assess the exact diff under"]
  R --> D
  D --> E{"Verdict for this SHA"}
  E -->|approve| H{"Head unchanged?"}
  E -->|"blocking findings"| H
  E -->|"material gap"| I["Return incomplete with checkpoint"]
  H -->|No| S["Drop verdict; current revision is next"]
  H -->|Yes| F["Approval through or change request through"]
  F -->|changes| P["PR Return to the Delivery checkpoint; wait"]
  P -->|"callback: corrected head"| R
  F -->|approved| Z["Return OUT; merge stays separate"]
```

| Participant | Part in the review |
| --- | --- |
| Technical Reviewer | Runs this Skill and both decision Skills independently |
| Senior Developer | Supplies head and evidence; answers findings through and asks for re-review |
| QA | Only where the selected profile asks for it: its own evidence in the configured QA and merge order |

A profile variant may add a crediting step after the review; the variant declares it,
not this Skill.

## Stops and recovery

- A missing required field stops the call; nothing is submitted.
- A missing independent review binding returns `blocked`; no review is simulated.
- After an interruption, recover the owning issue, the current head, the previous
  review and the open findings. Reconcile any submission whose outcome is uncertain
  before a retry and reuse existing threads.
- A changed head makes an older approval useless for the new head.
- A cancellation records the checkpoint and claims no acceptance.
- Duplicate replies reuse the saved result and repeat no effect.

## Compute and limits

| Setting | Contract |
| --- | --- |
| Executor | Technical Reviewer; independence verified for each change |
| compute | adversarial |
| Batch | One PR and one head per call; the caller pages through its scope |
| Scope and budget | From the ticket: finite bounds, attempt cap and fallback owner; missing limits block dispatch |
| Observation | No duplicate comments or no-op reviews |
| Readiness | Active. |

