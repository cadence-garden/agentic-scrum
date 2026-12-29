---
name: promote-spikes
description: Core Flow that takes one Spike with an accepted lead PO Resolution and an approved action plan through the profile's selection binding (default: the Spike Promotion queue), has the Backlog Curator carry out the approved actions and completes the source Spike only after every resulting item, document and link is verified.
---

Entry: Backlog Curator

# Promote Spikes

Standard: Flow standard. Exemplar: [Refine Backlog](../refine-backlog/SKILL.md).

## Purpose and trigger

**Outcome.** The agreed result of a finished Spike reaches the backlog exactly as approved: each approved action produces its new item (entering `Refinement / Ready`), document or relationship, nothing is created twice, and the source Spike is closed out (the profile's completion state, default `Spike Promotion / Done`) only when all of it is verified.

**Division of work.** This Flow forms the input (queue, order, claim), fills the ticket, accepts the return and decides source completion. The Skill [discovery-backlog-spike-promote](../../backlog-curator/discovery-backlog-spike-promote/SKILL.md) carries out the promotion and validates input integrity only; an invalid Spike comes back untouched as `invalid_input:<reason>`.

**Trigger.** A manual request through the installed profile's Gardener, or the variant's scheduler trigger (variant schedules are configured paused). Exactly one installed profile variant is resolved per invocation. An empty or deferred selection ends the pass.

**Non-goals.** No reopening of findings, no iteration selection, no Delivery, merge or release, no start of an unapproved downstream Flow.

## Inputs and participants

### Context selection (the profile's selection binding)

**Profile selection binding.** Selection, eligibility, claim and completion states are a binding the launching profile variant declares. The stage values in this section are the process-neutral default, used only when no profile declares a binding. A variant may replace the selection (for example `process/…` labels, Status or a named item), the claim and the completion state, provided it keeps this Flow's integrity checks: the exact item, no duplicates, a claim recorded before dispatch and read-back of every write. A process profile never has to use a Cadence stage (the Project "Flow" field). A declared binding that is missing or unverified blocks selection; it is never guessed.

| Rule | Value |
| --- | --- |
| Source | An open, unarchived Spike on the board the profile's binding names, with a stable Resolution permalink and revision. |
| Queue | Default: Flow `Spike Promotion`, Status `Ready`. The selection step claims the item and verifies `In Progress` before dispatch. |
| Approval | The Resolution is accepted by the lead PO and a human approval covers the exact action-plan revision. Findings without an accepted plan are not selected. |
| Order | Ascending numeric `Order`, unranked last; ties by issue URL or item ID. |
| Limit | One Spike per invocation (the Skill's per-call input). |
| Profile | The launching variant's profile; it declares the status Skill used for status effects. |

### Participants

| Participant | Role in this Flow | Skill and ticket |
| --- | --- | --- |
| Backlog Curator | Receives the ticket, executes the approved actions in order, reconciles existing work first | [discovery-backlog-spike-promote](../../backlog-curator/discovery-backlog-spike-promote/SKILL.md) · [ticket](../../backlog-curator/discovery-backlog-spike-promote/ticket.md) |
| Backlog Curator (same owner) | Creates each approved new item, or reuses the matching existing one | [po-backlog-delegate-publisher-issue-create](../../backlog-curator/po-backlog-delegate-publisher-issue-create/SKILL.md) · [ticket](../../backlog-curator/po-backlog-delegate-publisher-issue-create/ticket.md) |
| Backlog Curator (same owner) | Applies each approved change or relationship to an existing item | [po-backlog-delegate-publisher-issue-update](../../backlog-curator/po-backlog-delegate-publisher-issue-update/SKILL.md) · [ticket](../../backlog-curator/po-backlog-delegate-publisher-issue-update/ticket.md) |
| Status Skill of the selected profile | Status effects as the profile binds them (defaults: children to `Refinement / Ready`, source to `Spike Promotion / Done`) | Declared by the profile variant; not part of Core |
| Publisher | Performs every write and document persistence; returns receipts ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)) | Called by the Curator, never by this Flow |
| Product Owner | Accepts the Resolution and holds final product acceptance (upstream of this Flow) | Approval owner |

## Steps and handoffs

```mermaid
flowchart LR
  T[Trigger] --> S[Pick first eligible Spike, claim, verify In Progress]
  S -->|none| E[End pass]
  S --> D[Fill ticket, send to Backlog Curator]
  D --> X[Per action: reconcile, create / update / link / document via Publisher]
  X --> A{Return acceptance}
  A -->|all actions verified| V[Verify children Refinement / Ready, source Spike Promotion / Done]
  A -->|partial / blocked| H[Keep checkpoint, outstanding actions, decision owner]
```

