---
name: discovery-meeting-prepare
description: Meeting Coordinator turns one delivered meeting occurrence, its ordered candidate issues and previous same-context Notes into a single audience-grouped agenda through two owner research branches, saves it through Publisher with readback and returns coverage and gaps.
actor: meeting-coordinator
status: planned
---

Issue: `discovery-meeting-prepare` · Owner: Meeting Coordinator · Ticket: Prepare Meeting · Ticket contracts

# Prepare Meeting

**Status: planned.** The contract is complete; runtime adoption of Meeting Coordinator ownership and the research, read and save bindings must be verified before a ticket is executed. Until then a ticket naming this Skill returns `blocked` with the unverified binding.

## Purpose

Prepare exactly one reviewable agenda for one upcoming meeting occurrence. The Meeting Coordinator sends the delivered material to two research owners, reconciles what they return into one brief and hands that brief to Publisher. Nothing else belongs here: this Skill does not choose the meeting, the strategy or the candidate issues (the caller does, for example Flow [Prepare Meeting](../../flows/prepare-meeting/SKILL.md)), does not run the research itself, does not write anything except through Publisher and never answers, decides or executes. No future transcript is needed.

The Product Owner keeps product policy and final acceptance. Recommendations in the agenda are advice for the human facilitator.

## IN

One filled card Prepare Meeting · Ticket contracts (see [ticket.md](ticket.md)) naming this Skill and its revision, with the inputs attached. An incomplete card is returned unexecuted with the missing field names.

| Field | Meaning |
| --- | --- |
| `meeting` | Meeting context (type), upcoming occurrence identity, audience `stakeholders`, `joint` or `team`; explicit first-meeting confirmation when it applies |
| `sources` | Authorized backlog scope, previous same-context Notes locations with revisions, optional permitted sources |
| `strategy` | Name of the strategy the caller used (`attention-window` or `epic-first`), qualifying-item limit (default ten), candidate/read budget; any other value is rejected |
| `candidateIssues` | The caller's ordered candidate set, passed on unchanged; this Skill never re-selects |
| `priority` | Bound priority scale and ordering evidence; missing evidence is a named configuration gap |
| `output` | Agenda identity, destination and current revision or verified absence, prior run records and human edits |
| `bindings` | Research presets, Source Reader route and the Publisher save preset; each must be verified |
| bounds and return | Finite dispatch, read and wait budgets, attempt cap, checkpoint reference, exact return destination |

Callers: Flow Prepare Meeting (`prepare-meeting.flow.169.entry.v1`), the Meeting Coordinator directly, the Product Owner through `po-prepare-request-v1`, and a person's one-time request received by an Assistant, which becomes the initiator and records the request as provenance.

## Owner handoffs

| Handoff | Receiving owner → Skill | Card · preset (owner) | When |
| --- | --- | --- | --- |
| Backlog research | Backlog Researcher → `discovery-po-meeting-prepare-backlog-research` | Prepare backlog research · Ticket contracts · `prepare-backlog-v1` (Meeting Coordinator) | Every run, with the delivered candidates, strategy and limits |
| History research | Meeting History Researcher → `discovery-po-meeting-prepare-history-research` (skills/research/discovery-po-meeting-prepare-history-research) | Prepare history research · Ticket contracts · `prepare-history-v1` (Meeting Coordinator) | Every run, with the previous Notes chain |
| Source reads | Source Reader → `source-read` | Bounded source read · Ticket contracts (filled by each researcher) | Researchers at `prepare.backlog` and `prepare.history` |
| Agenda save | Publisher → document persistence `document-persist` | `document-persist` card · `prepare-document-persist-v1` ([Scrum addition](../../../docs/scrum/additions/meeting-coordinator.md)) | Each accepted save at `prepare.document` |

The Coordinator fills each card, attaches the inputs and sends card plus inputs to the owner; it never executes another owner's Skill. All writes go through Publisher ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)).

## Workflow

```mermaid
flowchart TD
  A["Meeting Coordinator receives card Prepare Meeting · Ticket contracts"] --> B{"Meeting, sources, strategy, output and bindings valid?"}
  B -->|no| X["Return blocked: gap and checkpoint"]
  B -->|yes| C["Recover agenda, run records and human edits"]
  C --> R1["Backlog Researcher runs `discovery-po-meeting-prepare-backlog-research` on the candidates"]
  C --> R2["Meeting History Researcher runs `discovery-po-meeting-prepare-history-research` on the Notes chain"]
  R1 --> J["Validate both receipts; reconcile lineage and gaps"]
  R2 --> J
  J --> D["Compose one audience-grouped agenda"]
  D --> S["Publisher saves at prepare.document, reads back"]
  S -->|readback ok| Z["Return accepted OUT"]
  S -->|failed or uncertain| P["Keep draft; return partial or failed"]
```

## Steps

