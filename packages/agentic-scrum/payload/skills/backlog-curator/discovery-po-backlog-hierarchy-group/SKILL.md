---
name: discovery-po-backlog-hierarchy-group
description: Turn the admitted Spike findings delivered in one card into a proposed Scrum Epic/Story/Chore hierarchy with blocks edges and prerequisite-first order for the caller's human plan gate; plans only, writes nothing.
actor: backlog-curator
status: active
---

# Group a Scrum backlog hierarchy

Issue: `discovery-po-backlog-hierarchy-group` · Owner: Backlog Curator · Ticket: `discovery-po-backlog-hierarchy-group` card ([ticket.md](ticket.md))

Standard: Skill · Issue standard · exemplar `discovery-meeting-refinement-hold` · Scrum layer: [Backlog Curator · Scrum addition](../../../docs/scrum/additions/backlog-curator.md)

## Purpose

Propose how the findings of Spikes the caller has already admitted become backlog work: Epic themes, Story boundaries with candidate acceptance criteria, the foundation Chores that are really needed, and the directed dependencies between them. The result is a plan for a human plan gate. This Skill does hierarchy planning and nothing else: it does not choose which Spikes to promote, does not re-run admission, and creates no issue, link, status, comment or resync. Creating the approved work belongs to the caller, which uses Create authorized issue `po-backlog-delegate-publisher-issue-create` (skills/backlog-curator/po-backlog-delegate-publisher-issue-create/) and Publisher ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)).

**Executor.** Backlog Curator (agents/backlog-curator/). Product Owner (agents/product-owner/) keeps product policy and final acceptance.

## Who calls it

Two entry kinds exist, Flow and Assistant. A manual request from the owner goes through the Gardener to an Assistant, which fills the card and is recorded as provenance. These are declared cases, not observed dispatches.

| Caller and preset (owner) | When | Returns to |
| --- | --- | --- |
| Backlog Curator running Promote Spikes `discovery-backlog-spike-promote` (skills/backlog-curator/discovery-backlog-spike-promote/) step 3, `promote-hierarchy-plan-v1` (Backlog Curator) | A promotion needs a hierarchy plan before its plan gate; reached from Core Flow Promote Spikes (Scrum has no variant file; the earlier Promote Spikes · Scrum wrapper is retired) | The suspended `discovery-backlog-spike-promote` checkpoint |
| Backlog Curator, `hierarchy-group-direct-v1` (Backlog Curator) | A direct curation request, including a manual one from the Gardener | The immediate caller |
| Product Owner, `po-curation-request-v1` ([Product Owner · Scrum addition](../../../docs/scrum/additions/product-owner.md)) | The PO asks for grouping of Spikes it chose | Product Owner, which decides |

## IN

The caller delivers everything in one filled [ticket.md](ticket.md); the Skill validates integrity only and never selects.

| Field | Requirement |
| --- | --- |
| `spikes` | One or more Spike references with revisions, each with the caller's admission confirmation |
| `source_evidence` | Full findings, comments and linked documents |
| `existing_hierarchy` | Existing items, hierarchy and duplicate state in scope |
| `po_decisions` | Relevant Product Owner decisions, or explicit none |
| `project_context` | Optional: configuration, repository layout, build and test capability |
| `process_profile` | Scrum |
| `return_destination`, `provenance`, `bounds` | Immediate caller and correlation; initiator; finite budget, attempt cap, fallback owner |

## Owner handoff

| Situation | Goes to |
| --- | --- |
| Missing evidence | The caller, as a named read to supply; absence is never inferred |
| Technical scope or acceptance evidence only Dev can give | Returned as named questions for the caller to route |
| Creating, linking or moving the approved work | The caller (Curator through `po-backlog-delegate-publisher-issue-create`, `po-backlog-delegate-publisher-issue-update` and [po-backlog-status-update](../po-backlog-status-update/SKILL.md)); every write through Publisher |
| Product meaning, priority or acceptance | Product Owner |

## Workflow

```mermaid
flowchart TD
  A["Curator receives the card with admitted Spikes, evidence and hierarchy"] --> B{"Card whole and profile Scrum?"}
  B -->|No| X["invalid_input, item untouched"]
  B -->|"Evidence missing"| M["Ask the caller for the named read"]
  B -->|Yes| C["Propose Epics, Stories, candidate AC, non-goals"]
  C --> D["Assess foundations; keep only needed Chores"]
  D --> E["Add blocks edges and prerequisite-first order"]
  E --> R["Return the plan; nothing written"]
```

## Steps

1. **Check the card.** Each Spike exists, is readable, carries admission from the caller and is not held by another planning run; evidence is present; the profile is Scrum. Invalid items return untouched (`invalid_input:not_admitted`, `invalid_input:no_evidence`, `invalid_input:profile`); a missing read is asked for by name.
2. **Shape the hierarchy.** Group the findings into coherent Epic themes and Story boundaries, cut along responsibilities and deliverables rather than a task count. Mark what already exists versus what is new, and carry candidate acceptance criteria, Dev and QA readiness notes, uncertainties and non-goals.
3. **Assess foundations.** For each functional outcome look at the supplied configuration, repository and build/test capability and the existing work. Tell apart verified reuse, a real missing prerequisite and evidence that could not be read. Propose a Chore only when a prerequisite is truly missing; never pick a framework or architecture from an unread repository. An empty Chore list is valid when the evidence shows it.
4. **Order.** Draw directed prerequisite-to-dependent `blocks` edges that also cover existing items and indirect prerequisites, kept separate from the parent/child hierarchy. Give a prerequisite-first order with readiness and estimate assumptions.
5. **Return** the plan to the recorded caller. A finished plan is neither an approval nor a created hierarchy, and it assigns no sprint.

## OUT

One hierarchy plan per call: `epics[]`, `stories[]`, `chores[]`, `blocks_edges[]`, `order`, `uncertainties`, `non_goals`, `invalid[]`, with the outcome (accepted, blocked, failed) and correlation. For `promote-hierarchy-plan-v1` the edges are what the caller records as its `deliveryGraph` prerequisites. No effects.

## Stops and recovery

- Missing evidence, bounds or return stop this plan only; a guess never replaces a missing read.
- A repeated identical request returns the saved plan; changed evidence needs a new revision identity.
- On interruption keep the checkpoint and resume from the delivered inputs.

## Metadata

| Setting | Value |
| --- | --- |
| `agent` | backlog-curator |
| Level / compute | L3 / judgment; model and effort resolve under Base Assistant; actual settings unknown until a run receipt |
| Effects | None |
| Batch and budget | The Spikes of one promotion or request per call; finite limits come from the ticket, unset limits block dispatch |
| Readiness | Authored contract; the call route from `discovery-backlog-spike-promote` and the presets are declared, not yet exercised |