| Step | Actor / Skill | Inputs | Outputs | Next condition |
| --- | --- | --- | --- | --- |
| 1 Select and claim | This Flow | Profile selection binding, claims, saved checkpoint | One Spike claimed and its claim read back (default `In Progress`) | None eligible: end. |
| 2 Fill and send | This Flow → Backlog Curator | Ticket from the preset below; source Spike and Resolution attached | Acknowledgement only | Dispatch binding verified; otherwise blocked. |
| 3 Promote | Curator runs [discovery-backlog-spike-promote](../../backlog-curator/discovery-backlog-spike-promote/SKILL.md) | The ticket, approved action list with stable action IDs | Per-action result | Each action reconciles existing work before any write. |
| 3a Create | Curator runs [issue-create](../../backlog-curator/po-backlog-delegate-publisher-issue-create/SKILL.md) | Frozen payload of one approved new item | Item identity and readback, or the gap | Reuse a matching item instead of creating a second. |
| 3b Update / link | Curator runs [issue-update](../../backlog-curator/po-backlog-delegate-publisher-issue-update/SKILL.md) | One exact approved change or relationship | Saved revision and readback | Missing binding blocks only this action. |
| 3c Document / status | Publisher document persistence; the profile's status Skill | Approved document payloads; status effects | Receipts and readback | A missing status adapter returns blocked. |
| 4 Accept and complete | This Flow | Output | Verified action-to-artifact map; source completion decision | See acceptance. |

### Ticket preset filled by this Flow

Schema: Promote Spikes · Ticket contracts (inherits Request and Callback). Concrete handoff presets for the create, update and status calls live with the Backlog Curator.

| Field | Value |
| --- | --- |
| Identity | Preset `promote-spikes.flow.179.entry.v1`; initiator kind `Flow`, initiator the resolved variant; stable request and upstream IDs and run/step, kept on retry. |
| Recipient / target | Backlog Curator / Skill; Flow preset, Skill and contract revisions pinned. |
| Input selection | Source Spike and its research, the accepted Resolution permalink and revision, the approved action list with stable action IDs, payloads, destinations and dependency endpoints. |
| Prior work | The existing artifact map and receipts per action identity; pass checkpoint. |
| Scope and authority | Human approval of the exact plan revision; permitted create, update, link, document and status effects and their destinations. No iteration selection, Delivery, merge or release. |
| Bindings | the create Skill on its ticket, the update Skill on its ticket, the profile's status Skill and its ticket, Publisher document persistence; all writes through Publisher. |
| Bounds | Finite overall and per-action budgets, attempt cap and used count, stop condition, fallback owner. |
| Return route | Exact immediate destination; correlation, original return chain and checkpoint saved before handoff. |
| Expected output | Per-action result with verified links and relationships, completion readback, remaining actions with next owner. |

## Outputs

- New backlog items, one per approved creation, each at `Refinement / Ready` and therefore selectable by [Refine Backlog](../refine-backlog/SKILL.md).
- Updated items, documents and directed relationships exactly as approved.
- The action-to-artifact map with receipts, and the source Spike at `Spike Promotion / Done` when complete.
- An explicitly empty approved action list is a valid outcome and can complete the source.

## Completion and verification

The source Spike moves to its completion state (the profile's binding, default `Spike Promotion / Done`) only when this Flow has verified, from the returned receipts and its own readback:

1. The result correlates with the Resolution revision, the action identities and the request ID sent.
2. Every approved action has its artifact: each new child read back at `Refinement / Ready`, each document saved, each directed relationship present.
3. No action produced a duplicate item.

A Publisher receipt alone does not complete the source. Partial, blocked or failed results keep the checkpoint, the outstanding actions and the decision owner and are never reported as Done.

## Recovery

- **Replay or delayed callback.** Keep request identity and reuse saved receipts; a late callback never creates a second child.
- **Overlapping triggers.** Reconcile the same request and claim; only one run works on a Spike.
- **Missing binding.** Blocks only the affected action; independent approved actions may continue.
- **Invalid input.** The Spike is returned untouched as `invalid_input:<reason>`; release the claim.
- **Cancellation.** Stop before the next action; keep the artifact map and record the remaining actions.

## Launch configuration

| Setting | Binding |
| --- | --- |
| Start | Through the installed profile's variant: by its start system only when that profile registers the variant; otherwise a manual request through that profile's Gardener. |
| Family registration | `register: false`. |
| Target | Backlog Curator with Skill and the preset above. |
| Schedule | Each variant reads its own `Loop Interval` (minutes); variant schedules are configured paused. |
| Limits | One Spike per invocation plus per-action bounds; claims and checkpoint preserved. |

## Known gaps

- The status Skill and its ticket are declared by each profile variant; Core holds no status Skill, so a variant without one returns the status effects blocked.
- Write bindings through Publisher are declared but not exercised for this chain; the Backlog Curator owner binding needs its own evaluation before adoption.
- A profile's set-forming owner caller is still to be recorded in its variant.

## Metadata

| Setting | Value |
| --- | --- |
| compute | mechanical |

