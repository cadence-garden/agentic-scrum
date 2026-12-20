---
name: refine-backlog-scrum
description: Scrum variant of the Core Refine Backlog Flow that picks up to five open backlog issues labelled process/ready-for-refinement in backlog priority order, hands them to the Scrum Refinement Skill through the Refinement Coordinator and runs only on the owner's manual request.
status: active
---

Issue: Refine Backlog · Scrum · Parent: Refine Backlog (skills/flows/refine-backlog) · Entry: Refinement Coordinator

# Refine Backlog · Scrum

This variant binds the Core Flow Refine Backlog (`skills/flows/refine-backlog`) to the Scrum
profile. The Core Flow keeps the common procedure: claims, the ticket preset layout,
the Dev, QA and Product Owner join, return acceptance, completion and recovery. This
file adds only what Scrum declares: which issues are picked, how many, which Scrum
Skill receives them, what refined work feeds next and how a run starts.

## Purpose and trigger

**Outcome.** Each pass refines a small, fixed batch of the highest-priority Scrum
backlog issues that the team marked as ready to be discussed, so that Plan Sprint
only sees Stories every expected contributor has actually looked at.

**Trigger.** Manual only: the owner asks the Gardener for a backlog refinement pass.
Scrum declares no start-system caller, no schedule and no interval. Each request
resumes the saved checkpoint; an empty selection ends the pass with no effects; the
next request reads eligibility fresh.

## Scrum context selection

The Core Flow leaves source, filter, order and limit to the launching variant. Scrum
declares them here:

| Rule | Scrum value |
| --- | --- |
| Board | Classic Scrum board: `process/…` labels and Status. No Cadence stage (Project "Flow" field) is read or required |
| Source | Open issues of the Scrum backlog |
| Filter | Label `process/ready-for-refinement`, without `process/needs-attention` (parked for answers) |
| Named items | "Run on ITEM-41": the owner's named issues narrow the batch to exactly those, in the given order (at most five); each still passes the filter and the already-started rule, and one that fails is reported with the failed check and gets no writes |
| Unbound | `process/ready-for-refinement`, `process/needs-attention` or `process/ready-for-planning` not bound in the deployment (`labels.allowed`) or absent from the repository: the pass stops with `blocked: unbound:<label>` before any claim or write |
| Order | Backlog priority / sort order as configured on the board |
| Limit | At most five issues per run, numbered as one fixed batch; nothing outside the batch is picked up during the pass |
| Already started | Before claiming, read each candidate's comments. An issue that already carries a refinement round from an earlier pass is skipped with no writes, unless a later round of the [refinement policy](cadence-resource:@cadence-garden/scrum-core:docs/scrum/tasks/refinement.md#re-refinement-after-questions) is due, or it was returned after Answer Questions · Scrum removed its gate label: then its saved checkpoint resumes. A skipped slot is never refilled in the same run |
| Claimed elsewhere | Not selected (Core rule) |
| Counts | Report the total and remaining queue size only after the whole queue was read; otherwise report them as unknown |
| Bookmark | The position reached in the ordered queue is stored with the checkpoint, so the next manual run continues from there |

The Skill never selects. It receives only the batch this Flow formed (one to five
issues) and re-checks input integrity.

## Participants (delta vs parent)

