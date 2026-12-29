---
name: discovery-arch-story-comment
description: Add exactly one non-duplicated architectural perspective to one Story by forwarding `role = architect`, `artifact = story` to the shared advisory contribution procedure (planned).
---

# Architecture Story comment (planned)

Owner: Architect · Ticket: [ticket.md](ticket.md)

Standard: Skill · Issue standard

> **Planned** in the Architect catalog. Architect is disabled in refinement until the Architect role is described: refinement invites Dev, QA and PO only, so no refinement route reaches this Skill. Its card is defined for later use; only direct requests reach it.

## Purpose

A Story owner who needs an architecture view gets exactly one architectural perspective in the Story's thread, and none when that view is already there, so design risks become visible without repetition. This Skill is a parameterized entry point, not a copied procedure: the behaviour belongs to advisory-contribution, run by Cadence Gardener. The Architect only forwards its perspective, selects no Stories and changes no statuses.

**Executor.** Architect, an advisory sub-assistant of Senior Developer. Owner module: `architect.story-comment`.

## Who calls it

The caller names the Story. A manual request reaches the Architect through the Gardener and is recorded as provenance.

| Caller and preset | When | Returns to |
| --- | --- | --- |
| Architect, preset `arch-story-comment-direct-v1` (proposed) | A direct request, including a manual one through the Gardener | The requester |

No Flow and no refinement preset.

## Requirements

**Card:** Architecture story comment · Ticket contracts, local [ticket.md](ticket.md). Fill it, attach the Story and its complete thread and send card + inputs to Architect. An incomplete card comes back unexecuted with the reason.

| Field (IN) | Required content |
| --- | --- |
| `role`, `artifact` | Fixed `architect`, `story` |
| `story_ref` | Exactly one Story with revision and complete thread |
| `authority` | One comment and the Attention policy (the Attention field) |
| `process_profile` | The selected installed process profile and its binding revision |
| `return_destination` | Immediate caller, callback correlation, allowed continuation |
| `provenance` | Initiator kind and reference; a manual request records the owner's request routed through the Gardener |
| `bounds` | Finite budget, attempt cap and fallback owner |

## Procedure

1. **Check integrity, nothing more.** The Story exists, is readable and open, one Story per card, no other run holds it. Otherwise return it untouched as `invalid_input:<reason>` (`invalid_input:closed`, `invalid_input:claimed`).
2. **Forward.** Fill card through Architect's preset `arch-advisory-story-v1` (fixed `role = architect`, `artifact = story`) and send it to Cadence Gardener. That owner reads the thread, checks whether this perspective is already represented, forms only the Architect's view, publishes one authorized comment through Publisher and applies the Attention policy.
3. **Return** the contribution or `already_represented`.

| Action | Owner → Skill | Contract and preset | When |
| --- | --- | --- | --- |
| Advisory contribution | Cadence Gardener | `arch-advisory-story-v1` (proposed) | Step 2 |
| Comment and Attention (inside the advisory-contribution Skill) | Publisher ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)); the owner of the advisory-contribution Skill composes the content | Publisher route | Step 2 |

The human-attention policy of the old source is the project's Attention field; every write goes through Publisher.

```mermaid
flowchart TD
  A["Architect receives the card: Story and thread"] --> B{"Card intact?"}
  B -->|No| X["Return untouched: invalid_input"]
  B -->|Yes| C["Card to Cadence Gardener, advisory-contribution"]
  C --> D{"Perspective already represented?"}
  D -->|Yes| E["already_represented"]
  D -->|No| F["One comment through Publisher; Attention per policy"]
  E --> R["Return to the caller"]
  F --> R
```

## Effects and completion (OUT)

| Field | Content |
| --- | --- |
| `contribution` | Comment URL with read-back, or `already_represented` with the existing contribution |
| `attention` | Attention field write receipt, or none |
| `invalid[]` | `invalid_input:<reason>` |

At most one comment and the Attention write, both through Publisher by the executing owner. Advisory only: no product decisions, no adjudication of other roles, no status change.

## Recovery

- Invalid card: return untouched with the reason; nothing is forwarded.
- No Cadence Gardener binding: return `blocked` with the prepared card and the gap; never run the contribution procedure here.
- A late or duplicate reply is matched by Request ID; the Story never gets a second Architect comment from a retry.

## Metadata

| Setting | Value |
| --- | --- |
| Executor | Architect (forwarding); the procedure runs at Cadence Gardener |
| compute | judgment |
| Limits | One Story per call; one comment; finite bounds from the card |
| Readiness | **Planned**; Architect disabled in refinement; role not described; presets proposed |
| catalog ID | `discovery-arch-story-comment` (role library) |
