---
name: summarize-transcripts-scrum
description: Scrum variant of the Core Summarize Transcripts Flow that reads transcripts from the configured meeting sources (or a named transcript), binds the Scrum question routing, backlog classification and board option names to each transcript card sent to Meeting Coordinator, and runs only on the owner's manual request.
status: active
---

Issue: Summarize Transcripts · Scrum · Parent: Summarize Transcripts (skills/flows/summarize-transcripts) · Entry: Meeting Coordinator

# Summarize Transcripts · Scrum

This variant binds the Core Flow Summarize Transcripts (`skills/flows/summarize-transcripts`) to the
Scrum profile. The Core Flow keeps the Notes card preset, return acceptance and
recovery. This file adds the Scrum selection from the configured meeting sources (no
stage queue), the Scrum values and the manual launch. Selecting this binding starts no
other Flow.

## Purpose and trigger

**Outcome.** Every eligible Scrum meeting transcript becomes verified, source-linked
Meeting Notes, with questions routed to a respondent and a meeting in this profile.

**Trigger.** Manual only: the owner asks the Gardener for a pass. Scrum declares no
start-system caller, no schedule and no interval. Each run resumes its saved
checkpoint; an empty selection ends the pass; the next request reads eligibility fresh.

## Scrum context selection

Scrum reads the configured meeting sources, not a stage queue. No Cadence stage
(Project "Flow" field) is read or required, and no transcript issue on the board is
needed. One transcript per card. The Skill receives only that input and checks its
integrity.

| Rule | Scrum value |
| --- | --- |
| Source | The deployment's configured, explicitly permitted meeting sources, searched with `discoverTranscripts` under the [meeting workspace policy](cadence-resource:@cadence-garden/agentic-scrum/scrum-base:docs/scrum/meeting-workspace.md): confirmed meeting identity, title and occurrence, finite page, candidate and time budgets; shared locations only with shared-source authority; never an account-wide search |
| Eligible | A unique verified transcript match with complete coverage for a confirmed occurrence that has no saved Notes carrying this transcript's source reference |
| Order and limit | Newest occurrence first; per-pass pickup is a deployment setting |
| Named items | "Run on <transcript or occurrence>": the owner's named transcript reference or meeting occurrence is the only candidate; it still passes every check above, and one that fails is reported with the failed check and gets no writes |
| Claim | This run's checkpoint keyed by the transcript source reference and revision; the source is never moved or relabelled |
| Input | The full meeting transcript of the selected project; only evidenced associations. An unknown meeting identity blocks merging into an existing Notes document |
| Unbound | No configured meeting source, no permitted read authority for it, or an unbound `area/meeting-notes` label for the saved Notes: the pass stops with `blocked: unbound:<name>` before any read beyond the binding check |
| Core binding | This table is Scrum's declaration under the Core profile selection binding (Core 0.2.11 or later) of Summarize Transcripts, which names configured meeting sources and a named transcript as valid selections: the board queue and `Meeting Transcript / Done` are only the process-neutral default, and no source-status adapter is needed in Scrum |

**Bindings.** The parent leaves two option names to the profile for its default
selection; a variant with its own selection binding may leave them unused. Scrum names
them for parent compatibility. `record_issue_type` excludes a Sprint Record from what the
sources return; `unscheduled_window` is unused while selection reads meeting sources:

| Binding | Scrum value |
| --- | --- |
| `record_issue_type` | `Sprint Record` |
| `unscheduled_window` | `Unsprinted` |

Both options come from the Scrum board addition [board-standard.md](../../../docs/scrum/additions/board-standard.md)
(Board standard · Scrum addition).

## Participants (delta vs parent)

| Participant | Change for Scrum |
| --- | --- |
| Meeting Coordinator | Same executor of `discovery-meeting-notes-process` (`skills/meetings/discovery-meeting-notes-process`); receives the Scrum profile on the card |
| Backlog Curator | Classifies a proposed backlog action with the Scrum classifier `discovery-po-backlog-item-classify`; Meeting Coordinator calls it through its own Scrum preset, only when Notes propose a backlog action |
| Publisher | Unchanged: every write goes through Publisher ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)) |

## Steps

Parent steps 1 to 7 apply. Scrum changes only these points:

| Parent step | Scrum-specific behavior |
| --- | --- |
| 3 Fill card | Fill the preset with the values below; each selected and claimed transcript gets its own card |
| 4 Delegate | Inside the Skill, question routing and classification use the Scrum values below |
| 5 Accept | Also check that the Scrum profile, routing and bindings were applied |

## Profile values

| Setting | Scrum value |
| --- | --- |
| Question routing | Under `discovery-open-questions-route` (meeting route): name the respondent and the nearest suitable calendar occurrence, which may be another meeting series; keep alternatives and verified agenda links |
| Classification | A proposed backlog action goes to the Scrum classifier `discovery-po-backlog-item-classify` through Backlog Curator |
| `work_stream` | `Lane`, the Scrum board field (options 1 to 4, [board-standard.md](../../../docs/scrum/additions/board-standard.md)). Binds the work-stream name of step 3 of `discovery-meeting-notes-process` (skills/meetings/discovery-meeting-notes-process); the attribution rule itself stays in Core |

## Ticket preset values this variant sets

Card: Summarize Transcripts ticket of Skill
`discovery-meeting-notes-process`. Preset `summarize-transcripts.flow.184.entry.v1` belongs to the Core Flow
family; this variant fills it with:

| Field | Scrum value |
| --- | --- |
| Initiator | Kind `Flow`, initiator `Summarize Transcripts · Scrum` |
| Target | Meeting Coordinator / Skill `discovery-meeting-notes-process` |
| Profile | `Scrum`, with the question routing and classification above |
| Input | One selected and claimed transcript issue |
| Return | This Flow's checkpoint |

## Completion

Parent completion applies with the Scrum source rule: Notes verified by readback
(saved as an item labelled `area/meeting-notes` at Status `In Progress`, carrying the
transcript's source link) and four research dispositions. The source transcript is not
moved: no `Meeting Transcript / Done` stage is written; the saved source link is what
makes the transcript ineligible on the next pass.

## Recovery (delta)

- A card returned without the Scrum profile applied is not accepted; it is resent
  with the same request identity after the profile field is fixed.
- A transcript whose meeting identity stays unknown is saved as new Notes or
  returned blocked; it is never merged into existing Notes.

## Launch configuration (manual)

| Setting | Scrum binding |
| --- | --- |
| Start | Started by the owner through the Gardener; each run resumes its saved checkpoint |
| Start system | None; Scrum declares no start-system caller |
| Schedule / interval | None |
| Family relation | Parent Summarize Transcripts by issue and path; Core keeps no map of profile variants |
| Limits | Per-pass pickup: deployment setting; active work across runs: deployment setting |

## Connected work

- [Prepare Meeting](../prepare-meeting/SKILL.md)
  prepares meetings separately; the callback of this Flow never starts it.
- [Process Meeting Notes · Scrum](../process-meeting-notes-scrum/SKILL.md)
  handles the actions a human approves in the saved Notes, as its own run.

## Known gaps

- The per-pass and active limits have no recorded values; deployment settings until
  the owner fixes them.
- Runtime adoption of Meeting Coordinator stays open (parent gap).

