---
instance:
  id: sprint-retrospective
  type: ceremony
  parent: ceremony-definition.md
---

# Sprint Retrospective

> **Legacy notation:** this document predates the deployment contract. `plco-*` / `location/*` labels and lowercase status names shown here are historical notation — active bindings always come from the active deployment yaml (see [deployment-bindings](cadence-resource:@cadence-garden/assistant-base:instructions/deployment-bindings.md)). Flow semantics remain valid.

> **Parent:** [ceremony-definition.md](ceremony-definition.md)

## When

- **Cadence:** End of sprint (after Sprint Review)
- **Duration:** 1–1.5 hours
- **Trigger:** Sprint completed or timebox ended

## Attendees

| Role | Human | PLO agent | Involvement |
|------|-------|-----------|-------------|
| Scrum Master | SM | Scrum Master Assistant | **Primary** facilitator |
| Development | Dev team | Senior Dev | Participant |
| Product Owner | PO | PO Assistant | Participant |

## Inputs

- Sprint metrics (velocity, carry-over, defects)
- Team observations from sprint
- Process pain points

## Activities

1. What went well?
2. What could improve?
3. Action items for next sprint
4. Process/doc updates if needed

## Outcomes

- Retrospective notes (Meeting Inputs or Operations list)
- Action items as tasks in Operations (`location/ops`)
- Process improvements → updates to `docs/process/` or agent docs

## Agent playbook

| Step | Agent / skill |
|------|---------------|
| Facilitation | Scrum Master Assistant (defer — human-led at MVP) |
| Action items | Create Issue (`Task`) → Operations list |
| Doc updates | PO Assistant / Documentation Assistant owns follow-up |

## DOD gate

- [Release DOD](cadence-resource:@cadence-garden/agentic-scrum/scrum-base:docs/scrum/platform/definition-of-done.md#release) — retrospective follow-ups captured in Operations when applicable
