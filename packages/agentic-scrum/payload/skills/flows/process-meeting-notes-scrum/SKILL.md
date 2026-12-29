---
name: process-meeting-notes-scrum
description: Scrum variant of the Core Process Meeting Notes Flow that selects reviewed Meeting Notes from the configured meeting sources (or named Notes), binds the Scrum meeting route (approved agenda placements and linked-issue comments with verified return links) to the card sent to Meeting Action Processor, and runs only on the owner's manual request.
status: active
---

Issue: Process Meeting Notes · Scrum · Parent: Process Meeting Notes (skills/flows/process-meeting-notes) · Entry: Meeting Action Processor

# Process Meeting Notes · Scrum

This variant binds the Core Flow Process Meeting Notes (`skills/flows/process-meeting-notes`) to the
Scrum profile. The Core Flow keeps the action admission rule, the action card preset,
return acceptance, the completion decision and recovery. This file adds the Scrum
selection from the configured meeting sources (no stage queue), the Scrum route and
the manual launch. Selecting
this binding starts no other Flow.

## Purpose and trigger

**Outcome.** The actions a human approved in reviewed Scrum Meeting Notes reach their
owners: agenda placements in the right meeting, comments on linked issues, approved
document changes and approved Spikes, each with a verified return link.

**Trigger.** Manual only: the owner asks the Gardener for a pass. Scrum declares no
start-system caller, no schedule and no interval. Each run resumes its saved
checkpoint; an empty selection ends the pass; the next request reads eligibility fresh.

## Scrum context selection

Scrum reads the configured meeting sources, not a stage queue. No Cadence stage
(Project "Flow" field) is read or required.

| Rule | Scrum value |
| --- | --- |
| Source | The deployment's configured meeting sources: the Notes of the selected meeting binding ([meeting workspace policy](cadence-resource:@cadence-garden/agentic-scrum/scrum-base:docs/scrum/meeting-workspace.md)), each tracked as an open item labelled `area/meeting-notes` |
| Eligible | Status `In Progress` (the meeting-inputs entry status) and at least one explicitly approved action (`Approved`, or `Auto-approved` within the confirmed policy) with an assignee and no verified return link yet. `Awaiting decision`, `Discuss in meeting`, `On hold` and `Skip` stay withheld (parent rule) |
| Order and limit | Board order; one Notes item per invocation (parent limit) |
| Named items | "Run on ITEM-41": the owner's named Notes item is the only candidate; it still passes every check above, and one that fails is reported with the failed check and gets no writes |
| Claim | This run's checkpoint; the Status is already `In Progress` and is not rewritten |
| Unbound | No configured meeting source, an unbound `area/meeting-notes` label, or no `In Progress`/`Done` status option: the pass stops with `blocked: unbound:<name>` before any claim or write |
| Core binding | This table is Scrum's declaration under the Core profile selection binding (Core 0.2.11 or later) of Process Meeting Notes: `Meeting Notes / Ready` and `/ Done` are only the process-neutral default; Scrum completes the Notes with Status `Done` |

## Participants (delta vs parent)

| Participant | Change for Scrum |
| --- | --- |
| Meeting Action Processor | Same executor of `process-approved-meeting-notes-actions (skills/meetings/process-approved-meeting-notes-actions)`; receives the Scrum meeting route on the card |
| Publisher | In Scrum also writes agenda placements (`publication-execute`) in configured calendar occurrences; every write goes through Publisher ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)) |
| Spike Coordinator, Product Owner | Unchanged from the parent |

## Steps

Parent steps S1 to S6 apply. Scrum changes only these points:

| Parent step | Scrum-specific behavior |
| --- | --- |
| S3 Fill and send card | Fill the preset below with the Scrum route; attach the one selected Notes issue |
| S4 Execute | Agenda placements and linked-issue comments follow the meeting route below |
| S5 Accept | Also check that every agenda placement and linked-issue comment carries a verified return link to the source Notes |

