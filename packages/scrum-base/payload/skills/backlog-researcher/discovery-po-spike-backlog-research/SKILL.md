---
name: discovery-po-spike-backlog-research
description: >-
  Backlog Researcher reads the backlog scope a caller delivers for one Spike
  question and returns related work, overlap, sourced priority and the gaps that
  remain, as an attributable receipt. Read-only; the caller persists.
---

Owner: Backlog Researcher

# Spike backlog research

[Backlog Researcher](../../../agents/backlog-researcher/core.md)
 owns and
runs this Skill from one filled [Communication Ticket](ticket.md)

## Purpose

Answer one Spike question from the backlog only: which existing issues already
cover, overlap or block the question, what their current state and priority are,
and what evidence is still missing. The Skill reads; it never saves a record,
edits an issue, sends a message, runs a proof of concept, approves an outcome or
starts Delivery. It does not use meeting rules (transcripts, intervals, mandatory
sources or attention windows), and its result never stands in for a Designer, QA
or Dev contribution the Spike also needs.

## IN

Every item below arrives on the card; the Skill does not look for it elsewhere.

| Input | What must be there |
| --- | --- |
| Identity | Request, operation, run and step IDs; Spike ID, input revision, topic and scope fingerprint; the exact Skill and card revisions |
| Callers | Original and immediate caller, initiator (Flow or Assistant) and the accepted, blocked and unexpected return routes |
| Case | Task case `source-spike`, the profile, and the parent investigation context (functional or infrastructure) when one exists |
| Brief | The question in a few sentences with the sources it rests on |
| Backlog scope | Exact repositories, projects, items or bounded query selectors, permitted relationships, page and read bounds; state and priority rules only when the question needs them |
| Shared evidence | Contribution snapshot or access, and the prior matching receipt or an explicit "none" |
| Authority | Read-only, with the holds that apply |
| Acquisition | Either verified unchanged inputs, or a bound Source Reader site, policy and selectors |
| Limits | Positive finite reads, attempts, time, concurrency and token budget |

A missing required item returns `blocked` with the Request ID and the field
names, before any read. A failed read is `unavailable`, not an empty result.

## Steps

1. **Admit.** Check identity, case, scope, authority, limits and the return route
   against the card. Stop with `blocked` on the first gap.
2. **Reuse what still holds.** Read shared contributions and compare the prior
   receipt (same Spike, input revision, scope and sources). Keep it, with its
   original check time, only when nothing relevant changed; otherwise redo just
   the affected part.
3. **Read.** Read the delivered items, their replies and continuations. When a
   new read is needed, fill the source-read card
   and send it to Source Reader;
   with no permitted Spike site bound, this branch is `blocked`.
4. **Interpret.** For each observation note its locator and revision, and keep
   facts, agreement, inference and uncertainty apart. Record contradictions; leave
   unanswered questions open. A lookup that failed or stopped early never proves
   that the scope is new.
5. **Reconcile.** Read shared contributions again; list the IDs consumed and any
   new reference another branch should see. Unread relevant material keeps
   coverage incomplete.
6. **Return.** Validate the receipt and send it to the immediate caller.

```mermaid
flowchart TD
  A["Card received"] --> B{"Admission complete?"}
  B -->|No| X["blocked: missing fields"]
  B -->|Yes| C{"Prior receipt still valid?"}
  C -->|Yes| R["Reuse with original check time"]
  C -->|No| D["Read delivered backlog scope"]
  D --> E{"Access and coverage complete?"}
  E -->|No| P["Partial receipt with gaps"]
  E -->|Yes| F["Interpret, then re-read shared evidence"]
  F --> J["found, or no_match with full search evidence"]
  R --> K["Immediate caller validates and persists"]
  J --> K
  P --> K
  X --> K
```

## OUT

The receipt carries Spike, run, input revision, branch `backlog`, topic,
fingerprint, the scope actually searched, `state`, sources, findings,
priority evidence, gaps, check time and consumed contribution IDs.

- `found` needs verified sources and findings. `no_match` needs complete search
  evidence for the searched scope and says nothing beyond it. `unavailable` and
  `blocked` need gaps.
- A source has a reference, the verified target, its kind, a check time and its
  uncertainty. A gap names the item, the expected material, the checked scope,
  references, the observation, its uncertainty and a suggested follow-up.
- The outer outcome (`completed`, `partial`, `blocked`, `unavailable`, `failed`,
  `cancelled`), requested and observed runtime, remaining budget and the next
  owner and action travel with it.

## Owner handoff

The result goes back to the immediate caller, keeping the original chain:
Spike Coordinator
during Spike Investigation,
PO Researcher when it
coordinated, or this owner on a self-call (a human request is provenance, never a
third initiator kind). The caller checks the receipt, persists it through its own
authorized path and decides the next step.

## Stops and recovery

- Stop at the budget, retry limit or cancellation; return the partial receipt with
  the step reached.
- A lost callback does not repeat a confirmed read. Same Request ID with the same
  payload returns the saved receipt; the same ID with a changed payload is a
  conflict to report.
- An invalid earlier receipt is kept as a diagnostic and left out of coverage.
- Only the caller records a missing response, from its own attempt evidence.

## Compute and limits

Limits come from the card and
are never raised here. Zero automatic upgrades or extra calls; at most one bounded
reassignment after the caller explicitly allows it.

## Metadata

| Setting | Value |
| --- | --- |
| compute | judgment |

