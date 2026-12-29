---
name: delivery-dev-story-ship
description: Take admitted delivery items to verified pull requests marked Ready for review; Senior Developer implements and checks each change locally, has Publisher publish the draft PR package, signs off the hosted PR at its current head and hands it to review, or returns the draft checkpoint with what is outstanding.
---

# Story delivery

Owner: Senior Developer · Ticket: [ticket.md](ticket.md)

Standard: Skill · Issue standard

## Purpose

The engineering delivery entry. For each delivered item, coordinate a local implementation and an author verification, commit the verified change locally, get its push and the draft PR package published by Publisher ([Patterns 13 · Write through the Publisher](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)), check the hosted PR against that package at its current head, mark it **Ready for review** and hand it to Peer Review. When something is missing the PR stays a draft and the checkpoint lists what remains.

It does not pick, filter or order work: the caller forms the item set. Peer Review, acceptance, merge, parent closure and post-merge QA belong to other owners. A work record (Dev Task) is written only when the caller declares that operation explicitly.

**Executor.** Senior Developer, coordinating its own helpers [Implement scoped change](../delivery-dev-story-implement/SKILL.md) and [Pre-publication verification](../delivery-dev-pr-verify/SKILL.md). No standalone callable binding for the whole operation has been verified.

## Who calls it

Entry kinds are Flow and Assistant only. A manual request reaches Senior Developer through the Gardener; Senior Developer forms the input, becomes the initiator and records the request as `provenance`.

