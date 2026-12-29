---
name: refine-spikes
description: Core Flow that takes eligible Spikes one at a time through the profile's selection binding (default: the Spike Refinement queue), fills the Refine Spikes ticket and hands each to the Spike Coordinator, then accepts only a correlated, evidenced investigation result or keeps an explicit partial or blocked checkpoint.
---

Entry: Spike Coordinator

# Refine Spikes

Standard: Flow standard. Exemplar: [Refine Backlog](../refine-backlog/SKILL.md).

## Purpose and trigger

**Outcome.** Each Spike waiting for investigation is investigated by everyone who has to contribute, its findings land in one research record, and it comes back either with evidence that Product Owner can decide on (and, when accepted, a Resolution) or with an explicit checkpoint naming what is missing and who holds it. Nothing is reported finished that was not evidenced.

**Division of work.** This Flow owns selection, claims, the filled ticket, dispatch to the owner, return acceptance and the launch configuration. The Skill [discovery-backlog-spike-refinement](../../spike-coordinator/discovery-backlog-spike-refinement/SKILL.md) owns the investigation procedure, the Designer, QA and Senior Developer order, optional source lookups, the research Task branch and the human gates; it re-checks input integrity only. This Flow does no research and runs no Q&A session.

**Trigger.** A manual request through the installed profile's Gardener, or the scheduled task *Discovery · Spike Refinement* of exactly one resolved profile variant (variant schedules start paused; this definition activates nothing). An empty or fully blocked selection ends the pass.

**Non-goals.** No Spike creation, no Resolution acceptance, no proof of concept decision, no automatic start of [Answer Questions](../answer-questions/SKILL.md) or [Promote Spikes](../promote-spikes/SKILL.md), no Delivery.

## Inputs and participants

### Context selection (the profile's selection binding)

**Profile selection binding.** Selection, eligibility, claim and completion states are a binding the launching profile variant declares. The stage values in this section are the process-neutral default, used only when no profile declares a binding. A variant may replace the selection (for example `process/…` labels, Status or a named item), the claim and the completion state, provided it keeps this Flow's integrity checks: the exact item, no duplicates, a claim recorded before dispatch and read-back of every write. A process profile never has to use a Cadence stage (the Project "Flow" field). A declared binding that is missing or unverified blocks selection; it is never guessed.

| Rule | Value |
| --- | --- |
| Source | An open, unarchived Spike on the board the profile's binding names, readable with its current revision. |
| Queue | The launching variant's configured selection; default Flow `Spike Refinement`, Status `Ready`. The selection step claims the item before dispatch; a claim held by another run excludes it. |
| Prior work | Existing research record, contributions, child research Tasks and the saved checkpoint are inputs, not a reason to skip. A completed unchanged investigation is reported from its record. |
| Order | As the launching variant's board configuration declares; this Flow adds no ranking of its own. |
| Limit | One Spike per dispatch; the pass continues to the next eligible Spike only after the previous result or checkpoint is saved, within the variant's finite pass, active and attempt bounds. The Skill accepts at most five per call. |
| Profile | The launching variant's profile; it declares the area route default and any stage adapter. |

### Participants

| Participant | Role in this Flow | Skill and ticket |
| --- | --- | --- |
| Spike Coordinator | Receives the ticket, coordinates the investigation and assembles the decision package | [discovery-backlog-spike-refinement](../../spike-coordinator/discovery-backlog-spike-refinement/SKILL.md) · [ticket](../../spike-coordinator/discovery-backlog-spike-refinement/ticket.md) |
| Designer | Design constraints or an evidenced applicability answer, first for functional UI Spikes | Spike case on the contribution extension |
| QA | Expectations, risks, test costs; observations for an approved PoC | Spike case on the contribution extension |
| Senior Developer | Feasibility and approach comparison; runs only a human-selected PoC | Spike case on the contribution extension; PoC Skill · its ticket |
| Source researchers | Optional backlog, documentation, history or communications lookups the Skill selects | [](../../backlog-researcher/discovery-po-spike-backlog-research/SKILL.md), [](../../research/discovery-po-spike-documentation-research/SKILL.md), [](../../research/discovery-po-spike-history-research/SKILL.md), [](../../research/discovery-po-spike-communications-research/SKILL.md) · tickets– |
| Backlog Curator | Creates an optional child research Task when that is the chosen record | [po-backlog-delegate-publisher-issue-create](../../backlog-curator/po-backlog-delegate-publisher-issue-create/SKILL.md) · [ticket](../../backlog-curator/po-backlog-delegate-publisher-issue-create/ticket.md), `request_kind: research-task` |
| Product Owner | Accepts the Resolution or returns pending, clarify, defer or stop; holds final product decisions | Decision package |
| Publisher | Performs every write the owners compose (record, comments, child Task) and returns receipts ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)) | Called by the owning Assistants, never by this Flow |

## Steps and handoffs

```mermaid
flowchart LR
  T[Trigger] --> S[Resolve one variant, pick eligible Spike, claim]
  S -->|none| E[End pass]
  S --> C{Context, authority, bounds resolved?}
  C -->|no| B[Return blocked: missing input, owner, wake condition]
  C -->|yes| D[Fill ticket, send to Spike Coordinator]
  D --> R[Skill: contributions, lookups, PO decision, human gates]
  R --> A{Correlated evidenced return?}
  A -->|yes| V[Validate OUT, save checkpoint, next eligible Spike]
  A -->|no| P[Save waiting or partial checkpoint]
```

