---
name: prepare-meeting
description: Scrum Flow that, on the owner's request through the Gardener, binds one upcoming discovery meeting occurrence, forms its ordered candidate issues and previous same-context Notes, sends the filled Prepare Meeting card to the Meeting Coordinator and accepts only an agenda whose save was read back.
status: planned
---

Issue: Prepare Meeting · Entry: Meeting Coordinator (agents/meeting-coordinator/) · Skill: `discovery-meeting-prepare` · Ticket: Prepare Meeting · Ticket contracts

# Discovery · Prepare Meeting

Scrum-owned Flow with no Core parent. Standard: Flow standard. Layout follows the Core Flow exemplar Refine Backlog (skills/flows/refine-backlog).

## Purpose and trigger

**Outcome.** Before a discovery meeting, the Product Owner and the human facilitator receive one saved agenda for that occurrence. Every item names the decision to be made, its options, an advisory recommendation and the evidence behind it, built from backlog questions that are still open and from questions earlier meetings of the same context left unanswered.

**Division of work.** The Flow decides *which* meeting and *which* material; the Skill decides *how* the agenda is prepared. This Flow owns context selection (meeting, occurrence, strategy, ordered candidate issues, previous Notes), the filled card, return acceptance, the completion decision and the launch configuration. The Skill [discovery-meeting-prepare](../../meeting-coordinator/discovery-meeting-prepare/SKILL.md) works only on what the card delivers and never re-selects.

**Trigger.** Only a manual request: the owner asks the Gardener to prepare one named occurrence. Each run resumes its saved checkpoint. No schedule, interval or start-system caller exists for this Flow in Scrum.

**Non-goals.** No answers, decisions, tasks or action items; no tracker, status, label, field or body writes; no board queue selection; no transcript requirement; no meeting execution. The callback starts no other Flow.

## Inputs and participants

### Context selection

| Context | Rule |
| --- | --- |
| Meeting | A confirmed reusable meeting context (type) plus one dated upcoming occurrence; audience `stakeholders`, `joint` or `team`. Scrum binds occurrences from the configured calendar. The date is metadata, not a transcript requirement. |
| Backlog | The confirmed project default backlog, or an explicit override for this occurrence, inside the authorized scope. Every issue type and status is eligible. |
| Strategy | Chosen here, never inside a Skill. `attention-window` by default: the ten highest-priority issues (verified order) whose labels include exactly `process/needs-attention`; skipped slots are not refilled. `epic-first` only on explicit request or confirmed project binding, with a positive candidate budget: open Epics highest first, each followed by its children (completed Spike findings that still wait for review lead), then orphan backlog issues. A board view title never implies a strategy. |
| Candidate issues | The ordered set the strategy produced, with its limit and evidence basis, attached to the card unchanged. |
| Named items | "Prepare with ITEM-41, ITEM-42": the owner's named issues replace the strategy's set, in the given order (at most ten). Each is still read and verified inside the authorized backlog scope; one that is unreadable or outside it is reported and left out. |
| Unbound | No configured calendar occurrence for the named meeting, or `process/needs-attention` not bound in the deployment while `attention-window` is the strategy: the pass stops with `blocked: unbound:<name>` and sends no card. No Cadence stage (Project "Flow" field) is read or required. |
| History | Previous Notes of the same meeting context, plus earlier lineage only through relevant continuation links. A first meeting counts only when explicitly confirmed; failed archive access is a gap, not a first meeting. |
| Output | The requested agenda identity and destination with its current revision, or verified absence. An unreadable output is not a missing one. |
| Board | The Flow selects no board queue items and writes no board fields, labels or statuses. |
| Respondents | Answering person or role per item through area ownership and profile routing `discovery-open-questions-route`; confirmed and tentative holders are distinguished, nobody is assigned. |

### Participants

