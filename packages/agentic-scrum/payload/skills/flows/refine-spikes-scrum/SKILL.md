---
name: refine-spikes-scrum
description: Scrum variant of Refine Spikes that selects approved Spikes (Status In Progress, no process/needs-attention, no accepted Resolution) or named Spikes, sends the filled card to the Spike Coordinator and saves either verified investigation evidence or a resumable checkpoint; started manually by the owner.
status: active
---

Issue: Refine Spikes · Scrum · Parent: Refine Spikes (skills/flows/refine-spikes) · Entry: Spike Coordinator

# Refine Spikes · Scrum

Profile wrapper of `Discovery · Refine Spikes` (agreed path `skills/flows/refine-spikes`). The parent keeps the common investigation cycle, claims, return acceptance and recovery; this file adds only the Scrum selection, preset values, routing of open questions and the manual launch. Standard: Flow standard.

## Purpose and trigger

**Outcome.** Each selected Spike ends the pass either with verified investigation evidence (the parent's `Spike Refinement / Done` disposition, recorded in Scrum without a stage write), or with a saved incomplete checkpoint that names what is still open. Unanswered decision questions and pending human acceptance stay explicit.

**Trigger.** A manual request from the owner through the Gardener. No start-system caller, no schedule. An empty queue ends the pass; after each item the next eligible one is considered until the eligible set is exhausted or no unblocked item can proceed.

## Scrum context selection

| Context | Scrum rule |
| --- | --- |
| Board | Classic Scrum board: work type, Status and `process/…` labels. No Cadence stage (Project "Flow" field) is read or required. |
| Issue set | Open items of work type Spike at Status `In Progress` (the board's Approved spikes view), without `process/needs-attention` and without a Resolution the Product Owner already accepted, in board order. One Spike per card. |
| Named items | "Run on ITEM-41": the owner's named Spikes narrow the set to exactly those, in the given order. Each still passes every check above; one that fails is reported with the failed check and gets no writes. |
| Claim | This run's checkpoint; the Status is already `In Progress` and is not rewritten. |
| Unbound | No Spike work type option, no `In Progress` status option or an unbound `process/needs-attention` label: the pass stops with `blocked: unbound:<name>` before any claim or write. |
| Core binding | This table is Scrum's declaration under the Core profile selection binding (Core 0.2.11 or later) of Refine Spikes: the `Spike Refinement` queue and the `Spike Refinement / Done` stage write are only the process-neutral default. Scrum records the disposition without a stage write and routes by labels. |
| Attachments | The Spike with its source evidence and any existing research record. |
| Prior work | Spikes claimed by another run are skipped; the saved checkpoint is resumed first. |
| Limits | Max new per pass: set by this variant's deployment; max active across passes: deployment setting. |
| Next | Applied after acceptance by [Scrum routing](../../../docs/scrum/additions/backlog-curator.md#scrum-routing) (Backlog Curator · Scrum addition): while decision questions are open the Spike waits on its question cards (Status stays `In Progress`); this variant writes and requests no label, and only the top Gardener requests `process/needs-attention`, via scrum-route (Scrum routing by question card IDs); or no change after the Product Owner accepts the Resolution: the accepted Resolution itself makes the Spike eligible for Promote Spikes. This variant starts neither. |

## Participants (delta vs parent)

| Participant | Scrum role |
| --- | --- |
| Spike Coordinator (agents/spike-coordinator/) | Entry. Runs `discovery-backlog-spike-refinement`; may investigate independent areas in parallel and joins the findings for the lead Product Owner. |
| Product Owner (agents/product-owner/) | Lead; bounds the investigation, reconciles evidence, routes remaining questions and keeps final Resolution acceptance. |
| Designer · Senior Developer | Domain research in the Designer, Dev order; the Senior Developer runs an approved proof of concept. QA is not a participant: in Scrum, QA writes only the refinement comment (see `profile_route`). |
| Human reviewer | Chooses the next action (test, accept findings, ask for clarification, defer or stop) and holds proof-of-concept authority separately. |
| Publisher ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)) | Performs every write the owning Assistants compose; this variant writes nothing itself. |

The Scrum Master is not a participant of this variant.

## Steps

The parent steps apply unchanged. Scrum adds:

| Step | Scrum delta |
| --- | --- |
| Select | Resume the checkpoint; then read Spikes at `In Progress` without `process/needs-attention` and without an accepted Resolution, or take the named Spikes and run the same checks. |
| Fill and send | Fill card Refine Spikes · Ticket contracts with the values below, attach the Spike, send card + Spike to the Spike Coordinator. An incomplete card comes back unexecuted with a reason. |
| Open questions | The lead Product Owner sends one `area` hop per question on the domain owner's question card (its Product Owner or Gardener), resolved through the deployment's ownership map (in Scrum, Question Router as a lookup, question escalation card), with the Spike and question reference, needed information, known facts and `sources_checked` (question cards in place of side channels). The Spike step is held at its checkpoint with `waiting_on_cards[]` and resumes once when every waited card has an answer, or on `stub_if_unanswered` past `answer_by`; with no stub it stays held and is reported. A later replacing answer is applied through `how_to_undo` without a second resume. Answers come back by the card callback, attributable and with evidence; unanswered or conflicting points stay open on the card and no agreement is invented. An owner the lookup cannot resolve goes to `bindings.unresolved_owner` with the step held and the gap reported, never to a free-text question. Scrum may take such a card's question into a suitable human meeting under Route open questions by area owner and meeting. |
| Return | Accept verified OUT only; otherwise keep the missing input or the partial effects with this variant's checkpoint. |

## Ticket preset values this variant sets

Schema: Refine Spikes · Ticket contracts; required fields as declared by `discovery-backlog-spike-refinement`.

| Field | Scrum value |
| --- | --- |
| Initiator | Kind `Flow`; initiator Refine Spikes · Scrum |
| Profile | `Scrum` |
| Recipient / target | Spike Coordinator / Skill `discovery-backlog-spike-refinement` |
| Input | Current selected Spike and its revision, selection and claim evidence, original context |
| Scope and authority | Permitted effects; finite pass, active and attempt bounds |
| Revisions | Exact preset, Skill and schema revisions |
| `profile_route` | QA's Spike contribution is off: `routes` carry no QA binding, so `discovery-backlog-spike-refinement` does not ask QA and records its absence as `not-applicable` with the Scrum profile as the basis (Core 0.2.12 or later). Domain route: each open question goes as one `area` hop on its domain owner's question card (that owner's Product Owner or Gardener), product decisions to the Product Owner. A meeting route through the project calendar ([Product Owner · Scrum addition](../../../docs/scrum/additions/product-owner.md)) is used only when the calendar binding is configured and verified |
| Return route | Immediate callback destination: this variant and its saved checkpoint |

Existing selection, scheduling fields, native parent and dependencies of the Spike are preserved.

## Completion

A Spike counts as refined only with returned investigation evidence that meets the declared research criteria and a candidate `Spike Refinement / Done` disposition, recorded as the evidence comment; no stage is written. The Scrum routing Skill then applies [Scrum routing](../../../docs/scrum/additions/backlog-curator.md#scrum-routing): while decision questions are open, no label from this variant; only the top Gardener requests `process/needs-attention`, via scrum-route (Scrum routing by question card IDs); the answers come through [Answer Questions · Scrum](../answer-questions-scrum/SKILL.md), after which this variant selects the Spike again; or, after an accepted Resolution, nothing: the Spike waits at `In Progress` for Promote Spikes (skills/flows/promote-spikes), which sets it `Done`. The investigation creates no downstream delivery issues, does not close the Spike, and no callback starts an unapproved downstream Flow.

## Recovery (delta)

- **Unfinished, pending review, deferred or stopped work** keeps its checkpoint; no stage write and no downstream call is inferred from it.
- **Missing domain answer.** The point stays open on the domain owner's card and the Spike step stays held at its checkpoint; the pass continues with the next eligible Spike.
- **Incomplete card or unverified owner binding.** Block only that dispatch and report the gap.

## Launch configuration (manual)

| Setting | Value |
| --- | --- |
| Start | Started by the owner through the Gardener; each run resumes its saved checkpoint. Scrum registers no start-system caller, no schedule and no interval. |
| Identity | Deployment id, profile `Scrum`, Refine Spikes · Scrum |
| Skills | `discovery-backlog-spike-refinement` |
| Limits | One selected wrapper per pass; per-pass and active limits from the deployment. |

## Known gaps

- The Core parent Refine Spikes is installed with Scrum Base (`skills/flows/refine-spikes/`). It names no preset id, so the preset is referenced by card Refine Spikes · Ticket contracts only.
- The pinned source does not itself write the board. The label write is Backlog Curator preset `scrum-route-v1`, declared with its rows in [Scrum routing](../../../docs/scrum/additions/backlog-curator.md#scrum-routing) (Backlog Curator · Scrum addition).
- The planned helper Skill named on Refine Spikes · Scrum is not activated.
- Product Owner caller-preset publication still depends on its current sprint coordination. A new catalog owner binding needs evaluation and adoption; existing source and released evidence do not qualify this revision.

