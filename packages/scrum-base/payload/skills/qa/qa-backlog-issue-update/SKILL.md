---
name: qa-backlog-issue-update
description: >-
  QA — update bug or story test-plan section. Contexts: bug, story.
  Level: L3. Status: planned.
---

# QA — Update Issue (planned)

## Metadata

| Field | Value |
|-------|-------|
| compute | drafting |
| `level` | L3 |
| `agent` | qa |
| `work_item_types` | bug, story |
| `status` | planned |
| `parent_flows` | validation-story-qa-verify |

Update test plan section on story or bug description fields.

## Before you start

1. [qa-context.md](cadence-resource:@cadence-garden/assistant-base:docs/instances/templates/agent-context.template.md) (from the agent-context template; when present)
2. Story test plan from PR or separately scoped QA preparation

## Preconditions

- Acting as QA on assigned story or linked bug.

## Intended steps

1. `item.get`.
2. Compose the revised **Test plan** section and a short change note, and hand both to
   Publisher as one write request (`item.update` for the description, `comment.add` for the
   note). Read back Publisher's receipts; a Publisher gap returns `blocked` and starts
   the Publisher learning flow.

## Delegation

| Direction | Skill |
|-----------|-------|
| **Called by** | `delivery-qa-subtasks-add`, `validation-story-qa-verify` |
| **Calls** | L4 update-issue-fields, comment-issue |

## Status transitions

None — field updates only.

## Checklist

- [ ] Test plan executable by QA
- [ ] No status field in update

Context routing: qa-backlog-issue-update.
