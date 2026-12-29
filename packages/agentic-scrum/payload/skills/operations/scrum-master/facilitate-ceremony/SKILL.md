---
name: delivery-sm-ceremony-facilitate
description: >-
  Scrum Master Assistant — Facilitate retro or daily ceremony notes.
  Contexts: retro, daily. Level: L3. Status: planned. Parent flows: plan-sprint-scrum.
---

# Scrum Master Assistant — scrum master facilitate ceremony (planned)

## Metadata

| Field | Value |
|-------|-------|
| `level` | L3 |
| `agent` | scrum-master-assistant |
| `activities` | retro, daily |
| `status` | planned |
| `parent_flows` | plan-sprint-scrum |

## Before you start

1. The Scrum Master context document from the [agent-context template](cadence-resource:@cadence-garden/assistant-base:docs/instances/templates/agent-context.template.md) (when present)
2. [agent-status-permissions.md](cadence-resource:@cadence-garden/agentic-scrum/scrum-base:docs/scrum/process/agent-status-permissions.md)
3. Deployment yaml when GitHub actions apply

## Preconditions

See parent flow or acting context. Advisory roles: comment-only unless noted.

## Intended steps

1. `item.get` (+ `comment.list` when needed).
2. Execute the role-specific actions the catalog entry defines; this Skill is planned and has no further steps yet.
3. Write request to Publisher: `comment.add` with the handoff or advisory summary when applicable; read back the receipt.

## Delegation

| Direction | Skill |
|-----------|-------|
| **Called by** | plan-sprint-scrum |
| **Calls** | L4 primitives only unless delegating create to PO |

## Status transitions

Per [agent-status-permissions.md](cadence-resource:@cadence-garden/agentic-scrum/scrum-base:docs/scrum/process/agent-status-permissions.md). Advisory roles typically make **no** status changes.

## Checklist

- [ ] Preconditions verified
- [ ] Every write (including any `item.create`) went to Publisher as a write request
- [ ] Run summary posted when acting on a task

Context routing: [delivery-sm-ceremony-facilitate](cadence-resource:@cadence-garden/agentic-scrum:docs/scrum/sprints/entry.md).
