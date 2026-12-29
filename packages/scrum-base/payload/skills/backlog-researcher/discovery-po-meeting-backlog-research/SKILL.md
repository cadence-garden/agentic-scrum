---
name: discovery-po-meeting-backlog-research
description: >-
  Backlog Researcher checks one meeting Notes topic against the backlog scope the
  caller delivers and returns existing Epics, related children, open Spikes,
  overlap, current state and comparable priority with its scale. Read-only.
---

Owner: Backlog Researcher

# Notes backlog research

[Backlog Researcher](../../../agents/backlog-researcher/core.md)
 owns and
runs this Skill from one filled [Communication Ticket](ticket.md)

## Purpose

When new meeting Notes raise a topic, tell the caller what the backlog already
holds for it: the Epics, their children and open Spikes, where they overlap or
duplicate the topic, their current status and their priority on a stated scale.
This keeps the Notes from proposing work that already exists. A duplicate check
that failed is reported as a gap; it never supports a claim that the topic is new.
The Skill has no queue or public entry. It does not create or change issues, send
messages, save its own Notes or carry out any proposed action.

## IN

| Input | What must be there |
| --- | --- |
| Identity | Request, upstream, run and step IDs; initiator (Flow or Assistant); original and immediate caller; Skill, owner and pinned revisions |
| Case | Task case `source-discovery-notes-process` and the selected profile |
| Topic | Meeting ID, output reference, Notes and transcript revisions, a source-linked topic brief and the scope fingerprint |
| Backlog scope | Category `backlog`; permitted accounts, connections and selectors; source revisions; read bounds |
| Shared evidence | Contribution snapshot or access; prior matching receipt or an explicit "none"; selected reviewer requests |
| Authority | Read-only, with holds |
| Execution | Source Reader binding when new reads are needed; effective model mapping; positive finite read, attempt, wait, time and token limits; the return route |

A missing required input returns `blocked` with the Request ID and the field
names before any read. An optional input that is absent is not a failed access.

## Steps

1. **Admit.** Validate the card and load only the Notes case.
2. **Reuse what still holds.** Read shared contributions; keep a prior receipt with
   its original check time only if inputs and sources are unchanged.
3. **Read, Epics first.** Within the delivered scope read the Epics that match the
   topic, then their children, then open Spikes. New reads go to
   Source Reader on
   its card.
4. **Interpret.** Mark overlap and likely duplicates with their evidence. Give
   priority only with the scale it comes from. Separate what the tracker shows now
   from what the meeting decided. An Epic without links does not prove that no
   documents exist.
5. **Reconcile.** Read shared contributions again; record consumed IDs and new
   references. Unread relevant material leaves coverage incomplete.
6. **Return** the validated receipt to the immediate caller.

```mermaid
flowchart TD
  A["Notes card received"] --> B{"Admission complete?"}
  B -->|No| X["blocked: missing fields"]
  B -->|Yes| C["Reuse valid evidence, read shared contributions"]
  C --> D["Read Epics, children, open Spikes in scope"]
  D --> E{"Access and coverage complete?"}
  E -->|No| P["Partial receipt with gaps"]
  E -->|Yes| F["Overlap, status, priority with scale"]
  F --> R["found, or no_match with full search evidence"]
  R --> K["Immediate caller validates and persists"]
  P --> K
  X --> K
```

## OUT

The shared research envelope: meeting, run and output identity, Notes and
transcript revisions, branch `backlog`, topic, fingerprint, searched scope,
`state`, sources, findings, priority evidence, gaps, check time and consumed
contribution IDs. Findings list the existing Epics, related children, open Spikes,
overlap and duplicate evidence, current status and comparable priority with its
scale.

- `found` needs verified sources and findings; `no_match` needs complete search
  evidence for the searched scope; `unavailable` and `blocked` need gaps.
- Sources and gaps carry the same fields as the shared envelope in the card.
- The outer outcome, requested and observed runtime, remaining budget and next
  owner travel with it.

## Owner handoff

Return to the immediate caller: Meeting Coordinator
 running
Transcript synthesis
for the Summarize Transcripts Flow,
PO Researcher when it
coordinated, or this owner on a self-call. The caller accepts once and owns the
Notes, any record and human review.

## Stops and recovery

- Stop at the budget, retry limit or cancellation and return what was checked.
- A lost callback does not repeat confirmed reads; a matching payload returns the
  saved receipt, a changed one under the same ID is a conflict.
- A configured model is never reported as used without evidence; a failed
  dispatch never becomes a successful receipt.

## Compute and limits

The card sets the limits; missing limits block dispatch. Zero automatic upgrades or extra calls; at
most one bounded reassignment after explicit caller authorization.

## Metadata

| Setting | Value |
| --- | --- |
| compute | judgment |

