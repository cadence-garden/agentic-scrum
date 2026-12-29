---
instance:
  id: stakeholder-sync
  type: meeting
  parent: meeting-definition.md
---

# Stakeholder sync

> **Parent:** [meeting-definition.md](meeting-definition.md)

## When

- **Trigger:** Strategic alignment, priority shifts, executive input
- **Frequency:** As configured by the consumer

## Attendees

| Role | Human | PLO agent |
|------|-------|-----------|
| Product Owner | PO | Product Owner |
| Stakeholders | CEO, CTO, Customer Advocate | Advisory agents (defer) |
| Engineering lead | Optional | Senior Developer (advisory) |

## Inputs

- Current backlog priorities
- Relevant research and completed outcomes
- Strategic goals from PO config

## Activities

1. Review progress against vision/mission
2. Reprioritize if needed
3. Capture strategic decisions
4. Identify defer/reject candidates

## Outcomes

- Updated prioritization notes on epics/stories
- Decisions logged in PO config or GitHub comments
- New meeting notes if scope discovery needed

## Agent playbook

| Step | Agent / skill |
|------|---------------|
| Assessment | Product Owner Product Assessment |
| Backlog updates | Write request to Publisher (`crud-issue`) |
| Research commission | PO Researcher |

## DOD gate

- Product Assessment when classification changes
