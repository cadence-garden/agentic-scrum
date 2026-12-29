---
instance:
  id: daily-scrum
  type: ceremony
  parent: ceremony-definition.md
---

# Daily Scrum

> **Parent:** [ceremony-definition.md](ceremony-definition.md)

## When

- **Cadence:** Daily, same time each workday
- **Duration:** 15 minutes
- **Trigger:** Active sprint in progress

## Attendees

| Role | Human | PLO agent | Involvement |
|------|-------|-----------|-------------|
| Development | Dev team | Senior Dev | **Primary** |
| Scrum Master | SM | Scrum Master Assistant | Supporting |
| Product Owner | Optional | PO Assistant | Advisory |

## Inputs

- Sprint Backlog current state
- Yesterday's progress in GitHub
- Known blockers

## Activities

1. What was done yesterday?
2. What will be done today?
3. What blockers exist?
4. Update task statuses in GitHub

## Outcomes

- Status sync on Sprint Backlog / Sprint Tasks
- Blockers escalated (PO, Architect as needed)
- Impediments logged in Operations list if process-related

## Agent playbook

| Step | Agent / skill |
|------|---------------|
| Status updates | Senior Dev maintains GitHub issue status |
| Blockers | Escalate to PO Assistant for scope/AC questions |
| New defects | Create Issue (`Bug`) if discovered |

## DOD gate

None — coordination ceremony. Implementation progress tracked toward [Story Implementation DOD](cadence-resource:@cadence-garden/agentic-scrum/scrum-base:docs/scrum/platform/definition-of-done.md#story-implementation-complete).
