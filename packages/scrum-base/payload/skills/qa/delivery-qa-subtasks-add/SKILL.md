---
name: delivery-qa-subtasks-add
description: >-
  QA — add test subtasks and test plan outline. Context: story.
  Level: L3. Status: planned. No active public parent flow.
---

# QA — Add Test Subtasks (planned)

## Metadata

| Field | Value |
|-------|-------|
| compute | drafting |
| `level` | L3 |
| `agent` | qa |
| `work_item_types` | story |
| `status` | planned |
| `parent_flows` | — |

Deferred QA preparation capability. No active public parent flow is bound; the
Dev-only Technical Breakdown does not
invoke it. The intended steps below do not activate QA Planning.

## Before you start

1. Separately agreed QA preparation scope (this capability remains deferred).
2. Story acceptance criteria and available refinement context.

## Preconditions

- Item admitted for QA task preparation by declared policy, with confirmed authorized assignee scope.
- A separately agreed QA preparation invocation; none is bound here.

## Intended steps

1. `item.get` — AC, platform deliverables.
2. Draft test plan outline mapped to AC.
3. `qa-backlog-issue-update` — test plan section on story.
4. Compose the QA subtasks (verify AC1, verify AC2, regression spot-checks) and hand
   them to Publisher as one write request: `item.create` per subtask, `item.assign` to the QA
   owner and `item.link` (`sub_issue`) to the story. Read back Publisher's receipts.
   A Publisher gap returns `blocked` and starts the Publisher learning flow; QA never
   writes the subtasks itself.

## Delegation

| Direction | Skill |
|-----------|-------|
| **Called by** | No active public parent flow |
| **Calls** | `qa-backlog-issue-update` |

## Status transitions

None — subtask creation only.

## Checklist

- [ ] Test plan maps to every AC
- [ ] QA subtasks linked to story
- [ ] Executable steps for validation-story-qa-verify later

Context routing: delivery-qa-subtasks-add.
