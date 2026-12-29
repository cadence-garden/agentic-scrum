---
name: qa-backlog-status-update
description: >-
  QA — set in qa, complete, returned on story; complete on bug.
  Level: L3. Status: planned. Parent flow: validation-story-qa-verify.
---

# QA — Update Status (planned)

## Metadata

| Field | Value |
|-------|-------|
| `level` | L3 |
| compute | mechanical |
| `agent` | qa |
| `work_item_types` | story, bug |
| `status` | planned |
| `parent_flows` | validation-story-qa-verify |

QA-permitted status writes after validation.

## Before you start

1. [qa-context.md](cadence-resource:@cadence-garden/assistant-base:docs/instances/templates/agent-context.template.md) (from the agent-context template; when present)
2. [agent-status-permissions.md](../../../docs/scrum/process/agent-status-permissions.md#qa)

## Preconditions

- Parent supplied a validated transition: pickup from ready for qa, observed failure, or verified pass/retest with any required human gate satisfied.
- Respect pre-existing human holds and needs-attention. Reconcile current state and prior uncertain writes before acting.

## Intended steps

1. `item.get` — current status and type.
2. Check the permitted transition and parent authorization using the permissions matrix. If the target already matches, return without writing.
3. Hand one write request to Publisher: `item.set_status` with `agent_id: qa` and the saved transition check, then the attention label (`item.tag`). Read back Publisher's receipt; on an uncertain result Publisher reconciles before any retry. QA never sets the status itself.

## Status transitions (QA)

| Work item | Can set |
|-----------|---------|
| User Story | `in qa`, `complete`, `returned` |
| Bug | `complete` (retest pass) |

**Cannot** set `ready for qa` — human merge gate.

## Delegation

| Direction | Skill |
|-----------|-------|
| **Called by** | `validation-story-qa-verify` (parent only; verification helper is effect-free) |
| **Calls** | L4 validate + update-status |

## Checklist

- [ ] Validation before write
- [ ] Transition matches verify outcome

Context routing: qa-backlog-status-update.