| Participant | Role in this Flow | Skill and ticket |
| --- | --- | --- |
| Owner through the Gardener | Names the occurrence to prepare; the only start | none |
| Meeting Coordinator (agents/meeting-coordinator/) | Receives the filled card and runs the entry Skill | [discovery-meeting-prepare](../../meeting-coordinator/discovery-meeting-prepare/SKILL.md) (`discovery-meeting-prepare`) · [ticket](../../meeting-coordinator/discovery-meeting-prepare/ticket.md) (Prepare Meeting · Ticket contracts) |
| Backlog Researcher | Extracts still-open questions from the delivered candidates (dispatched by the Coordinator) | `discovery-po-meeting-prepare-backlog-research` · card Prepare backlog research · Ticket contracts · preset `prepare-backlog-v1` |
| Meeting History Researcher | Carries forward unanswered questions from the previous Notes chain | `discovery-po-meeting-prepare-history-research` (skills/research/discovery-po-meeting-prepare-history-research) · card Prepare history research · Ticket contracts · preset `prepare-history-v1` |
| Source Reader | Bounded reads for both researchers | `source-read` · card Bounded source read · Ticket contracts |
| Publisher | Saves the agenda the Coordinator composed and reads it back ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)) | `document-persist` · its card; called by the Coordinator, never by this Flow |
| Product Owner | Keeps product policy and final acceptance | none in this Flow |
| Human facilitator | Reviews the agenda and runs the meeting | none |

The Meeting Coordinator's Scrum route for this work is declared in [Meeting Coordinator · Scrum addition](../../../docs/scrum/additions/meeting-coordinator.md).

## Steps and handoffs

```mermaid
flowchart LR
  T[Owner request via Gardener] --> K[Resume checkpoint, reconcile existing agenda]
  K --> S[Bind occurrence, form candidates and Notes chain]
  S -->|context or occurrence missing| G[End pass with exact gap]
  S --> D[Fill card Prepare Meeting · Ticket contracts, send to Meeting Coordinator]
  D --> R[Skill `discovery-meeting-prepare`: two research branches, one agenda, Publisher save]
  R --> A{Return acceptance}
  A -->|readback + both dispositions| OK[Hand agenda to facilitator]
  A -->|partial or blocked| P[Keep draft, receipts, next owner, wake condition]
  A -->|failed, cancelled, uncertain save| U[Reconcile same output identity]
```

| Step | Actor / Skill | Inputs | Outputs | Next condition |
| --- | --- | --- | --- | --- |
| 1 Resume | This Flow | Saved checkpoint, existing agenda and its human edits | Prior work or verified absence | Always step 2. |
| 2 Select | This Flow | Request, meeting configuration, backlog, Notes archive | Occurrence, strategy, ordered candidates, Notes references, output identity | Missing meeting context or occurrence: end the pass with the precise gap. |
| 3 Fill and send | This Flow → Meeting Coordinator | Card Prepare Meeting · Ticket contracts from the preset below, inputs attached | Acknowledgement (not completion) | Dispatch binding verified; otherwise blocked. |
| 4 Prepare | Coordinator runs [`discovery-meeting-prepare`](../../meeting-coordinator/discovery-meeting-prepare/SKILL.md) | The card | Agenda, research dispositions, coverage | Inside the Skill: backlog and history research, reconcile, Publisher save with readback. |
| 5 Accept the return | This Flow | OUT of Prepare Meeting · Ticket contracts | Accepted, partial, blocked, failed or cancelled; checkpoint | See completion. |

### Ticket preset filled by this Flow

Schema: Prepare Meeting · Ticket contracts (inherits Request standard and Callback standard). This Flow owns the preset.

