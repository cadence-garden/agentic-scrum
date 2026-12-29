---
name: discovery-po-backlog-prioritize
description: Rank the Scrum candidate issues delivered in one card under the Product Owner's declared priority policy, with a rationale per row and a documented dependency order; optionally one authorized dependency-order comment on an Epic, composed by Backlog Curator and handed to Publisher.
actor: backlog-curator
status: active
---

# Prioritize a Scrum backlog

Issue: `discovery-po-backlog-prioritize` · Owner: Backlog Curator · Ticket: `discovery-po-backlog-prioritize` card ([ticket.md](ticket.md))

Standard: Skill · Issue standard · exemplar `discovery-meeting-refinement-hold` · Scrum layer: [Backlog Curator · Scrum addition](../../../docs/scrum/additions/backlog-curator.md)

## Purpose

Put the candidates the caller delivers into one explainable priority order under the declared policy, so curation and sprint planning work from the same ranking. This Skill only ranks: it does not form the candidate pool, apply eligibility, limits or lifecycle filters, change a status or write board Order. The order is a recommendation; the Product Owner decides. Spike promotion is not a caller: promotion never prioritizes as a side effect.

**Executor.** Backlog Curator (agents/backlog-curator/). Its only possible effect is one optional dependency-order comment that the Curator composes and hands to Publisher ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)).

## Who calls it

Two entry kinds exist, Flow and Assistant; a manual request arrives through the Gardener at an Assistant and is recorded as provenance. These are declared cases, not observed dispatches.

| Caller and preset (owner) | When | Returns to |
| --- | --- | --- |
| Sprint Planning Coordinator, `plan-sprint-prioritize-v1` | Optional, during sprint planning, before Sprint planning commit (card Sprint planning commit · Ticket contracts), which does no ranking | Sprint Planning Coordinator, which passes the ordered candidates on |
| Backlog Curator, `prioritize-direct-v1` (Backlog Curator) | A direct curation request, including a manual one from the Gardener | The immediate caller |
| Product Owner, `po-curation-request-v1` ([Product Owner · Scrum addition](../../../docs/scrum/additions/product-owner.md)) | The PO asks for an order of items it chose | Product Owner, which decides |

## IN

One filled [ticket.md](ticket.md). The Skill validates integrity only.

| Field | Requirement |
| --- | --- |
| `candidates` | Issue references with revisions, no duplicates; scope formed by the caller |
| `priority_policy` | The PO's declared decisions and rubric, with revision |
| `priority_signals` | Evidence of priority drawn from Spikes, meeting Notes or the PO's comments, or explicit none |
| `dependency_evidence` | Optional dependency and readiness evidence, including routing evidence from Route open questions `discovery-open-questions-route`; a possible meeting date is planning context only |
| `comment_authority` | Optional target Epic for one dependency-order comment; absent means no comment |
| `process_profile` | Scrum |
| `return_destination`, `provenance`, `bounds` | Immediate caller and correlation; initiator; finite budget, attempt cap, fallback owner |

## Owner handoff

| Situation | Goes to |
| --- | --- |
| The authorized dependency-order comment | Publisher: Curator composes the section, Publisher picks and runs the write and returns the receipt |
| Status changes or board Order | The caller; a status move goes through [po-backlog-status-update](../po-backlog-status-update/SKILL.md) |
| Committing the sprint | Sprint planning commit, executed by Sprint Planning Coordinator |
| Policy conflicts or priority decisions | Product Owner |

## Workflow

```mermaid
flowchart TD
  A["Curator receives the card: candidates, policy, signals"] --> B{"Card whole and profile Scrum?"}
  B -->|No| X["invalid_input, item untouched"]
  B -->|Yes| C["Read each candidate and the evidence"]
  C --> D["Rank under the declared policy with a reason per row"]
  D --> E{"Comment authorized on an Epic?"}
  E -->|Yes| F["Compose the section; Publisher writes; keep receipt"]
  E -->|No| R["Return the ranked table"]
  F --> R
```

## Steps

1. **Check the card.** Each candidate exists, is readable and open, appears once and is not held by another ranking run; the policy is present; the profile is Scrum. Invalid items return untouched (`invalid_input:closed`, `invalid_input:duplicate`, `invalid_input:no_policy`); valid items continue.
2. **Read** each candidate with its current state, plus the supplied signals and dependency evidence.
3. **Rank** under the declared dependency and sequencing policy, without assuming a fixed lifecycle pipeline. Give each row its rank, rationale and the policy rule applied, and document the dependency order.
4. **Optional comment.** Only when `comment_authority` names an Epic: compose one dependency-order section and hand it to Publisher; keep the receipt and read-back from Publisher's result. A missing Publisher binding returns the composed text as a gap.
5. **Return** the ranked table, dependency order, any receipt, gaps and invalid items to the recorded caller.

## OUT

`ranked[]` (issue, rank, rationale, rule), `dependency_order`, `comment_receipt` or null, `gaps[]`, `invalid[]`, with the outcome and correlation. No status change and no board Order write.

## Stops and recovery

- Missing policy, bounds or return stop this request; a ranking is never guessed from missing signals.
- An uncertain comment write is reconciled through Publisher's result before any retry; it is never repeated blindly.
- A duplicate request returns the saved ranking and repeats no effect.

## Metadata

| Setting | Value |
| --- | --- |
| `agent` | backlog-curator |
| Level / compute | L3 / judgment; model and effort resolve under Base Assistant; actual settings unknown until a run receipt |
| Effects | At most one authorized comment, through Publisher |
| Batch and budget | One candidate set per call; finite limits come from the ticket, unset limits block dispatch |
| Readiness | Authored contract; no pinned evaluation of this revision |

