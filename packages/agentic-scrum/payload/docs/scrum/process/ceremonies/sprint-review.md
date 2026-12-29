---
instance:
  id: sprint-review
  type: ceremony
  parent: ceremony-definition.md
---

# Sprint Review

> **Parent:** [ceremony-definition.md](ceremony-definition.md)

## When

- **Cadence:** End of sprint
- **Duration:** 1–2 hours
- **Trigger:** Increment ready for demo (stories in `verify dev` / `ready for qa` or complete)

## Attendees

| Role | Human | PLO agent | Involvement |
|------|-------|-----------|-------------|
| Product Owner | PO, stakeholders | PO Assistant | **Primary** — accept/reject |
| Development | Dev team | Senior Dev | **Primary** — demo |
| QA | QA engineer | QA Assistant | Supporting |
| Scrum Master | SM | Scrum Master Assistant | Facilitator |

## Inputs

- Completed or near-complete stories from sprint
- Demo environment / PR links
- Acceptance criteria per story

## Activities

1. Demo working increment per story
2. PO/stakeholders validate against AC
3. Feedback captured as new backlog items or story updates
4. Accept or return items

## Outcomes

- Accepted increments → QA queue or complete
- Feedback → new stories/spikes in backlog
- Returned items → `returned` status with defects linked

## Agent playbook

| Step | Agent / skill |
|------|---------------|
| Pre-review | Senior Dev ensures PR merged or demo-ready |
| Feedback intake | PO Assistant classifies new items via Create Issue |
| Returns | QA Assistant documents failure; Senior Dev fixes |

## DOD gate

- [Story Implementation](cadence-resource:@cadence-garden/agentic-scrum/scrum-base:docs/scrum/platform/definition-of-done.md#story-implementation-complete) before QA
- [QA Sign-off](cadence-resource:@cadence-garden/agentic-scrum/scrum-base:docs/scrum/platform/definition-of-done.md#qa-sign-off) after review acceptance