| Participant | Change for Scrum |
| --- | --- |
| Refinement Coordinator | Same entry owner. It runs the Scrum child Skill [Refinement skill · Scrum](../../refinement-coordinator/discovery-meeting-refinement-hold-scrum/SKILL.md) (`discovery-meeting-refinement-hold-scrum`), which applies the base Skill `discovery-meeting-refinement-hold (skills/refinement-coordinator/discovery-meeting-refinement-hold)` with the Scrum profile values |
| Senior Developer, QA, Product Owner | Unchanged from the parent: Dev first, QA second, Product Owner only on a complete set |
| Frontend Developer | Gives the frontend feasibility view inside the Dev branch when an issue has a user interface part |
| Publisher | Unchanged: the owning Assistants compose, Publisher writes ([Patterns 13](https://github.com/ufleming/cadence-patterns/blob/main/patterns/13-write-through-the-publisher.md)); this Flow writes nothing itself |
| Architect | Still disabled in refinement (parent rule) |

## Steps

Parent steps 1 to 4 apply. Scrum changes only these points:

| Parent step | Scrum-specific behavior |
| --- | --- |
| 1 Select | Apply the selection table above; skip already-started issues before claiming; store the bookmark |
| 2 Fill and send | Fill the preset below; target the Scrum child Skill `discovery-meeting-refinement-hold-scrum`; attach the batch |
| 4 Accept the return | Besides the parent acceptance, check that the returned context is still `Scrum`; then record per item what Plan Sprint needs: planning eligibility for a refined item, and `items[].question_cards[]` (card `request_id`s, may be empty) for questions still open at the hold |
| End of pass | Give the human reviewer one summary: selected, processed, skipped and partial counts, estimate and field outcomes, flags and items needing attention |

## Ticket preset values this variant sets

Contract: Refinement ticket (the Core card,
shared by the base and the Scrum child Skill). Preset `refinement.flow.172.entry.v1`
belongs to the Core Flow family; this variant fills it with:

| Field | Scrum value |
| --- | --- |
| Initiator | Kind `Flow`, initiator `Refine Backlog · Scrum` |
| Target | Skill `discovery-meeting-refinement-hold-scrum` (child of `discovery-meeting-refinement-hold`), receiver Refinement Coordinator |
| `process_profile` | `Scrum` with this package's binding revision |
| `issue_set` | The batch selected above, one to five issues |
| Return | This Flow's checkpoint, with the bookmark. Per item `question_cards[]`: the `request_id`s of the cards filed at the hold (Core question cards for open questions), may be empty |

## Completion

Parent completion applies unchanged; what follows Product Owner's decision stands in the
[refinement policy](cadence-resource:@cadence-garden/scrum-core:docs/scrum/tasks/refinement.md#what-follows-product-owners-decision).
The planning label is the completion state here; no stage is written. A refined item
records its planning eligibility, and every item its `question_cards[]` (the question cards the Refinement
Coordinator filed for questions still open at the hold, Core question cards for open questions; may be empty), and
[Scrum routing](../../../docs/scrum/additions/backlog-curator.md#scrum-routing)
applies the labels: planning eligibility swaps `process/ready-for-refinement` for
`process/ready-for-planning`; a hold with cards adds no label, records the card IDs on the
routing receipt and keeps `process/ready-for-refinement`. The run of a revised item
resumes once from its checkpoint when every waited card has an answer, as the later round of the
[refinement policy](cadence-resource:@cadence-garden/scrum-core:docs/scrum/tasks/refinement.md#re-refinement-after-questions); a card the top Gardener escalates
to the person reaches [Answer Questions · Scrum](../answer-questions-scrum/SKILL.md). A questions comment is only a rendering of the filed cards under the profile's
`questions_comment` option (Refinement · Ticket contracts, default `none`).
A decomposed Epic stays where it is.

## Recovery (delta)

- A manual run interrupted mid-batch resumes from its checkpoint and bookmark; it
  does not re-read the queue to replace issues of the open batch.
- An issue that lost the `process/ready-for-refinement` label between runs is not
  selected again; an issue already in the open batch is finished or returned as the
  Skill reports it.
- A return whose context is not `Scrum` is treated as blocked, not accepted.

## Launch configuration (manual)

| Setting | Scrum binding |
| --- | --- |
| Start | Started by the owner through the Gardener; each run resumes its saved checkpoint |
| Start system | None; Scrum declares no start-system caller |
| Schedule / interval | None |
| Family relation | Parent Refine Backlog by issue and path; Core keeps no map of profile variants |
| Limits | Five issues per run; the cap on active work across runs is a deployment setting |

## Connected work

- [Plan Sprint · Scrum](../sprint-planning/SKILL.md)
  consumes the refined Stories; the Product Owner runs it until the Sprint Planning Coordinator role is registered and keeps the product decision.
- [Scrum process overview](../../../docs/scrum/process/flow-tree.md).

## Known gaps

- The cap on active work across runs has no recorded value; it stays a deployment
  setting until the owner fixes one.
- Product Owner resolution `discovery-po-meeting-refinement-resolve` is still planned (parent gap): until it is active,
  Product Owner decides directly on the recommendation of the Refinement Coordinator, as the parent says.