1. **Check the card.** Validate every required field and binding before any read. Keep the meeting context apart from its dated occurrence. An unknown strategy, a missing occurrence or an unverified binding returns `blocked` for the dependent step only; an unreadable output is never treated as absent.
2. **Recover prior work.** Read the current agenda and revision, earlier run records, source fingerprints and human edits. A repeat run continues from them.
3. **Send both research cards.** Fill `prepare-backlog-v1` (with the candidates exactly as delivered) and `prepare-history-v1` (with the previous Notes chain) using the same meeting, run and topic IDs, scope, limits and prior receipts; run them in parallel when capacity allows. Each receipt must match its branch and meeting context. An invalid or missing receipt is incomplete coverage, not an empty result. A confirmed first meeting may yield a valid empty history; failed archive access may not.
4. **Reconcile.** Merge questions only when origin or continuation evidence proves they are the same; similar wording never suffices. Drop a question only on a recorded answer or decision with its source; proposals, discussion and unreached items stay open. Contradictions stay visible for the Product Owner.
5. **Compose the agenda.** Group items for stakeholders, the Scrum team or both. A stakeholder-only meeting leaves out only questions proven to be internal to the team; uncertain audience stays in with a label. A question that spans several services appears once with every link. Order comparable sourced priorities highest first and keep source order for ties and unknown priority, naming that basis.
6. **Hand the save to Publisher.** Re-read the latest content, keep human edits verbatim, add only changed or new items under stable topic IDs, and send the accepted agenda with its digest, identity and expected revision on `prepare-document-persist-v1`. Publisher compares the revision, saves and reads back. A failed or uncertain save keeps the draft; the same identity is reconciled before any permitted retry, and the destination never changes.
7. **Return** the Prepare Meeting · Ticket contracts OUT to the caller named on the card.

### Agenda layout

```markdown
# Discovery agenda · <occurrence>
Context: <meeting context> · Prepared: <time> · Run: <run ID>
Inputs: <backlog scope> · <previous Notes or confirmed first meeting>
Strategy: <name, limit> · Priority basis: <evidence or fallback order>
Coverage: <backlog and history outcome, gaps, check times>

## <Stakeholders | Scrum team | Both>
### <topic> <!-- topic:<stable ID> -->
- Decision needed: <the open question and the decision it blocks>
- Options: <alternatives and trade-offs>
- Recommendation (advice): <option, reason, uncertainty>
- Evidence and origin: <issue, comment or note links; later answer checks>
- Context: <minimum to discuss it>
- Priority: <value or unknown> · Who can answer: <people who know and people who decide; tentative or confirmed>

## Open gaps
<unreadable sources, exhausted budgets, contradictions, unknown respondents>
```

Respondents come from evidence and area routing `discovery-open-questions-route`; unknown stays unknown, and nobody is assigned.

## OUT

| Field | Content |
| --- | --- |
| `outcome` | `accepted`, `partial`, `blocked`, `failed` or `cancelled`, with request correlation and exact revisions |
| `agenda` | Identity, revision and readback, or the recoverable draft with the exact save limitation; attempted, applied and verified kept apart |
| `items[]` | Topic ID, decision, options, recommendation with uncertainty, context, origin links, priority, answering person or role |
| `research[]` | Backlog and history dispositions with receipts, consumed contribution IDs and original check times |
| `coverage` | Strategy, limit, evidence basis, unreadable sources, exhausted budgets, gaps |
| `outstanding` | Remaining work, next owner and resume condition |

The human facilitator reviews the agenda and chooses what to discuss.

## Stops and recovery

- Missing field or unknown strategy: `blocked` with the field names; no reads.
- Unverified research, read or save binding: block the affected step; no inline substitute.
- One research branch missing or invalid: keep the other receipt, return `partial`; a later run refreshes only the affected branch within the remaining budget.
- Budget exhausted or cancelled: return the recoverable draft and checkpoint; never loop or invent content.
- Save failed or uncertain: keep the draft, report known and uncertain effects, reconcile the same identity before any retry.
- Same request ID again: reuse the saved outcome; unchanged items are not added twice.
- Late reference to new material: only the affected branch is reopened.

## Metadata · compute and limits

| Setting | Value |
| --- | --- |
| `agent` | meeting-coordinator |
| Work class | `judgment`; Coordinator default advanced / high per Base Assistant; researchers, Source Reader and Publisher keep their own settings |
| Batch | One occurrence per call; qualifying-item limit default ten unless the card sets one |
| Effects | One agenda save at `prepare.document`, through Publisher only |
| Budget | Finite dispatch, candidate/read and wait budgets and attempt cap from the card; null is not unlimited |
| Observation | Actual model, effort and usage stay unknown without receipts |
| Readiness | Planned; bindings for priority scale, backlog paging and comments, Notes archive, output destination, dispatch, checkpoint and revision-aware save are not verified; research Skills `discovery-po-meeting-prepare-backlog-research` and `discovery-po-meeting-prepare-history-research` are planned |