| Step | Actor / Skill | Inputs | Outputs | Next condition |
| --- | --- | --- | --- | --- |
| 1 Resolve and select | This Flow | Variant wrapper, profile selection binding, claims, saved checkpoint, source revisions | One Spike claimed, its revisions and existing research | None eligible or bounds reached: end. |
| 2 Fill | This Flow | Ticket from the preset below | Filled card | A missing required input or binding returns blocked before any effect. |
| 3 Send | This Flow → Spike Coordinator | Card with the Spike and its evidence attached | Acknowledgement only | Dispatch binding verified; an acknowledgement is not execution. |
| 3a Contribute | Inside [](../../spike-coordinator/discovery-backlog-spike-refinement/SKILL.md): Designer, QA, Senior Developer in context order; optional lookups and research Task | Their own tickets, issued by Spike Coordinator | Attributed contributions in one record | A missing response never fills the join. |
| 3b Decide | Inside: Product Owner; human for any PoC | Decision package | Accepted Resolution, or pending with owner | PoC only on an exact human selection. |
| 4 Accept the return | This Flow | Output | Validated result or checkpoint; return to the original caller | See completion. Then the next eligible Spike within bounds. |

### Ticket preset filled by this Flow

Schema: Refine Spikes · Ticket contracts (inherits Request and Callback). The presets for contributions, lookups, the PoC and the research Task belong to Spike Coordinator.

| Field | Value |
| --- | --- |
| Identity | Caller-owned preset of this Flow; initiator kind `Flow`, initiator the resolved variant of Refine Spikes; stable request and upstream IDs and run/step, kept on retry. |
| Recipient / target | Spike Coordinator / Skill; preset, Skill and schema revisions pinned. |
| Input selection | The selected Spike and its current revisions, the decision to unlock, source passages, known facts, affected domains; selection and claim evidence. |
| Prior work | Existing research record, contributions, child research Tasks, saved checkpoint. |
| Routes | The variant's profile and context; accountable domain routes as the profile declares. |
| Scope and authority | Approved research scope, permitted record destinations and effects; any human PoC decision passes through unchanged. No Promotion, Q&A, Delivery or stage write is implied. |
| Bounds | Finite pass, active and attempt bounds, stop condition, fallback owner. |
| Return route | Immediate callback destination, correlation, original caller and checkpoint saved before dispatch. |
| Expected output | Findings, questions, decision and handoff groups of the contribution extension, or the partial or blocked checkpoint with next owner and wake condition. |

## Outputs

- Per Spike: the linked research record with attributed contributions, open questions with answering owners, the Product Owner decision or its pending state, and an accepted Resolution permalink with exact actions when one exists.
- The candidate disposition `Spike Refinement / Done` when the declared research criteria are met. Its completion write is the profile's binding; a variant may record it without a stage write. The default stage is written only by a separately authorized board stage adapter of the binding that preserves unrelated fields and reads the same Spike back; without it the transition stays unverified.
- The Flow's record: saved checkpoint, released or kept claims, and the list of Spikes waiting with their pending owner.

The selected profile's return routing decides the next stage (`Questions / Ready`, or `Spike Promotion / Ready` after an accepted Resolution); this Flow starts neither.

## Completion and verification

A Spike counts as refined in this pass only when, from the returned output and receipts:

1. The return correlates with the request ID, the Spike input revision and the Skill and schema revisions sent.
2. The research record exists at a read-back revision, and every required contribution is present as `included`, evidenced `not-applicable` or searched `no-match`; nothing is `missing_response`.
3. Product Owner's decision is reported as it actually stands: an accepted Resolution reference, or pending with the answering owner.
4. A Publisher receipt alone, or a schedule entry, is not completion.

Anything less is saved as waiting, partial or blocked with the checkpoint, the pending owner and the wake condition, and is never reported as Done.

## Recovery

- **Overlapping triggers.** Reuse the saved claim and checkpoint; never run a second operation on the same Spike.
- **Late or duplicate return.** Reconcile with the original request and its saved disposition before continuing.
- **Missing input or binding.** Return blocked before effects; independent Spikes may still proceed.
- **Invalid input.** The Skill returns the Spike untouched as `invalid_input:<reason>`; release the claim.
- **Cancellation.** Stop before the next dispatch; keep evidence and partial effects.
- No automatic retry, escalation, Questions, Promotion or downstream execution is introduced here.

## Launch configuration

| Setting | Binding |
| --- | --- |
| Start | Through the installed profile's variant: by its start system only when that profile registers the variant; otherwise a manual request through that profile's Gardener. Manual one-time requests keep provenance and use the same ticket route. |
| Family registration | `register: false`. |
| Target | Spike Coordinator with Skill and the preset above. |
| Schedule | Scheduled task *Discovery · Spike Refinement*; trigger, interval, enabled state, missed and overlap behaviour are variant settings, resolved before activation. |
| Limits | One Spike per dispatch, variant pass and active limits; claims and checkpoint preserved. |

## Known gaps

- The board stage adapter for `Spike Refinement / Done` is a binding of the deployment; the older label-based source is not that adapter.
- The Spike Coordinator owner binding for this revision needs its own evaluation and adoption; earlier evidence does not qualify it.
- Reader acquisition sites for new source lookups, the research Task create binding through Publisher, and combined communications mode remain open bindings owned in Spike refinement.

## Metadata

| Setting | Value |
| --- | --- |
| compute | mechanical |

