---
name: discovery-po-backlog-item-classify
description: Classify one described need or meeting extract delivered in one card under the declared Scrum type policy (Spike, Epic, Story, Bug, Chore/technical Task, reject or defer) with an evidenced one-line rationale; read-only, no tracker writes.
actor: backlog-curator
status: active
---

# Classify a Scrum backlog item

Issue: `discovery-po-backlog-item-classify` · Owner: Backlog Curator · Ticket: `discovery-po-backlog-item-classify` card ([ticket.md](ticket.md))

Standard: Skill · Issue standard · exemplar `discovery-meeting-refinement-hold` · Scrum layer: [Backlog Curator · Scrum addition](../../../docs/scrum/additions/backlog-curator.md)

## Purpose

Say which kind of backlog work a described need is, under the type policy the Scrum project actually declares, or why it should be rejected or deferred, and show the evidence. This Skill only classifies: it reads, never creates, updates, approves or moves an item, and never selects, orders or schedules work. A classification is a recommendation to the caller; the Product Owner keeps product policy and final acceptance.

**Executor.** Backlog Curator (agents/backlog-curator/). It calls no downstream Skill and makes no write, so Publisher is not involved.

## Who calls it

Two entry kinds exist, Flow and Assistant; a manual request arrives through the Gardener at an Assistant and is recorded as provenance. These are declared cases, not observed dispatches.

| Caller and preset (owner) | When | Returns to |
| --- | --- | --- |
| Meeting Coordinator at its Notes `discovery-meeting-notes-process` checkpoint, `notes-classification-scrum-v1` (Meeting Coordinator; Scrum part in Meeting Coordinator · Scrum addition) | Only when Notes proposes a backlog action in the Scrum profile; the classification step of Summarize Transcripts · Scrum | Meeting Coordinator at the `discovery-meeting-notes-process` checkpoint |
| Product Owner, `po-curation-request-v1` ([Product Owner · Scrum addition](../../../docs/scrum/additions/product-owner.md)) | The PO asks for classification of items it chose | Product Owner, which decides |
| Backlog Curator, `manual-classification-v1` ([Backlog Curator · Scrum addition](../../../docs/scrum/additions/backlog-curator.md)) | A direct request, including a manual one from the Gardener | The requester |
| A Flow | Only through its own revisioned preset; none is configured today | An unconfigured preset blocks dispatch |

## IN

One filled [ticket.md](ticket.md). The Skill validates integrity only.

| Field | Requirement |
| --- | --- |
| `operation_input` | The plain-language need or authorized meeting extract; intended outcome and scope, uncertainty, optional type hint; Scrum profile and the current declared type and eligibility policy; affected areas; existing item or duplicate identity, or explicit none |
| `sources` | Exact references and revisions with completeness limits |
| `initiator`, `recipient`, `target_skill`, `preset_ref` | One Flow or Assistant; receiver Backlog Curator; this Skill and revision; the caller's preset |
| `authority`, `bounds`, `callback` | Read-only scope, finite budget and attempt ceiling, runtime binding, immediate return |

## Owner handoff

| Situation | Goes to |
| --- | --- |
| Suspected defect raised from Notes | Returned as evidence or an open question for human triage; never an automatic Bug proposal |
| A Bug result for any other caller | A recommendation only; filing belongs to QA |
| Technical intent of a Chore or technical Task | Returned as intent for the caller's separately authorized Dev description step |
| Creating or changing the item | The caller; any write goes through Publisher under its own Skill |
| Unclear policy or contradictory evidence | The immediate caller, with partial result and next owner |

## Workflow

```mermaid
flowchart TB
  A["Caller sends a filled card to Backlog Curator"] --> V{"Card whole and profile Scrum?"}
  V -->|No| B["Blocked or unbound: missing input, next owner"]
  V -->|Yes| C["Read the need and the declared type policy"]
  C --> D{"Evidence supports a declared type or disposition?"}
  D -->|No| P["Partial or blocked; ambiguity kept"]
  D -->|Yes| G["Apply caller limits; Notes gets no automatic Bug"]
  G --> O["Check OUT against evidence"]
  B --> R["Correlated callback; nothing written"]
  P --> R
  O --> R
```

## Steps

1. **Check the card.** Identity, sources, Scrum selection, declared policy, read-only scope, finite limits and callback are present. A missing prerequisite returns blocked before any work; another profile returns unbound with no fallback classifier.
2. **Read the need.** Take the outcome, scope, uncertainty and type hint; check the existing identity and duplicate evidence only inside the authorized sources. Do not widen research or fill gaps with assumptions.
3. **Classify against declared types only.** As guidance where the project declares these kinds: Spike when learning must come before commitment; Epic for a validated outcome spanning several Stories; Story for an increment with testable acceptance; Bug only with defect evidence (reproduction, expected versus actual); Chore or technical Task for explicit maintenance or technical debt. Reject needs evidence of no value, a broken constraint or a duplicate; defer means valid but later. Neither creates anything. An undeclared type or unresolved contradiction returns unbound or blocked; a type is never invented.
4. **Do not reject operational work by default.** Research, review and operations can be valid under the declared policy; the absence of a repository change is not a reason to reject.
5. **Apply the caller's narrower limits.** For Notes there is no automatic Bug proposal and no issue creation.
6. **Return.** Check the type or disposition and rationale against the sources, then return through the recorded callback, keeping the original caller and upstream correlation. Identical request and evidence reuse the saved disposition; changed evidence needs a new revision and reconciliation.

## OUT

`complete`, `partial`, `blocked` or `failed`, with: the declared type or reject/defer/unbound disposition, a one-line rationale, sources and revisions, scope and uncertainty, duplicate or parent context where evidenced, technical intent for a Chore or technical Task, gaps and next owner, checked scope and recovery checkpoint. Nothing is created, updated or approved.

## Stops and recovery

- Missing revision, authority, limits, binding or return stop this request only.
- Duplicate delivery returns the saved result; an acknowledgement is not caller acceptance.
- Urgency or an Emergency route adds no authority.

## Metadata

| Setting | Value |
| --- | --- |
| `agent` | backlog-curator |
| Level / compute | L3 / judgment over the supplied sources and declared policy; model and effort resolve under Base Assistant; no automatic escalation or substitution |
| Effects | None (read-only) |
| Batch and budget | One need per call; finite read, time and token scope and an attempt ceiling come from the ticket, unset limits block dispatch |
| Readiness | Authored contract; no invocation, registration or runtime test is established; observed settings unknown |