| Field | Value |
| --- | --- |
| Identity | Preset `prepare-meeting.flow.169.entry.v1`; initiator kind `Flow`, initiator Prepare Meeting. Stable request and upstream IDs, run and step; a retry keeps the same identity. |
| Recipient / target | Meeting Coordinator / Skill `discovery-meeting-prepare`; Flow, preset, Skill and contract revisions pinned. |
| Input selection | Meeting context and occurrence, audience, profile `scrum`, strategy with limit and evidence basis; ordered `candidateIssues` and the previous Notes references attached. |
| Prior work | Current agenda identity, revision and human edits, prior run records and source fingerprints, or verified absence. |
| Scope and authority | Read-only access to the authorized backlog, previous Notes and optional permitted sources; one agenda save to the requested destination. Nothing else. |
| Bindings | Research presets `prepare-backlog-v1` and `prepare-history-v1` held by the Meeting Coordinator, Source Reader, and the Publisher save preset `prepare-document-persist-v1` from the Scrum addition. An unverified binding blocks dispatch; there is no inline substitute. |
| Bounds | Finite dispatch, candidate/read and wait budgets, attempt cap and attempts used, stop condition and fallback owner. |
| Return route | Reply required to the exact immediate destination of this run; address, correlation and checkpoint saved before handoff. No default chat is invented. |
| Expected output | Full Prepare Meeting · Ticket contracts OUT: saved agenda with readback or a recoverable draft, items with provenance, both research dispositions, coverage and gaps, next owner. |

## Outputs

- The saved agenda link and revision with readback, or a recoverable draft with the exact save limitation.
- Per item: decision, options, advisory recommendation with uncertainty, minimum context, origin links, priority and the evidenced answering person or role (unknown when unsupported).
- Coverage: both research dispositions with receipts and check times, strategy and evidence basis, unreadable sources, exhausted budgets and remaining questions.
- The Flow's own record: checkpoint, outcome, next owner and resume condition.

## Completion and verification

The pass is accepted only when all of these hold, checked from the returned OUT and receipts:

1. The return correlates with the request ID and the meeting, scope, Skill and contract revisions sent.
2. Backlog and history research each have an explicit disposition; a missing response is incomplete coverage, never success.
3. The agenda readback shows the same output identity and content; a save that was not read back is never reported as saved.
4. Acknowledgement, execution and OUT acceptance are recorded as separate events.

An accepted agenda goes to the human facilitator. Partial and blocked results keep receipts, draft, next owner and wake condition. Readiness of this definition is not proof of a live run.

## Recovery

- **Duplicate request or retry.** Reuse the request identity and the saved outcome; unchanged items are never added twice.
- **Missing meeting context, occurrence or binding.** End or block only the dependent step and report the exact gap; nothing is simulated.
- **Failed, cancelled or uncertain save.** Reconcile against the same output identity before any permitted retry; never switch destinations.
- **Partial research.** Keep unaffected receipts with their original check times; a later run refreshes only the affected branch within the remaining budget.
- **Cancellation.** Stop before the next dispatch, keep the draft and record the stop point. No automatic escalation.

## Launch configuration

| Setting | Binding |
| --- | --- |
| Start | Manual only: the owner's request through the Gardener. Each run resumes its saved checkpoint. |
| Family registration | This Flow is the canonical and only family member in Scrum; no variant exists. |
| Target | Meeting Coordinator with Skill `discovery-meeting-prepare` and the preset above. |
| Schedule | None. No interval, start-system caller or scheduler entry is introduced. |
| Execution destination | None recorded; verify target and callback before claiming a run. |
| Limits | Finite research and save budgets from the preset; one occurrence per run; no catch-up for missed occurrences. |

## Known gaps

- Consumer bindings: priority scale, backlog pagination and comment access, previous-Notes archive and output destination.
- Real bounded dispatch, a durable checkpoint and revision-aware save adapters are not bound.
- The pinned old source still selects inside the Skill and names a different orchestrator; runtime adoption of Meeting Coordinator ownership is unverified.
- The research Skills `discovery-po-meeting-prepare-backlog-research` and `discovery-po-meeting-prepare-history-research` are planned; until they are active, research returns blocked and the pass stays partial.