| Caller and preset | When | Context it supplies | Returns to |
| --- | --- | --- | --- |
| Flow Implement Stories through exactly one installed profile variant (the Flow's delivery ticket preset) | A configured-trigger pass over the `Delivery / Ready` queue; resumed by a Publisher callback or a PR Return | Admitted items in Order, admission and claim evidence, repository and base map, publication binding, verification profile, finite bounds, saved checkpoint | The same Delivery item |
| Senior Developer, `senior-developer-delivery-direct-v1` | A direct bounded delivery request, including a manual one routed by the Gardener | The item set Senior Developer formed from the request, scope, repository and base, permitted publication target, evidence; no queue claim | The requester, once |

The caller keeps queue selection, claims and the decision about the source item.

## Inputs and prerequisites

One filled [ticket.md](ticket.md): `items[]`, `requirements`, `targets`, `publication`, `rules`, `verification_profile`, `parallel`, `handoffs[]`, plus the request envelope's return destination and `provenance`. An incomplete card comes back unexecuted with the reason.

Prerequisites: every incoming blocker of an item that is a code prerequisite is merged into the configured base; a verified Publisher binding for publication-execute (context `development-ship`); the Publisher action `pr-ready-for-review` for the Ready-for-review change; the PR template, allowed labels and the revision of the shared PR rules.

## Procedure

1. **Check the delivered set, nothing more.** Per item: it exists, can be read, is open, is not a duplicate, fits the batch bound, has acceptance criteria and is not held by another run. Re-read all incoming blockers; a code prerequisite must already be merged into the base. A failing item goes back untouched as `invalid_input:<reason>` (`closed`, `duplicate`, `claimed`, `prerequisites_unmet`, ...); the caller raises dependency gaps with the Product Owner. Independent items continue.
2. **Intake.** Read the description, the Dev and QA refinement and every comment in order. Resolve the base checkout and the scoped branch; reuse output that already exists.
3. **Plan.** Record a proportional internal plan and a full Test Plan built from every acceptance criterion, material source evidence and QA contributions.
4. **Implement.** Fill the card of [Implement scoped change](../delivery-dev-story-implement/SKILL.md) (preset `delivery-implement-v1`, context `development-ship`). It returns local changes, coverage and the lint/fix then format results; nothing is committed. When a step touches colour, theme, typography, spacing or layout, the [design tokens](../delivery-dev-design-tokens/SKILL.md) Skill is consulted and its answer resumes this checkpoint.
5. **Verify locally.** Fill the card of [Pre-publication verification](../delivery-dev-pr-verify/SKILL.md) (preset `delivery-verify-v1`) for the exact working tree. A product failure goes back to step 4 in context `verification-repair` and the whole Test Plan runs again. Only documented external limitations may pass to a draft with partial coverage.
6. **Commit locally, then request the push.** Commit the owned files once per configured checkout and record the commit that matches the evidence. The push is a publication: send Publisher a publication request for `branch.push` of that verified commit to the scoped branch (never force) and read back the remote head. Reconcile an uncertain result before any retry.
7. **Hand the draft to Publisher.** Compose the PR publication request: the PR template as format rules (required sections, labels, fields), the description, labels, the full Test Plan comment and links to every related issue. Place each screenshot with its own `{{media:<id>}}` marker at its exact spot in the description or Test Plan comment, in order, never collected at the end; attach each file once. Send it with preset `delivery-draft-publish-v1`: repository, base, head SHA, related issues, request ID and this Delivery item as callback return. Optional prose drafting goes first through `delivery-publication-draft-v1` and is accepted by Senior Developer before the package is frozen. Mark the item as awaiting publication; each PR is tracked by its own request ID, repository, base and head.
8. **Sign off on the callback.** Open the hosted PR and check base and head, the rendered description, evidence, each screenshot rendered at its marker, required fields, labels and issue links (closing links only for issues this PR resolves) and compare the published Test Plan with criteria, QA scenarios and actual results. Each checked item needs evidence; each unchecked item states its gap and impact. Corrections go back to Publisher; a changed implementation needs verification of the new head.
9. **Mark it Ready for review.** Only when the sign-off passes, local verification (step 5) passed and the Evidence Judge accepted its judgment for this head, ask Publisher for the action `pr-ready-for-review` with the exact PR (repository and number) and the verified head SHA as the expected head. Publisher refuses on a head mismatch and on a closed or merged PR, returns `unchanged` for a PR that is already ready, and reads back that the PR is not a draft. Record that read-back and the SHA; `unchanged` counts as ready only with the same read-back. A head mismatch goes back to step 5 for the new head; a closed or merged PR returns `blocked` to the caller. If `pr-ready-for-review` is unavailable (no verified binding, or Publisher does not offer it), stop this item with `blocked` and the reason `pr-ready-for-review unavailable`; the PR is never left as a silent draft and a draft is never handed to Peer Review.
10. **Release-line port (only if named).** When the card names an explicit release target, fill the card of [Release-line port](../delivery-dev-release-line-port/SKILL.md) (ticket, preset `release-line-port-direct-v1`) after the change is shipped; its result resumes this checkpoint.
11. **Hand off to review and return.** Fill with preset `delivery-review-handoff-v1` for Technical Reviewer and Review the PR: the Ready for review PR, verified SHA, owning issue, evidence, the shared rules revision and this checkpoint as PR Return destination. Return the OUT; keep the checkpoint open for a PR Return.

```mermaid
flowchart TD
  A["Senior Developer receives the delivery card"] --> B{"Item valid and prerequisites merged?"}
  B -->|No| X["invalid_input to caller, item untouched"]
  B -->|Yes| C["Intake, plan, full Test Plan"]
  C --> D["Implement scoped change"]
  D --> E["Pre-publication verification"]
  E -->|"Product failure"| D
  E -->|"Passed or external limits only"| F["Commit locally"]
  F --> G["Publisher pushes the verified commit and publishes the draft package"]
  G --> H{"Hosted PR matches at current head?"}
  H -->|No| G
  H -->|Yes| V{"Verification passed and Evidence Judge accepted?"}
  V -->|No| E
  V -->|Yes| I["Publisher pr-ready-for-review at the verified head; read back not draft"]
  I -->|"Action unavailable or PR closed"| K["blocked to caller, reason stated"]
  I -->|"Ready or unchanged, read back"| J["Review handoff to Technical Reviewer"]
  J --> Z["OUT to caller; checkpoint waits for a PR Return"]
```

### PR Return

When Technical Reviewer sends a PR Return (OUT `pr_return`) to this item's checkpoint, Senior Developer fills the card of [PR Return response](../delivery-dev-pr-review-respond/SKILL.md) with preset `delivery-pr-return-v1`. That Skill answers the reviewer directly under the original request ID; this checkpoint records the new head and stays open for a later review result.

## Result / OUT

`accepted`, `partial`, `blocked` or `failed`, with correlation and revisions. Per PR: URL, base, verified head SHA, state (`ready_for_review` or `draft`) with read-back and the Publisher callback reference; the full Test Plan comment link; evidence mapped to executed steps; source issue links or the justified fallback; the review handoff; outstanding items with next owner and resume condition. Items rejected in step 1 are listed with their `invalid_input:<reason>`.

The Ready for review state is read back at the `Delivery / Evaluation` checkpoint. Verify Stories checks acceptance before `Delivery / Done`. A partial publication or verification keeps the draft and its outstanding items.

## Handoffs to other owners

| Situation | Goes to | Contract and preset |
| --- | --- | --- |
| Every publication (push, draft PR, comments, labels, screenshots, corrections) | Publisher | `delivery-draft-publish-v1` |
| Ready for review at the verified head (step 9) | Publisher, action `pr-ready-for-review` | Exact PR and expected head SHA; refuses on head mismatch or a closed or merged PR, `unchanged` when already ready, reads back not draft |
| Optional local drafting of PR prose | Publisher → publication-draft | `delivery-publication-draft-v1` |
| Review of the Ready for review PR | Technical Reviewer | `delivery-review-handoff-v1` |
| An explicitly declared work-record operation | Senior Developer → record helper | `breakdown-record-v1` |
| Dependency gaps, scope or priority questions | The caller, then Product Owner | Caller's own ticket |

Same-owner helpers ([implement](../delivery-dev-story-implement/SKILL.md), [verify](../delivery-dev-pr-verify/SKILL.md), [PR Return response](../delivery-dev-pr-review-respond/SKILL.md), [design tokens](../delivery-dev-design-tokens/SKILL.md), [release-line port](../delivery-dev-release-line-port/SKILL.md)) are reached through their own cards. Senior Developer never runs another owner's Skill.

## Stops and recovery

- Missing scope, binding, authority or finite limits block only the affected item.
- A missing Publisher binding keeps the change local and committed, with the prepared package returned as the gap.
- A missing `pr-ready-for-review` action stops the item as `blocked` with that reason; the draft PR is reported as such, never returned silently and never handed to review.
- A replayed callback reuses the existing handoff: never a second PR, never a repeated transition. A changed head needs fresh verification.
- On interruption record, per admitted item in Order, the dependency, existing claim or first implementation step; keep going past item-local blockers while capacity allows. Work stays attached to its original run; resume reads the last checkpoint for the supplied scope. An empty set returns an empty result.

## Compute and limits

| Setting | Value |
| --- | --- |
| `agent` | senior-developer |
| compute | implementation |
| Batch | Admitted items in Order, one after another; bounded parallel work only on the card's explicit `parallel` opt-in |
| Budget | Supplied by the ticket (finite bounds, permitted effects, attempt cap, fallback owner); unset limits block dispatch |
| Readiness | Authored contract only. The Publisher production binding and native phase dispatch are unverified. The instance write route for PRs is parked, so PR publication stays on the existing route. PR Return evidence from a Story delivery comment used an isolated Git fixture and does not qualify this revision. |