## Profile values

| Setting | Scrum value |
| --- | --- |
| Approved actions | Agenda placements and linked-issue comments with verified return links, approved document changes and approved Spikes |
| Question routing | Under `discovery-open-questions-route` (meeting route): use configured calendar occurrences and verified agenda links |
| Calendar / agenda work | Permitted in this profile for approved actions |

## Ticket preset values this variant sets

Card: Process Meeting Notes ticket of Skill
`process-approved-meeting-notes-actions`. Preset `process-meeting-notes.flow.176.entry.v1` belongs to the Core Flow
family; this variant fills it with:

| Field | Scrum value |
| --- | --- |
| Initiator | Kind `Flow`, initiator `Process Meeting Notes · Scrum` |
| Target | Meeting Action Processor / Skill `process-approved-meeting-notes-actions` |
| Profile | `Scrum`, meeting route |
| Scope and authority | Calendar and agenda work permitted for approved actions in configured occurrences |
| Input | One selected and claimed Notes issue |
| Return | This Flow's checkpoint |

## Completion

Parent completion applies with the Scrum write: this Flow alone completes the Notes,
only after every required authorized action, document change and linked Spike is
verified, by Status `In Progress` → `Done` on the Notes item through
[Scrum routing](../../../docs/scrum/additions/backlog-curator.md#scrum-routing)
(no `Meeting Notes / Done` stage). Each resulting Spike is created at Status
`In Progress` (approved), where Refine Spikes · Scrum selects it.

## Profile context

From Core: Scrum executes approved agenda placements and linked-issue comments
with verified return links.

From Core, retained verbatim as the issue records it:

> **Profile routing (Core):** Apply area ownership and profile routing `discovery-open-questions-route` to reviewed Next Steps. Scrum executes approved agenda placements and linked-issue comments with verified return links. Honor Auto-approved and Awaiting decision dispositions, reconcile stable action/destination identities on replay, and return verified output links to the source Notes.
>
> The owning Product Owner or caller moves source Notes to **Meeting Notes / Done** only after all required authorized actions, document changes and linked research outputs are verified. This bounded per-action Skill returns its receipt and outstanding scope; it does not make that completion decision. Each resulting Spike has its own Spike Refinement / Ready entry.
>
> Generate meeting notes hands explicitly approved agent assignments to the separately invoked Meeting Action Processor. The Product Owner retains the approval scope.

In Scrum the stage names in this quote read as Scrum board state: **Meeting Notes /
Done** is the Notes item's Status `Done`; a **Spike Refinement / Ready** entry is an
approved Spike at Status `In Progress`.

## Recovery (delta)

- An agenda placement whose calendar occurrence cannot be confirmed is blocked with
  its decision owner; the other actions continue (parent rule for independent
  actions).
- A replay reconciles stable action and destination identities, so no agenda item or
  comment is placed twice.

## Launch configuration (manual)

| Setting | Scrum binding |
| --- | --- |
| Start | Started by the owner through the Gardener; each run resumes its saved checkpoint |
| Start system | None; Scrum declares no start-system caller |
| Schedule / interval | None |
| Identity | Deployment id, profile `Scrum`, Process Meeting Notes · Scrum |
| Family relation | Parent Process Meeting Notes by issue and path; Core keeps no map of profile variants |
| Limits | One Notes item per invocation (parent); active work across runs: deployment setting |

## Connected work

- Upstream: [Summarize Transcripts · Scrum](../summarize-transcripts-scrum/SKILL.md)
  produces the Notes a human reviews.
- Downstream: approved Spikes wait at Status `In Progress` for
  [Refine Spikes · Scrum](../refine-spikes-scrum/SKILL.md), started separately.

## Known gaps

- Production Publisher bindings for agenda placement and runtime adoption of the
  Processor are not verified (parent gaps).
- Which calendars count as configured occurrences for Scrum is a deployment setting.

