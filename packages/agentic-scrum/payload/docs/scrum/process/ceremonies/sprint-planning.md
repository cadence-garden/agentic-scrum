---
instance:
  id: sprint-planning
  type: ceremony
  parent: ceremony-definition.md
---

# Sprint Planning

> **Legacy notation:** this document predates the deployment contract. `plco-*` / `location/*` labels and lowercase status names shown here are historical notation — active bindings always come from the active deployment yaml (see [deployment-bindings](cadence-resource:@cadence-garden/assistant-base:instructions/deployment-bindings.md)). Flow semantics remain valid.

> **Parent:** [ceremony-definition.md](ceremony-definition.md)

## When

- **Cadence:** Start of each configured sprint
- **Duration:** 2–4 hours (scaled to team size)
- **Trigger:** Product backlog has refined stories meeting Story Ready DOD

## Attendees

| Role | Human | PLO agent | Involvement |
|------|-------|-----------|-------------|
| Product Owner | PO / PM | PO Assistant | **Primary** |
| Development | Dev team | Senior Dev, Implementation Planner | **Primary** |
| Scrum Master | SM | Scrum Master Assistant | Supporting |
| Architecture | Optional | Architect, Solution Designer | Advisory |

## Inputs

- Stories in status **`ready for dev`** (prioritized by PO)
- Team velocity / capacity
- Sprint goal candidate from PO
- Open defects and carry-over (if any)

**GitHub:** Stories list, Sprint Backlog (empty → populated)

## Activities

1. PO presents sprint goal and candidate stories
2. Team discusses scope and AC clarity
3. Stories pulled to Sprint Backlog when DoR met
4. Implementation Planner / Senior Dev outline task breakdown approach
5. Commitment recorded in workflow statuses

## Outcomes

- Sprint goal documented
- Sprint Backlog populated (`location/sprint-backlog`)
- Committed stories status → **`in sprint`**
- [Dev planning meeting](cadence-resource:@cadence-garden/agentic-scrum/scrum-base:docs/scrum/process/meetings/dev-planning-meeting.md) queued per story

**Flow stage:** [Stage 4 — Sprint planning](cadence-resource:@cadence-garden/agentic-scrum/scrum-base:docs/scrum/process/backlog-issue-flow.md#stage-4--sprint-planning)

## Agent playbook

| Step | Agent / skill |
|------|---------------|
| Pre-planning | PO Assistant confirms Story Ready DOD |
| During | Senior Dev advises feasibility |
| Post | Implementation Planner decomposes tasks (Phase 2); Senior Dev later executes via delivery-dev-story-ship |
| Create items | Create Issue skill (PO acting role) if new stories needed |

## DOD gate

- [Story Ready for Sprint](cadence-resource:@cadence-garden/agentic-scrum/scrum-base:docs/scrum/platform/definition-of-done.md#story-ready)
