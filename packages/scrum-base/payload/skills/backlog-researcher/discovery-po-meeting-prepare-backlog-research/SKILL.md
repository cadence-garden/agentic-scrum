---
description: >-
  Backlog Researcher reads the ordered candidate issues a meeting-preparation
  caller delivers and returns the questions in them that are still unanswered,
  each with options, a recommendation, evidence and a sourced priority. Read-only.
name: discovery-po-meeting-prepare-backlog-research
---

Owner: Backlog Researcher

# Prepare backlog questions

[Backlog Researcher](../../../agents/backlog-researcher/core.md)
 owns and
runs this Skill from one filled [Communication Ticket](ticket.md)

## Purpose

Give the agenda only real open questions. The caller has already chosen and
ordered the candidate issues; this Skill works through them in that order, finds
the questions nobody has answered yet, and stops when it has reached the
qualifying-item limit. It never adds, drops, filters by label or re-orders
candidates. An issue with no open question is reported as such and is not
replaced. Recommendations are advice for the meeting, not answers or decisions.
No issue, status, label or body is changed, no message is sent and no follow-up
is started.

## IN

| Input | What must be there |
| --- | --- |
| Identity | Request, upstream, run and step IDs; initiator (Flow or Assistant); original and immediate caller; Skill, owner and pinned revisions |
| Case | Task case `source-discovery-meeting` (Prepare) and the selected profile |
| Topic | Meeting ID, output reference, input revisions, a source-linked brief, scope fingerprint and the parent's normalized question fields |
| `candidateIssues` | The ordered issue references formed by the caller, with the qualifying-item limit (default ten) and the name of the caller's strategy (`attention-window` or `epic-first`), recorded but not re-applied here |
| Backlog scope | Category `backlog`; permitted accounts and selectors; revisions; the priority scale; candidate and read budgets |
| Shared evidence | Contribution snapshot or access; prior matching receipt or an explicit "none" |
| Authority | Read-only, with holds |
| Execution | Source Reader binding; effective model mapping; positive finite read, attempt, wait, time and token limits; the return route |

Missing candidates, scope, authority or limits return `blocked` with the Request
ID and the field names before any read.

## Steps

1. **Admit.** Validate the card and load only the Prepare case.
2. **Reuse what still holds.** Read shared contributions; keep a prior receipt
   only for candidates whose sources did not change.
3. **Walk the candidates in order.** For each issue read the body, later comments,
   refinement replies and earlier meeting answers, through
   Source Reader on its
   card when a new
   read is needed.
4. **Decide per question.** A question counts as open only when no later reply or
   meeting answer settles it. Status, keywords and attention labels never prove an
   answer or an approval; an unknown review state stays unknown. Record the
   answer-check evidence either way.
5. **Stop on the limit.** Stop when the qualifying-item limit is reached. Past a
   question-free issue, continue only within the candidate and read budgets; when a
   budget runs out, return partial coverage and the candidates not yet read.
6. **Reconcile and return.** Read shared contributions again, record consumed IDs,
   validate the receipt and return it to the immediate caller.

```mermaid
flowchart TD
  A["Prepare card with ordered candidates"] --> B{"Admission complete?"}
  B -->|No| X["blocked: missing fields"]
  B -->|Yes| C["Next candidate in delivered order"]
  C --> D["Read body, comments, replies, earlier answers"]
  D --> E{"Unanswered question?"}
  E -->|Yes| Q["Add agenda question with evidence"]
  E -->|No| N["Report issue as question-free"]
  Q --> L{"Limit reached or budget spent?"}
  N --> L
  L -->|No| C
  L -->|Yes| R["Receipt with coverage and gaps"]
  R --> K["Immediate caller builds the agenda"]
  X --> K
```

## OUT

The shared research envelope (meeting, run and output identity, branch
`backlog`, topic, fingerprint, searched scope, `state`, sources, findings,
priority evidence, gaps, check time, consumed contribution IDs) plus the parent's
normalized question evidence. Each agenda question carries:

- the decision to make and the options;
- a recommendation with rationale and uncertainty;
- minimal context and a link to the original issue and question;
- the answer-check evidence (what was read to confirm it is still open);
- the priority with its source and scale.

Coverage lists every candidate read, each question-free issue, and the candidates
not reached. `no_match` means every delivered candidate was read and none holds an
open question; a failed read is a gap, never `no_match`.

## Owner handoff

Return to the immediate caller: Meeting Coordinator
 running the
selected profile's meeting-preparation Skill, PO Researcher
 when it
coordinated, or this owner on a self-call. A manual request comes through the
Gardener to one of these Assistants, which becomes the initiator and keeps the
request as provenance. The caller writes the brief through its own Publisher;
this Skill writes nothing.

## Stops and recovery

- Stop at the limit, a spent budget or cancellation; return checked candidates and
  partial evidence.
- A lost callback does not repeat confirmed reads; a matching payload returns the
  saved receipt, a changed one under the same ID is a conflict.
- Human edits on the source issues are never overwritten or reinterpreted as answers.

## Compute and limits

Limits come from the card; missing limits
block dispatch. Zero automatic upgrades or extra calls; at most one bounded
reassignment after explicit caller authorization.

## Metadata

| Setting | Value |
| --- | --- |
| compute | judgment |

