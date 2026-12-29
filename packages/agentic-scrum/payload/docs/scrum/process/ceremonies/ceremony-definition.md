---
instance:
  id: ceremony-root
  type: ceremony
  parent: ../process-definition.md
---

# Ceremony definition (root)

> **Parent:** [process-definition.md](cadence-resource:@cadence-garden/agentic-scrum/scrum-base:docs/scrum/process/process-definition.md)

## Purpose

Template and index for **Scrum ceremonies** in this PLO. Each ceremony doc describes when it runs, who attends (human + agent roles), inputs, activities, outcomes, agent playbook, and DOD gates.

## Required sections (every ceremony)

| Section | Content |
|---------|---------|
| When | Cadence, sprint boundary, duration |
| Attendees | Human roles + PLO agent roles + involvement (primary/supporting/advisory) |
| Inputs | Backlog state, prior artifacts, tracker locations |
| Activities | Agenda bullets |
| Outcomes | Artifacts produced, lists updated |
| Agent playbook | Which agents/skills run after the ceremony |
| DOD gate | Applicable DOD section(s), if any |

## Ceremonies index

| Ceremony | Doc | Cadence |
|----------|-----|---------|
| Sprint Planning | [sprint-planning.md](sprint-planning.md) | Start of sprint |
| Backlog Refinement | [Refine Backlog](cadence-resource:@cadence-garden/agentic-scrum/scrum-base:skills/flows/refine-backlog/SKILL.md) | Mid-sprint / ongoing |
| Daily Scrum | [daily-scrum.md](daily-scrum.md) | Daily |
| Sprint Review | [sprint-review.md](sprint-review.md) | End of sprint |
| Sprint Retrospective | [sprint-retrospective.md](sprint-retrospective.md) | End of sprint |

## PLO agent involvement summary

| Ceremony | Primary agents | Supporting agents |
|----------|----------------|-------------------|
| Sprint Planning | PO Assistant, Implementation Planner, Senior Dev | Architect, Scrum Master Assistant |
| Backlog Refinement | PO Assistant, Spike Producer | Solution Designer, Architect |
| Daily Scrum | Senior Dev | Scrum Master Assistant |
| Sprint Review | PO Assistant, Senior Dev | QA Assistant |
| Sprint Retrospective | Scrum Master Assistant | PO Assistant |
