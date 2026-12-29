---
name: discovery-arch-spike-propose
description: For one item, name any material architecture unknown and propose a Spike question with its evidence target, optionally as one advisory comment through Publisher; never creates the Spike.
---

# Architecture Spike proposal

Owner: Architect · Ticket: [ticket.md](ticket.md)

Standard: Skill · Issue standard

> **Steps defined; the source catalog still marks this Skill `planned`.** Architect is disabled in refinement until the Architect role is described: refinement invites Dev, QA and PO only, so no refinement route reaches this Skill. Only direct requests reach it.

## Purpose

A team member faces an architecture question nobody can answer from what is on the table. This Skill turns that hidden risk into a decidable investigation: the Architect names the material unknown, the decision it blocks and the evidence that would settle it, and proposes a Spike question. It is advisory and comment-only. It never creates the Spike, changes a status or selects items; creating a proposed Spike is a later decision of the caller.

The Spike conventions follow the Spike shape and Spike create Skills.

**Executor.** Architect, an advisory sub-assistant of Senior Developer. Owner module: `architect.spike-propose`.

## Who calls it

The caller names the item; this Skill does no selection. A manual request reaches the Architect through the Gardener and is recorded as provenance.

| Caller and preset | When | Returns to |
| --- | --- | --- |
| Architect, preset `arch-spike-propose-direct-v1` (proposed) | A direct request, including a manual one through the Gardener | The requester |

No Flow invokes it, and it is not a refinement route.

## Requirements

**Card:** Architecture spike proposal · Ticket contracts, local [ticket.md](ticket.md). Fill it, attach the item that carries the technical unknown and its thread and send card + inputs to Architect. An incomplete card comes back unexecuted with the reason.

| Field (IN) | Required content |
| --- | --- |
| `item_ref` | Exactly one item with revision and its complete thread |
| `comment_authority` | Whether one advisory comment may be posted |
| `process_profile` | The selected installed process profile and its binding revision |
| `return_destination` | Immediate caller, callback correlation, allowed continuation |
| `provenance` | Initiator kind and reference; a manual request records the owner's request routed through the Gardener |
| `bounds` | Finite budget, attempt cap and fallback owner |

## Procedure

1. **Check integrity, nothing more.** The item exists, is readable and open, one item per card, no other run holds it. Otherwise return it untouched as `invalid_input:<reason>` (`invalid_input:closed`, `invalid_input:claimed`).
2. **Read** the item and its whole thread.
3. **Find the unknown.** Ask whether a choice on this item cannot be made from the item, its thread and the supplied design. If none, the result is `no_material_unknown`. Otherwise, for each unknown, state the decision it blocks, the Spike question, the evidence target (the answer that would settle it), the affected components, a suggested time box and the investigating role (Dev for technical investigation). If an open Spike already covers the same unknown, reference it instead of proposing a duplicate.
4. **Comment once, if authorized.** Compose one advisory summary and hand it to Publisher ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)) through the Architect's Publisher writes preset. Without authority, skip the comment.
5. **Return** the proposal.

| Action | Owner → Skill | Contract and preset | When |
| --- | --- | --- | --- |
| Advisory comment | Publisher; Architect composes the content | Publisher route; Publisher selects and executes the write and returns the read-back | Step 4, only with `comment_authority` |
| Spike creation (caller's decision, not done here) | Backlog Curator → [Create authorized issue](../../backlog-curator/po-backlog-delegate-publisher-issue-create/SKILL.md) | — | Only by the caller after a decision |

```mermaid
flowchart TD
  A["Architect receives the card: item and thread"] --> B{"Card intact?"}
  B -->|No| X["Return untouched: invalid_input"]
  B -->|Yes| C{"Material architecture unknown?"}
  C -->|No| N["no_material_unknown"]
  C -->|Yes| P["Blocked decision, Spike question, evidence target"]
  P --> K{"Comment authorized?"}
  K -->|Yes| W["One advisory comment through Publisher"]
  K -->|No| R["Return the proposal"]
  W --> R
  N --> R
```

## Effects and completion (OUT)

| Field | Content |
| --- | --- |
| `proposal` | Per unknown: blocked decision, Spike question, evidence target, affected components, suggested time box, investigating role and any existing Spike reference; or `no_material_unknown` |
| `comment_ref` | Publisher receipt when posted, else null |
| `invalid[]` | `invalid_input:<reason>` |

At most one advisory comment; no status change, no issue created.

## Recovery

- Invalid card: return untouched with the reason.
- Publisher binding missing or unverified: return the proposal with the composed comment and the gap; `comment_ref` stays null and no receipt is invented.
- Uncertain comment write: read back through Publisher before any retry so the item never gets a second comment.

## Metadata

| Setting | Value |
| --- | --- |
| Executor | Architect |
| Level | L3 |
| compute | judgment |
| Limits | One item per call; at most one comment; finite bounds from the card |
| Readiness | Steps defined; source catalog still `planned`; Architect role not described (disabled in refinement); preset proposed; Publisher binding unverified |
| catalog ID | `discovery-arch-spike-propose` (role library) |
